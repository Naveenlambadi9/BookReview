import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/books?page=${page}&search=${search}&genre=${genre}&sort=${sortBy}`
        );
        setBooks(res.data.books || []);
        setTotalPages(res.data.totalPages || 1);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBooks();
  }, [page, search, genre, sortBy]);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Book List</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="border p-2 rounded w-full sm:w-1/3"
        />
        <select
          value={genre}
          onChange={(e) => {
            setGenre(e.target.value);
            setPage(1);
          }}
          className="border p-2 rounded w-full sm:w-1/3"
        >
          <option value="">All Genres</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Mystery">Mystery</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Romance">Romance</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPage(1);
          }}
          className="border p-2 rounded w-full sm:w-1/3"
        >
          <option value="latest">Latest Added</option>
          <option value="year">Published Year</option>
          <option value="rating">Average Rating</option>
        </select>
      </div>

      {/* Book List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {books.length === 0 ? (
          <p>No books found.</p>
        ) : (
          books.map((book) => (
            <div key={book._id} className="border p-4 rounded shadow">
              <h2 className="text-xl font-semibold">{book.title}</h2>
              <p className="text-gray-600">By {book.author}</p>
              <p className="text-sm text-gray-500">
                Genre: {book.genre} | Year: {book.year}
              </p>
              <Link
                to={`/books/${book._id}`}
                className="text-blue-600 mt-2 inline-block"
              >
                View Details
              </Link>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-between mt-6">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Previous
        </button>
        <span>
          Page {page} of {totalPages}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
