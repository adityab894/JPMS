class MatchingEngine {
  constructor() {
    this.weights = {
      skills: 40,
      role: 25,
      industry: 15,
      location: 10,
      experience: 10,
    };

    this.experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];
  }

  calculateMatch(candidate, job) {
    const skillScore = this.getSkillScore(candidate, job);
    const roleScore = this.getRoleScore(candidate, job);
    const industryScore = this.getIndustryScore(candidate, job);
    const locationScore = this.getLocationScore(candidate, job);
    const experienceScore = this.getExperienceScore(candidate, job);

    const total = Math.round(skillScore + roleScore + industryScore + locationScore + experienceScore);
    const matchedSkills = this.findMatchedSkills(candidate, job);

    return {
      job_id: job.id,
      job_title: job.job_title,
      company_name: job.company_name,
      total_score: total,
      breakdown: {
        skills_score: skillScore,
        role_score: roleScore,
        industry_score: industryScore,
        location_score: locationScore,
        experience_score: experienceScore,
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

  getSkillScore(candidate, job) {
    const candidateSkills = candidate.preferred_skills || [];
    const jobSkills = job.required_skills || [];

    if (jobSkills.length === 0) return 0;

    let matchCount = 0;
    for (let i = 0; i < candidateSkills.length; i++) {
      for (let j = 0; j < jobSkills.length; j++) {
        if (candidateSkills[i].toLowerCase() === jobSkills[j].toLowerCase()) {
          matchCount++;
        }
      }
    }

    const percentage = matchCount / jobSkills.length;
    return Math.round(percentage * this.weights.skills);
  }

  getRoleScore(candidate, job) {
    const roles = candidate.preferred_roles || [];
    const title = job.job_title || '';

    if (roles.length === 0) return 0;

    for (let role of roles) {
      if (title.toLowerCase().includes(role.toLowerCase()) ||
        role.toLowerCase().includes(title.toLowerCase())) {
        return this.weights.role;
      }
    }

    return 0;
  }

  getIndustryScore(candidate, job) {
    const industries = candidate.preferred_industries || [];
    const jobIndustry = job.industry || '';

    if (industries.length === 0) return 0;

    for (let industry of industries) {
      if (industry.toLowerCase() === jobIndustry.toLowerCase()) {
        return this.weights.industry;
      }
    }

    return 0;
  }

  getLocationScore(candidate, job) {
    const candidateLoc = candidate.location || '';
    const jobLoc = job.location || '';

    if (jobLoc.toLowerCase().includes('remote')) {
      return this.weights.location;
    }

    if (!candidateLoc) return 0;

    if (candidateLoc.toLowerCase() === jobLoc.toLowerCase()) {
      return this.weights.location;
    }

    if (candidateLoc.toLowerCase().includes(jobLoc.toLowerCase()) ||
      jobLoc.toLowerCase().includes(candidateLoc.toLowerCase())) {
      return Math.round(this.weights.location * 0.5);
    }

    return 0;
  }

  getExperienceScore(candidate, job) {
    const candidateLevel = candidate.experience_level;
    const jobLevel = job.experience_level;

    if (!candidateLevel || !jobLevel) return 0;

    if (candidateLevel === jobLevel) {
      return this.weights.experience;
    }

    const candidateIdx = this.experienceLevels.indexOf(candidateLevel);
    const jobIdx = this.experienceLevels.indexOf(jobLevel);

    if (candidateIdx === -1 || jobIdx === -1) return 0;

    const diff = Math.abs(candidateIdx - jobIdx);

    if (diff === 1) {
      return Math.round(this.weights.experience * 0.5);
    }

    return 0;
  }

  findMatchedSkills(candidate, job) {
    const candidateSkills = candidate.preferred_skills || [];
    const jobSkills = job.required_skills || [];
    const matched = [];

    candidateSkills.forEach(cSkill => {
      jobSkills.forEach(jSkill => {
        if (cSkill.toLowerCase() === jSkill.toLowerCase()) {
          matched.push(cSkill);
        }
      });
    });

    return matched;
  }

  matchCandidateWithJobs(candidate, jobs, options = {}) {
    const minScore = options.minScore || 0;
    const limit = options.limit || null;

    let matches = jobs.map(job => this.calculateMatch(candidate, job));

    matches = matches.filter(m => m.total_score >= minScore);
    matches.sort((a, b) => b.total_score - a.total_score);

    if (limit) {
      matches = matches.slice(0, limit);
    }

    return matches;
  }
}

module.exports = MatchingEngine;
