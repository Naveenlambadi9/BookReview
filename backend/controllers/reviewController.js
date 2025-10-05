const Review = require("../models/Review");

// ✅ Add a new review
exports.addReview = async (req, res) => {
  try {
    const { bookId, rating, reviewText } = req.body;

    if (!bookId || !rating) {
      return res.status(400).json({ msg: "Book ID and rating are required" });
    }

    const review = new Review({
      bookId,
      userId: req.user, // user id from token
      rating,
      reviewText,
    });

    await review.save();
    res.status(201).json(review);
  } catch (err) {
    console.error("Error adding review:", err);
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Get all reviews for a book
exports.getReviewsByBook = async (req, res) => {
  try {
    const reviews = await Review.find({ bookId: req.params.bookId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Update review
exports.updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ msg: "Review not found" });

    if (review.userId.toString() !== req.user)
      return res.status(401).json({ msg: "Not authorized" });

    review.rating = req.body.rating || review.rating;
    review.reviewText = req.body.reviewText || review.reviewText;
    await review.save();

    res.json(review);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// ✅ Delete review
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ msg: "Review not found" });

    if (review.userId.toString() !== req.user)
      return res.status(401).json({ msg: "Not authorized" });

    await review.deleteOne();
    res.json({ msg: "Review deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
