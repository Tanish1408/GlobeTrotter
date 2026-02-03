// backend/qdrant/client.js
const { QdrantClient } = require("@qdrant/js-client-rest");

if (!process.env.QDRANT_URL) {
  console.warn("⚠️ QDRANT_URL is not set in .env file");
}

const client = new QdrantClient({
  url: process.env.QDRANT_URL || "http://localhost:6333",
  apiKey: process.env.QDRANT_API_KEY || undefined,
  checkCompatibility: false,
});

// ✅ Optional: quick connection test
(async () => {
  try {
    const { collections } = await client.getCollections();
    console.log("✅ Qdrant connected successfully");
    console.log("📦 Existing collections:", collections.map(c => c.name).join(", ") || "None");
  } catch (err) {
    console.error("❌ Failed to connect to Qdrant:", err.message);
  }
})();

module.exports = client;
