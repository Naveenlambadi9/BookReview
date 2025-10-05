import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Profile = () => {
const { token, user } = useContext(AuthContext);
const [books, setBooks] = useState([]);
const [reviews, setReviews] = useState([]);

useEffect(() => {
const fetchData = async () => {
try {
const res = await axios.get("/api/users/profile", {
headers: { Authorization: token },
});
setBooks(res.data.books);
setReviews(res.data.reviews);
} catch (err) {
console.error("Error loading profile data", err);
}
};

fetchData();


}, [token]);

return (
<div className="max-w-3xl mx-auto mt-6 px-4">
<h2 className="text-2xl font-bold mb-4">Welcome, {user?.name}</h2>

  <div className="mb-6">
    <h3 className="text-xl font-semibold mb-2">Your Books</h3>
    {books.length === 0 ? (
      <p>You haven't added any books yet.</p>
    ) : (
      books.map((book) => (
        <div key={book._id} className="border p-4 mb-3 rounded shadow">
          <Link to={`/books/${book._id}`} className="text-blue-600 font-semibold">
            {book.title}
          </Link>
          <p>{book.genre} — {book.year}</p>
          <p>{book.description}</p>
        </div>
      ))
    )}
  </div>

  <div>
    <h3 className="text-xl font-semibold mb-2">Your Reviews</h3>
    {reviews.length === 0 ? (
      <p>You haven't written any reviews yet.</p>
    ) : (
      reviews.map((r) => (
        <div key={r._id} className="border p-4 mb-3 rounded shadow">
          <p className="font-semibold">
            On: <Link to={`/books/${r.bookId._id}`} className="text-blue-600">
              {r.bookId.title}
            </Link>
          </p>
          <p>Rating: {r.rating} ⭐</p>
          <p>{r.reviewText}</p>
        </div>
      ))
    )}
  </div>
</div>


);
};

export default Profile;