require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const destinationRoutes = require("./routes/destinationRoutes");
const searchRoutes = require("./routes/searchRoutes");
const { initCollection } = require("./qdrant/destinationService");

const app = express();

// ✅ Proper CORS configuration
app.use(
  cors({
    origin: ["http://localhost:3000", "https://your-frontend-domain.com"], // frontend(s)
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// ✅ Middleware
app.use(express.json());

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Initialize Qdrant
initCollection()
  .then(() => console.log("Qdrant collection ready"))
  .catch((err) => console.error("Qdrant init error:", err));

// ✅ API Routes
app.use("/api/destinations", destinationRoutes);
app.use("/api/search", searchRoutes);

// ✅ Health check route
app.get("/", (req, res) => {
  res.status(200).json({ message: "🌍 GlobeTrotter backend is running!" });
});

// ✅ Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
