const express = require("express");
const { searchDestinations } = require("../controllers/searchController");
const router = express.Router();

router.post("/", searchDestinations);

module.exports = router;
