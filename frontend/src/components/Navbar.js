import { Link } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  // Dark mode toggle state
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    const root = window.document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between">
      <div>
        <Link to="/" className="mr-4">Books</Link>
        {user && <Link to="/add-book" className="mr-4">Add Book</Link>}
        {user && <Link to="/profile" className="mr-4">Profile</Link>}
      </div>
      <div className="flex items-center">
        {!user ? (
          <>
            <Link to="/login" className="mr-4">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        ) : (
          <button onClick={logout} className="bg-red-500 px-3 py-1 rounded mr-4">
            Logout
          </button>
        )}
        <button
          onClick={() => setDark(!dark)}
          className="bg-gray-600 px-3 py-1 rounded"
        >
          {dark ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}
