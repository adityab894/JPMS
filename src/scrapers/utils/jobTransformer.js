const SkillNormalizer = require('./skillNormalizer');

/**
 * Transform scraped data to match Job schema
 */
class JobTransformer {
  /**
   * Transform raw scraped data to Job model format
   */
  static transform(rawData) {
    // Ensure required fields are present
    if (!rawData.job_title || !rawData.company_name) {
      throw new Error('Missing required fields: job_title and company_name');
    }

    // Normalize skills
    let skills = [];
    if (Array.isArray(rawData.required_skills)) {
      skills = SkillNormalizer.normalizeArray(rawData.required_skills);
    } else if (typeof rawData.required_skills === 'string') {
      skills = SkillNormalizer.parseSkillString(rawData.required_skills);
    }

    // Extract additional skills from description if available
    if (rawData.description) {
      const descSkills = SkillNormalizer.extractFromDescription(rawData.description);
      skills = [...new Set([...skills, ...descSkills])];
    }

    // Normalize experience level
    const experienceLevel = this.normalizeExperienceLevel(rawData.experience_level);

    // Normalize job type
    const jobType = this.normalizeJobType(rawData.job_type);

    // Build transformed job object
    return {
      job_title: this.cleanText(rawData.job_title),
      company_name: this.cleanText(rawData.company_name),
      industry: this.cleanText(rawData.industry) || 'Technology', // Default to Technology
      required_skills: skills,
      experience_level: experienceLevel,
      location: this.cleanText(rawData.location) || null,
      job_type: jobType,
      source: this.cleanText(rawData.source) || 'Web Scraper',
      job_url: rawData.job_url || null,
    };
  }

  /**
   * Normalize experience level to standard values
   */
  static normalizeExperienceLevel(level) {
    if (!level) return null;

    const normalized = level.toLowerCase();

    if (normalized.includes('entry') || normalized.includes('junior') || normalized.includes('0-2')) {
      return 'Entry';
    }
    if (normalized.includes('mid') || normalized.includes('intermediate') || normalized.includes('2-5')) {
      return 'Mid';
    }
    if (normalized.includes('senior') || normalized.includes('5+') || normalized.includes('lead')) {
      return 'Senior';
    }
    if (normalized.includes('principal') || normalized.includes('staff') || normalized.includes('architect')) {
      return 'Lead';
    }
    if (normalized.includes('executive') || normalized.includes('director') || normalized.includes('vp')) {
      return 'Executive';
    }

    return null;
  }

  /**
   * Normalize job type to standard values
   */
  static normalizeJobType(type) {
    if (!type) return null;

    const normalized = type.toLowerCase();

    if (normalized.includes('full') || normalized.includes('full-time')) {
      return 'Full-time';
    }
    if (normalized.includes('part') || normalized.includes('part-time')) {
      return 'Part-time';
    }
    if (normalized.includes('contract') || normalized.includes('freelance')) {
      return 'Contract';
    }
    if (normalized.includes('intern')) {
      return 'Internship';
    }

    return 'Full-time'; // Default
  }

  /**
   * Clean text fields
   */
  static cleanText(text) {
    if (!text) return null;

    return text
      .replace(/\s+/g, ' ')
      .replace(/\n+/g, ' ')
      .trim();
  }

  /**
   * Validate transformed job data
   */
  static validate(jobData) {
    const errors = [];

    if (!jobData.job_title) {
      errors.push('job_title is required');
    }
    if (!jobData.company_name) {
      errors.push('company_name is required');
    }
    if (!jobData.industry) {
      errors.push('industry is required');
    }

    if (errors.length > 0) {
      throw new Error(`Validation failed: ${errors.join(', ')}`);
    }

    return true;
  }
}

module.exports = JobTransformer;
