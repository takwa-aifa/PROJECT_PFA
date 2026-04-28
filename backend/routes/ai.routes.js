const express = require("express");
const router = express.Router();
const aiController = require("../controllers/ai");

const { suggestEmployee } = require("../services/ollama.service");

// Cette route correspond à : POST http://localhost:3000/api/ai/suggest-employee
router.post("/suggest-employee", aiController.getEmployeeSuggestion);

module.exports = router;