const MatchingEngine = require('./matchingEngine');
const Candidate = require('../models/Candidate');
const Job = require('../models/Job');

/**
 * Match service - high-level matching operations
 */
class MatchService {
  constructor() {
    this.engine = new MatchingEngine();
  }

  /**
   * Get job matches for a candidate
   */
  async getMatchesForCandidate(candidateId, options = {}) {
    try {
      // Get candidate
      const candidate = await Candidate.findById(candidateId);
      if (!candidate) {
        throw new Error('Candidate not found');
      }

      // Get all jobs
      const jobs = await Job.findAll();
      if (jobs.length === 0) {
        return {
          candidate_id: candidateId,
          candidate_name: candidate.name,
          total_jobs: 0,
          matches: [],
        };
      }

      // Calculate matches
      const matches = this.engine.matchCandidateWithJobs(candidate, jobs, options);

      return {
        candidate_id: candidateId,
        candidate_name: candidate.name,
        candidate_preferences: {
          industries: candidate.preferred_industries,
          roles: candidate.preferred_roles,
          skills: candidate.preferred_skills,
          location: candidate.location,
          experience_level: candidate.experience_level,
        },
        total_jobs: jobs.length,
        total_matches: matches.length,
        matches: matches,
      };
    } catch (error) {
      console.error('Error getting matches:', error);
      throw error;
    }
  }

  /**
   * Get top N matches for a candidate
   */
  async getTopMatches(candidateId, limit = 10) {
    return this.getMatchesForCandidate(candidateId, { limit });
  }

  /**
   * Get matches above a minimum score
   */
  async getMatchesAboveScore(candidateId, minScore = 50) {
    return this.getMatchesForCandidate(candidateId, { minScore });
  }

  /**
   * Get all candidates with their top matches (admin view)
   */
  async getAllCandidatesWithMatches(options = {}) {
    try {
      const limit = options.limit || 5;
      const candidates = await Candidate.findAll();

      if (candidates.length === 0) {
        return {
          total_candidates: 0,
          candidates: [],
        };
      }

      const results = [];

      for (const candidate of candidates) {
        const matches = await this.getTopMatches(candidate.id, limit);
        results.push({
          candidate_id: candidate.id,
          candidate_name: candidate.name,
          candidate_email: candidate.email,
          top_matches: matches.matches,
        });
      }

      return {
        total_candidates: candidates.length,
        candidates: results,
      };
    } catch (error) {
      console.error('Error getting all matches:', error);
      throw error;
    }
  }

  /**
   * Get match statistics
   */
  async getMatchStats() {
    try {
      const candidates = await Candidate.findAll();
      const jobs = await Job.findAll();

      const stats = {
        total_candidates: candidates.length,
        total_jobs: jobs.length,
        average_matches_per_candidate: 0,
        candidates_with_matches: 0,
      };

      if (candidates.length === 0 || jobs.length === 0) {
        return stats;
      }

      let totalMatches = 0;
      let candidatesWithMatches = 0;

      for (const candidate of candidates) {
        const matches = this.engine.matchCandidateWithJobs(candidate, jobs, { minScore: 1 });
        totalMatches += matches.length;
        if (matches.length > 0) {
          candidatesWithMatches++;
        }
      }

      stats.average_matches_per_candidate = Math.round(totalMatches / candidates.length);
      stats.candidates_with_matches = candidatesWithMatches;

      return stats;
    } catch (error) {
      console.error('Error getting match stats:', error);
      throw error;
    }
  }
}

module.exports = MatchService;
