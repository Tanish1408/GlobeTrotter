// backend/qdrant/test.js
require("dotenv").config({ path: "../.env" }); // Load .env BEFORE client import
const client = require("./client");

async function test() {
  try {
    const collections = await client.getCollections();
    console.log("✅ Connected to Qdrant! Collections:", collections.collections);
  } catch (err) {
    console.error("❌ Qdrant connection failed:", err);
  }
}

test();
