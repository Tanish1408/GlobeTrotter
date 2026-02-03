const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    location: {
      country: { type: String, trim: true },
      city: { type: String, trim: true },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: "2dsphere", // 🌍 enables geospatial queries
        validate: {
          validator: (arr) =>
            Array.isArray(arr) &&
            arr.length === 2 &&
            arr.every((num) => typeof num === "number"),
          message: "Coordinates must be an array of two numbers [longitude, latitude]",
        },
      },
    },
    imageUrl: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true } // adds createdAt + updatedAt automatically
);

module.exports = mongoose.model("Destination", destinationSchema);
