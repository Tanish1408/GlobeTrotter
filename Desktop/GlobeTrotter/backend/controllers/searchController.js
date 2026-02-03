const { getSimilarDestinations } = require("../qdrant/destinationService");

/**
 * @desc Search similar destinations using embeddings
 * @route GET or POST /api/search
 */
exports.searchDestinations = async (req, res) => {
  try {
    // Support both GET (query params) and POST (body)
    const query = req.query.query || req.body.query;
    const limit = parseInt(req.query.limit || req.body.limit || 5, 10);

    if (!query || query.trim() === "") {
      return res.status(400).json({ message: "Search query is required" });
    }

    const results = await getSimilarDestinations(query.trim(), limit);

    if (!results || results.length === 0) {
      return res.status(200).json({ message: "No matching destinations found", results: [] });
    }

    res.status(200).json({ results });
  } catch (err) {
    console.error("❌ Error in semantic search:", err);
    res.status(500).json({ message: "Server error during semantic search" });
  }
};
