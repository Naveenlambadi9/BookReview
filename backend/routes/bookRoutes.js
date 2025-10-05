const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { addBook, getBooks, getBook, updateBook, deleteBook } = require("../controllers/bookController");

// Protected routes
router.post("/", auth, addBook);
router.get("/", getBooks);
router.get("/:id", getBook);
router.put("/:id", auth, updateBook);
router.delete("/:id", auth, deleteBook);

module.exports = router;
