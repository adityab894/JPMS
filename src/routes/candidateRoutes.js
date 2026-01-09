const express = require('express');
const { createCandidate, getAllCandidates } = require('../controllers/candidateController');

const router = express.Router();

// POST /api/candidates - Create a new candidate
router.post('/', createCandidate);

// GET /api/candidates - Get all candidates
router.get('/', getAllCandidates);

module.exports = router;
