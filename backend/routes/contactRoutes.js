
const express = require("express");
const router = express.Router();

const { submitContact } = require("../controllers/contactController");

// POST: Submit contact form
router.post("/", submitContact);

module.exports = router;
