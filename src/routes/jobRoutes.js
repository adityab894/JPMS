const express = require('express');
const { createJob, getAllJobs } = require('../controllers/jobController');

const router = express.Router();

// POST /api/jobs - Create a new job listing
router.post('/', createJob);

// GET /api/jobs - Get all jobs
router.get('/', getAllJobs);

module.exports = router;
