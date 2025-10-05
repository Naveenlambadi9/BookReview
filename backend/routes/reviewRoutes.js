const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  addReview,
  getReviewsByBook,
  deleteReview,
  updateReview,
} = require("../controllers/reviewController");

router.post("/", auth, addReview);
router.get("/:bookId", getReviewsByBook);
router.put("/:id", auth, updateReview);
router.delete("/:id", auth, deleteReview);

module.exports = router;
