import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";

export default function AddBook() {
  const { id } = useParams(); // bookId if editing
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");

  useEffect(() => {
    if (id) {
      const fetchBook = async () => {
        try {
          const res = await API.get(`/books/${id}`);
          const b = res.data;
          setTitle(b.title);
          setAuthor(b.author);
          setDescription(b.description);
          setGenre(b.genre);
          setYear(b.year);
        } catch (err) {
          console.error(err);
        }
      };
      fetchBook();
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // ✅ get token
    if (!token) {
      alert("You must be logged in to add or edit a book");
      return;
    }

    try {
      if (id) {
        // ✅ Update existing book with token
        await API.put(
          `/books/${id}`,
          { title, author, description, genre, year },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Book updated successfully!");
      } else {
        // ✅ Add new book with token
        await API.post(
          "/books",
          { title, author, description, genre, year },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Book added successfully!");
      }
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error saving book");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">{id ? "Edit Book" : "Add Book"}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-2 rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Published Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          {id ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  );
}
