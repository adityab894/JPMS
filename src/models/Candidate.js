const { query } = require('../config/database');

class Candidate {
  // Create a new candidate
  static async create(candidateData) {
    const {
      name,
      email,
      preferred_industries = [],
      preferred_roles = [],
      preferred_skills = [],
      location = null,
      experience_level = null,
      job_type = null,
    } = candidateData;

    const sql = `
      INSERT INTO candidates (
        name, email, preferred_industries, preferred_roles, 
        preferred_skills, location, experience_level, job_type
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *
    `;

    const values = [
      name,
      email,
      preferred_industries,
      preferred_roles,
      preferred_skills,
      location,
      experience_level,
      job_type,
    ];

    const result = await query(sql, values);
    return result.rows[0];
  }

  // Get all candidates
  static async findAll() {
    const sql = 'SELECT * FROM candidates ORDER BY created_at DESC';
    const result = await query(sql);
    return result.rows;
  }

  // Get candidate by ID
  static async findById(id) {
    const sql = 'SELECT * FROM candidates WHERE id = $1';
    const result = await query(sql, [id]);
    return result.rows[0];
  }

  // Get candidate by email
  static async findByEmail(email) {
    const sql = 'SELECT * FROM candidates WHERE email = $1';
    const result = await query(sql, [email]);
    return result.rows[0];
  }
}

module.exports = Candidate;
