const { query } = require('../config/database');

class Job {
  // Create a new job listing
  static async create(jobData) {
    const {
      job_title,
      company_name,
      industry,
      required_skills = [],
      experience_level = null,
      location = null,
      job_type = null,
      source = null,
      job_url = null,
    } = jobData;

    const sql = `
      INSERT INTO jobs (
        job_title, company_name, industry, required_skills,
        experience_level, location, job_type, source, job_url
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;

    const values = [
      job_title,
      company_name,
      industry,
      required_skills,
      experience_level,
      location,
      job_type,
      source,
      job_url,
    ];

    const result = await query(sql, values);
    return result.rows[0];
  }

  // Get all jobs
  static async findAll() {
    const sql = 'SELECT * FROM jobs ORDER BY created_at DESC';
    const result = await query(sql);
    return result.rows;
  }

  // Get job by ID
  static async findById(id) {
    const sql = 'SELECT * FROM jobs WHERE id = $1';
    const result = await query(sql, [id]);
    return result.rows[0];
  }

  // Get jobs by industry
  static async findByIndustry(industry) {
    const sql = 'SELECT * FROM jobs WHERE industry = $1 ORDER BY created_at DESC';
    const result = await query(sql, [industry]);
    return result.rows;
  }
}

module.exports = Job;
