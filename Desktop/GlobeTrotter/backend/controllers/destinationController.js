const Destination = require("../models/Destination");
const { upsertDestination } = require("../qdrant/destinationService");

/**
 * ✅ Create a new destination
 * @route POST /api/destinations
 */
exports.createDestination = async (req, res) => {
  try {
    const { name, description, imageUrl, tags, coordinates } = req.body; 

    if (!name || !description || !imageUrl) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const destination = await Destination.create({
      name,
      description,
      imageUrl,
      tags,
      location: { type: "Point", coordinates },
    });

    // ✅ Add to Qdrant for vector search
    await upsertDestination(destination);

    res.status(201).json({
      message: "Destination created successfully",
      destination,
    });
  } catch (error) {
    console.error("❌ Error creating destination:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ✅ Get all destinations
 * @route GET /api/destinations
 */
exports.getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json(destinations);
  } catch (error) {
    console.error("❌ Error fetching destinations:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ✅ Get destination by ID
 * @route GET /api/destinations/:id
 */
exports.getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: "Destination not found" });
    }
    res.status(200).json(destination);
  } catch (error) {
    console.error("❌ Error fetching destination:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ✅ Update destination
 * @route PUT /api/destinations/:id
 */
exports.updateDestination = async (req, res) => {
  try {
    const updatedDestination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedDestination) {
      return res.status(404).json({ message: "Destination not found" });
    }

    // ✅ Update in Qdrant
    await upsertDestination(updatedDestination);

    res.status(200).json({
      message: "Destination updated successfully",
      destination: updatedDestination,
    });
  } catch (error) {
    console.error("❌ Error updating destination:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ✅ Delete destination
 * @route DELETE /api/destinations/:id
 */
exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) {
      return res.status(404).json({ message: "Destination not found" });
    }
    res.status(200).json({ message: "Destination deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting destination:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * ✅ Search destinations (case-insensitive, includes tags)
 * @route GET /api/destinations/search?q=query
 */
exports.searchDestinations = async (req, res) => {
  try {
    const query = req.query.q?.trim() || "";

    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    // ✅ Search by name, description, or tags (case-insensitive)
    const results = await Destination.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { tags: { $elemMatch: { $regex: query, $options: "i" } } },
      ],
    });

    res.status(200).json(results);
  } catch (error) {
    console.error("❌ Error searching destinations:", error);
    res.status(500).json({ message: "Server error" });
  }
};
