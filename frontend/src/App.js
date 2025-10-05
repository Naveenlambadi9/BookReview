import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import BookList from "./pages/BookList";
import BookDetails from "./pages/BookDetails";
import AddBook from "./pages/AddBook";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";
import EditBook from "./pages/EditBook";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="container mx-auto p-4 bg-white text-black dark:bg-gray-900 dark:text-white min-h-screen transition-colors duration-300">

          <Routes>
            <Route path="/" element={<BookList />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/books/:id" element={<BookDetails />} />
            {/* Add new book */}
            <Route path="/add-book" element={<AddBook />} />
            {/* Edit book */}
            <Route path="/edit-book/:id" element={<EditBook />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
    
  );
}

export default App;
