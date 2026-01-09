/**
 * Job Matching Engine - Rule-based matching with weighted scoring
 */
class MatchingEngine {
  constructor() {
    // Scoring weights (total = 100)
    this.weights = {
      skills: 40,
      role: 25,
      industry: 15,
      location: 10,
      experience: 10,
    };

    // Experience level hierarchy for matching
    this.experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];
  }

  /**
   * Calculate match score between candidate and job
   */
  calculateMatch(candidate, job) {
    const scores = {
      skills: this.calculateSkillScore(candidate, job),
      role: this.calculateRoleScore(candidate, job),
      industry: this.calculateIndustryScore(candidate, job),
      location: this.calculateLocationScore(candidate, job),
      experience: this.calculateExperienceScore(candidate, job),
    };

    // Calculate total score
    const totalScore = Math.round(
      scores.skills +
      scores.role +
      scores.industry +
      scores.location +
      scores.experience
    );

    // Get matched skills for transparency
    const matchedSkills = this.getMatchedSkills(candidate, job);

    return {
      job_id: job.id,
      job_title: job.job_title,
      company_name: job.company_name,
      total_score: totalScore,
      breakdown: {
        skills_score: scores.skills,
        role_score: scores.role,
        industry_score: scores.industry,
        location_score: scores.location,
        experience_score: scores.experience,
      },
      matched_skills: matchedSkills,
      job_details: {
        location: job.location,
        job_type: job.job_type,
        experience_level: job.experience_level,
        required_skills: job.required_skills,
      },
    };
  }

  /**
   * Calculate skill overlap score (0-40 points)
   */
  calculateSkillScore(candidate, job) {
    const candidateSkills = candidate.preferred_skills || [];
    const jobSkills = job.required_skills || [];

    if (jobSkills.length === 0) {
      return 0;
    }

    // Count matching skills (case-insensitive)
    const matchCount = this.countMatchingSkills(candidateSkills, jobSkills);

    // Calculate percentage of required skills matched
    const matchPercentage = matchCount / jobSkills.length;

    // Scale to max points
    return Math.round(matchPercentage * this.weights.skills);
  }

  /**
   * Calculate role match score (0-25 points)
   */
  calculateRoleScore(candidate, job) {
    const preferredRoles = candidate.preferred_roles || [];
    const jobTitle = job.job_title || '';

    if (preferredRoles.length === 0) {
      return 0;
    }

    // Check if any preferred role matches job title (case-insensitive, partial match)
    const hasMatch = preferredRoles.some(role =>
      jobTitle.toLowerCase().includes(role.toLowerCase()) ||
      role.toLowerCase().includes(jobTitle.toLowerCase())
    );

    return hasMatch ? this.weights.role : 0;
  }

  /**
   * Calculate industry match score (0-15 points)
   */
  calculateIndustryScore(candidate, job) {
    const preferredIndustries = candidate.preferred_industries || [];
    const jobIndustry = job.industry || '';

    if (preferredIndustries.length === 0) {
      return 0;
    }

    // Check if job industry is in preferred industries (case-insensitive)
    const hasMatch = preferredIndustries.some(industry =>
      industry.toLowerCase() === jobIndustry.toLowerCase()
    );

    return hasMatch ? this.weights.industry : 0;
  }

  /**
   * Calculate location match score (0-10 points)
   */
  calculateLocationScore(candidate, job) {
    const candidateLocation = candidate.location || '';
    const jobLocation = job.location || '';

    // Remote jobs match any location preference
    if (jobLocation.toLowerCase().includes('remote')) {
      return this.weights.location;
    }

    // No candidate location preference
    if (!candidateLocation) {
      return 0;
    }

    // Exact location match (case-insensitive)
    if (candidateLocation.toLowerCase() === jobLocation.toLowerCase()) {
      return this.weights.location;
    }

    // Partial location match (e.g., same city)
    if (candidateLocation.toLowerCase().includes(jobLocation.toLowerCase()) ||
      jobLocation.toLowerCase().includes(candidateLocation.toLowerCase())) {
      return Math.round(this.weights.location * 0.5);
    }

    return 0;
  }

  /**
   * Calculate experience level match score (0-10 points)
   */
  calculateExperienceScore(candidate, job) {
    const candidateLevel = candidate.experience_level;
    const jobLevel = job.experience_level;

    // If either is not specified, return 0
    if (!candidateLevel || !jobLevel) {
      return 0;
    }

    // Exact match
    if (candidateLevel === jobLevel) {
      return this.weights.experience;
    }

    // Calculate level difference
    const candidateIndex = this.experienceLevels.indexOf(candidateLevel);
    const jobIndex = this.experienceLevels.indexOf(jobLevel);

    if (candidateIndex === -1 || jobIndex === -1) {
      return 0;
    }

    const difference = Math.abs(candidateIndex - jobIndex);

    // One level off: 5 points
    if (difference === 1) {
      return Math.round(this.weights.experience * 0.5);
    }

    // Two or more levels off: 0 points
    return 0;
  }

  /**
   * Get list of matched skills between candidate and job
   */
  getMatchedSkills(candidate, job) {
    const candidateSkills = candidate.preferred_skills || [];
    const jobSkills = job.required_skills || [];

    const matched = [];

    candidateSkills.forEach(candidateSkill => {
      jobSkills.forEach(jobSkill => {
        if (candidateSkill.toLowerCase() === jobSkill.toLowerCase()) {
          matched.push(candidateSkill);
        }
      });
    });

    return matched;
  }

  /**
   * Count matching skills (case-insensitive)
   */
  countMatchingSkills(candidateSkills, jobSkills) {
    let count = 0;

    candidateSkills.forEach(candidateSkill => {
      jobSkills.forEach(jobSkill => {
        if (candidateSkill.toLowerCase() === jobSkill.toLowerCase()) {
          count++;
        }
      });
    });

    return count;
  }

  /**
   * Match candidate with all jobs and return sorted results
   */
  matchCandidateWithJobs(candidate, jobs, options = {}) {
    const minScore = options.minScore || 0;
    const limit = options.limit || null;

    // Calculate match for each job
    const matches = jobs.map(job => this.calculateMatch(candidate, job));

    // Filter by minimum score
    let filtered = matches.filter(match => match.total_score >= minScore);

    // Sort by score (highest first)
    filtered.sort((a, b) => b.total_score - a.total_score);

    // Limit results if specified
    if (limit) {
      filtered = filtered.slice(0, limit);
    }

    return filtered;
  }
}

module.exports = MatchingEngine;
