// backend/qdrant/destinationService.js
require("dotenv").config();
const { QdrantClient } = require("@qdrant/js-client-rest");
const OpenAI = require("openai");

const client = new QdrantClient({
  url: process.env.QDRANT_URL || "http://localhost:6333",
  apiKey: process.env.QDRANT_API_KEY || undefined,
  checkCompatibility: false,
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const COLLECTION_NAME = "destinations";

// ✅ Initialize Qdrant collection
async function initCollection() {
  try {
    const { collections } = await client.getCollections();
    const exists = collections.some((c) => c.name === COLLECTION_NAME);

    if (!exists) {
      await client.createCollection(COLLECTION_NAME, {
        vectors: {
          size: 1536,       // must match embedding model dimension
          distance: "Cosine",
        },
      });
      console.log("✅ Qdrant collection created");
    } else {
      console.log("ℹ️ Qdrant collection already exists");
    }
  } catch (err) {
    console.error("❌ Qdrant collection error:", err.message);
  }
}

// ✅ Add / update destination in Qdrant
async function upsertDestination(destination) {
  try {
    const embeddingResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: `${destination.name} - ${destination.description}`,
    });

    const vector = embeddingResponse.data[0].embedding;

    await client.upsert(COLLECTION_NAME, {
      points: [
        {
          id: destination._id.toString(),
          vector,
          payload: {
            name: destination.name,
            description: destination.description,
            location: destination.location,
            imageUrl: destination.imageUrl,
            price: destination.price || null,
          },
        },
      ],
    });

    console.log(`✅ Destination "${destination.name}" added to Qdrant`);
  } catch (err) {
    console.error("❌ Qdrant upsert error:", err.message);
  }
}

// ✅ Search similar destinations
async function searchDestinations(query, limit = 5) {
  try {
    const embeddingResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: query,
    });

    const vector = embeddingResponse.data[0].embedding;

    const results = await client.search(COLLECTION_NAME, {
      vector,
      limit,
    });

    return results.map((r) => ({
      score: r.score,
      ...r.payload,
    }));
  } catch (err) {
    console.error("❌ Qdrant search error:", err.message);
    return [];
  }
}

module.exports = {
  initCollection,
  upsertDestination,
  searchDestinations,
};
