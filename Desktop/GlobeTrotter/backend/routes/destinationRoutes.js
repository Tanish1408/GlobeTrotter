const express = require("express");
const {
  createDestination,
  getAllDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination,
} = require("../controllers/destinationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// 🟢 Public routes
router.get("/", getAllDestinations);
router.get("/:id", getDestinationById);

// 🔒 Protected routes (require Bearer token)
router.post("/", protect, createDestination);
router.put("/:id", protect, updateDestination);
router.delete("/:id", protect, deleteDestination);

module.exports = router;
