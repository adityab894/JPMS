const express = require('express');
const {
  getMatches,
  getTopMatches,
  getMatchesAboveScore,
  getAllCandidatesWithMatches,
  getMatchStats,
} = require('../controllers/matchController');

const router = express.Router();

// GET /api/matches/stats - Get match statistics
router.get('/stats', getMatchStats);

// GET /api/matches/admin - Admin view: all candidates with matches
router.get('/admin', getAllCandidatesWithMatches);

// GET /api/matches/:candidateId - Get all matches for a candidate
router.get('/:candidateId', getMatches);

// GET /api/matches/:candidateId/top - Get top N matches
router.get('/:candidateId/top', getTopMatches);

// GET /api/matches/:candidateId/above - Get matches above minimum score
router.get('/:candidateId/above', getMatchesAboveScore);

module.exports = router;
