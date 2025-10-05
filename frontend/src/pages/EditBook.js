import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

export default function EditBook() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [book, setBook] = useState({
    title: "",
    author: "",
    description: "",
    genre: "",
    year: ""
  });

  // Fetch existing book data
  useEffect(() => {
    axios.get(`http://localhost:5000/api/books/${id}`)
      .then(res => setBook(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/books/${id}`,
        book,
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      navigate(`/books/${id}`);
    } catch (err) {
      console.error(err);
      alert("Error updating book");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded p-4">
      <h2 className="text-2xl mb-4">Edit Book</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="title"
          value={book.title}
          onChange={handleChange}
          placeholder="Title"
          className="w-full border p-2"
        />
        <input
          type="text"
          name="author"
          value={book.author}
          onChange={handleChange}
          placeholder="Author"
          className="w-full border p-2"
        />
        <textarea
          name="description"
          value={book.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-2"
        />
        <input
          type="text"
          name="genre"
          value={book.genre}
          onChange={handleChange}
          placeholder="Genre"
          className="w-full border p-2"
        />
        <input
          type="number"
          name="year"
          value={book.year}
          onChange={handleChange}
          placeholder="Published Year"
          className="w-full border p-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Update Book
        </button>
      </form>
    </div>
  );
}
