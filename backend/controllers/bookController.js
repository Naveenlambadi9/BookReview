const Book = require("../models/Book");

// Add a new book
exports.addBook = async (req, res) => {
try {
const { title, author, description, genre, year } = req.body;
  const newBook = new Book({
  title,
  author,
  description,
  genre,
  year,
  addedBy: req.user, // Comes from auth middleware
});

await newBook.save();
res.status(201).json(newBook);
} catch (err) {
console.error("Error adding book:", err.message);
res.status(500).json({ msg: "Server error" });
}
};

// Get all books with search, filter, pagination, and sorting
exports.getBooks = async (req, res) => {
try {
const page = parseInt(req.query.page) || 1;
const limit = 5;
const skip = (page - 1) * limit;
const search = req.query.search || "";
const genre = req.query.genre || "";
const sort = req.query.sort || "latest";

const query = {
  title: { $regex: search, $options: "i" },
};
if (genre) query.genre = genre;

let sortOption = { createdAt: -1 };
if (sort === "year") sortOption = { year: -1 };
if (sort === "rating") sortOption = { averageRating: -1 };

const total = await Book.countDocuments(query);

const books = await Book.find(query)
  .populate("addedBy", "name email")
  .sort(sortOption)
  .skip(skip)
  .limit(limit);

res.json({
  books,
  totalPages: Math.ceil(total / limit),
  currentPage: page,
});
} catch (err) {
console.error("Error fetching books:", err.message);
res.status(500).json({ msg: "Server error" });
}
};

// Get a single book by ID
exports.getBook = async (req, res) => {
try {
const book = await Book.findById(req.params.id).populate("addedBy", "name email");
if (!book) return res.status(404).json({ msg: "Book not found" });
  res.json(book);
} catch (err) {
console.error("Error getting book:", err.message);
res.status(500).json({ msg: "Server error" });
}
};

// Update a book (only by creator)
exports.updateBook = async (req, res) => {
try {
const book = await Book.findById(req.params.id);
if (!book) return res.status(404).json({ msg: "Book not found" });
if (book.addedBy.toString() !== req.user) {
  return res.status(403).json({ msg: "Not authorized" });
}

const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(updatedBook);
} catch (err) {
console.error("Error updating book:", err.message);
res.status(500).json({ msg: "Server error" });
}
};

// Delete a book (only by creator)
exports.deleteBook = async (req, res) => {
try {
const book = await Book.findById(req.params.id);
if (!book) return res.status(404).json({ msg: "Book not found" });
if (book.addedBy.toString() !== req.user) {
  return res.status(403).json({ msg: "Not authorized" });
}

await book.deleteOne();
res.json({ msg: "Book deleted successfully" });
} catch (err) {
console.error("Error deleting book:", err.message);
res.status(500).json({ msg: "Server error" });
}
};