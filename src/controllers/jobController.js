const Job = require('../models/Job');

// Create a new job listing
async function createJob(req, res) {
  try {
    const { job_title, company_name, industry, required_skills, experience_level, location, job_type, source, job_url } = req.body;

    // Validate required fields
    if (!job_title || !company_name || !industry) {
      return res.status(400).json({
        success: false,
        error: 'Job title, company name, and industry are required fields',
      });
    }

    // Create job
    const job = await Job.create({
      job_title,
      company_name,
      industry,
      required_skills,
      experience_level,
      location,
      job_type,
      source,
      job_url,
    });

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create job',
    });
  }
}

// Get all jobs
async function getAllJobs(req, res) {
  try {
    const jobs = await Job.findAll();

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch jobs',
    });
  }
}

module.exports = {
  createJob,
  getAllJobs,
};
