// seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const Destination = require("./models/Destination");
const { initCollection, upsertDestination } = require("./qdrant/destinationService");

async function seed() {
  try {
    // Connect MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    // Initialize Qdrant collection
    await initCollection();

    const destinations = [
      {
        name: "Paris",
        description: "City of Love and Lights",
        location: "France",
        imageUrl: "/images/paris.jpg",
        price: 1200,
      },
      {
        name: "Maldives",
        description: "Tropical paradise with crystal waters",
        location: "Maldives",
        imageUrl: "/images/maldives.jpg",
        price: 2500,
      },
      {
        name: "Tokyo",
        description: "The heart of Japan with a mix of tradition and modernity",
        location: "Japan",
        imageUrl: "/images/tokyo.jpg",
        price: 1500,
      },
      {
        name: "New York",
        description: "The city that never sleeps",
        location: "USA",
        imageUrl: "/images/newyork.jpg",
        price: 1800,
      },
    ];

    for (let dest of destinations) {
      const created = await Destination.create(dest);
      await upsertDestination(created);
    }

    console.log("Seeded destinations with embeddings!");
    process.exit();
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
