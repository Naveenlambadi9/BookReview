import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function BookDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [editingReview, setEditingReview] = useState(null);

  // ✅ Fetch book and reviews
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(res.data); // ✅ store book info
      } catch (err) {
        console.error(err);
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/reviews/${id}`);
        setReviews(res.data.reviews || res.data || []); // ✅ ensure array
      } catch (err) {
        console.error(err);
      }
    };

    fetchBook();
    fetchReviews();
  }, [id]);

  const refreshReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reviews/${id}`);
      setReviews(res.data.reviews || res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      if (editingReview) {
        await axios.put(
          `http://localhost:5000/api/reviews/${editingReview._id}`,
          { rating, reviewText },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Review updated successfully!");
      } else {
        await axios.post(
          "http://localhost:5000/api/reviews",
          { bookId: id, rating, reviewText },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Review added successfully!");
      }

      setReviewText("");
      setRating(5);
      setEditingReview(null);
      refreshReviews();
    } catch (err) {
      console.error(err);
      alert("Failed to submit review");
    }
  };

  const handleEdit = (rev) => {
    setEditingReview(rev);
    setRating(rev.rating);
    setReviewText(rev.reviewText);
  };

  const handleDelete = async (revId) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:5000/api/reviews/${revId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Review deleted successfully!");
      refreshReviews();
    } catch (err) {
      console.error(err);
      alert("Failed to delete review");
    }
  };

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1)
      : "No ratings yet";

  if (!book) return <p>Loading book details...</p>;

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
      <p className="text-gray-600">By {book.author}</p>
      <p className="mt-4">{book.description}</p>
      <p className="mt-2 text-sm text-gray-500">
        Genre: {book.genre} | Year: {book.year}
      </p>

      <h2 className="text-xl mt-6 font-semibold">Average Rating: ⭐ {avgRating}</h2>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Reviews:</h3>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((rev) => (
            <div key={rev._id} className="border p-2 mb-2 rounded">
              <p className="font-semibold">⭐ {rev.rating}</p>
              <p>{rev.reviewText}</p>
              <p className="text-sm text-gray-500">
                By {rev.userId?.name || "Unknown"}
              </p>

              {user && rev.userId?._id === user._id && (
                <div className="mt-2">
                  <button
                    onClick={() => handleEdit(rev)}
                    className="bg-yellow-400 text-black px-3 py-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(rev._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {user && (
        <form onSubmit={handleReviewSubmit} className="mt-6">
          <h3 className="text-lg font-semibold mb-2">
            {editingReview ? "Edit Review:" : "Add Your Review:"}
          </h3>
          <label className="block mb-2">
            Rating:
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border p-2 ml-2"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder="Write your review..."
            className="border w-full p-2 rounded mb-2"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {editingReview ? "Update Review" : "Submit Review"}
          </button>
        </form>
      )}
    </div>
  );
}
