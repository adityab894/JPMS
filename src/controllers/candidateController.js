const Candidate = require('../models/Candidate');

// Create a new candidate
async function createCandidate(req, res) {
  try {
    const { name, email, preferred_industries, preferred_roles, preferred_skills, location, experience_level, job_type } = req.body;

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        error: 'Name and email are required fields',
      });
    }

    // Check if email already exists
    const existingCandidate = await Candidate.findByEmail(email);
    if (existingCandidate) {
      return res.status(409).json({
        success: false,
        error: 'A candidate with this email already exists',
      });
    }

    // Create candidate
    const candidate = await Candidate.create({
      name,
      email,
      preferred_industries,
      preferred_roles,
      preferred_skills,
      location,
      experience_level,
      job_type,
    });

    res.status(201).json({
      success: true,
      data: candidate,
    });
  } catch (error) {
    console.error('Error creating candidate:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create candidate',
    });
  }
}

// Get all candidates
async function getAllCandidates(req, res) {
  try {
    const candidates = await Candidate.findAll();

    res.status(200).json({
      success: true,
      count: candidates.length,
      data: candidates,
    });
  } catch (error) {
    console.error('Error fetching candidates:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch candidates',
    });
  }
}

module.exports = {
  createCandidate,
  getAllCandidates,
};
