const MatchService = require('../services/matchService');

const matchService = new MatchService();

/**
 * Get job matches for a candidate
 */
async function getMatches(req, res) {
  try {
    const candidateId = parseInt(req.params.candidateId);

    if (!candidateId || isNaN(candidateId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid candidate ID is required',
      });
    }

    const result = await matchService.getMatchesForCandidate(candidateId);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error getting matches:', error);

    if (error.message === 'Candidate not found') {
      return res.status(404).json({
        success: false,
        error: 'Candidate not found',
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to get matches',
    });
  }
}

/**
 * Get top N matches for a candidate
 */
async function getTopMatches(req, res) {
  try {
    const candidateId = parseInt(req.params.candidateId);
    const limit = parseInt(req.query.limit) || 10;

    if (!candidateId || isNaN(candidateId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid candidate ID is required',
      });
    }

    const result = await matchService.getTopMatches(candidateId, limit);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error getting top matches:', error);

    if (error.message === 'Candidate not found') {
      return res.status(404).json({
        success: false,
        error: 'Candidate not found',
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to get top matches',
    });
  }
}

/**
 * Get matches above a minimum score
 */
async function getMatchesAboveScore(req, res) {
  try {
    const candidateId = parseInt(req.params.candidateId);
    const minScore = parseInt(req.query.minScore) || 50;

    if (!candidateId || isNaN(candidateId)) {
      return res.status(400).json({
        success: false,
        error: 'Valid candidate ID is required',
      });
    }

    const result = await matchService.getMatchesAboveScore(candidateId, minScore);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error getting matches above score:', error);

    if (error.message === 'Candidate not found') {
      return res.status(404).json({
        success: false,
        error: 'Candidate not found',
      });
    }

    res.status(500).json({
      success: false,
      error: 'Failed to get matches',
    });
  }
}

/**
 * Admin view - get all candidates with their top matches
 */
async function getAllCandidatesWithMatches(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 5;

    const result = await matchService.getAllCandidatesWithMatches({ limit });

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error getting all candidates with matches:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get candidate matches',
    });
  }
}

/**
 * Get match statistics
 */
async function getMatchStats(req, res) {
  try {
    const stats = await matchService.getMatchStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Error getting match stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get match statistics',
    });
  }
}

module.exports = {
  getMatches,
  getTopMatches,
  getMatchesAboveScore,
  getAllCandidatesWithMatches,
  getMatchStats,
};
