const cheerio = require('cheerio');

/**
 * Data extraction utilities for parsing HTML
 */
class DataExtractor {
  /**
   * Extract text from element, clean and trim
   */
  static extractText($, selector, defaultValue = '') {
    try {
      const element = $(selector);
      if (element.length === 0) return defaultValue;

      return element.text().trim().replace(/\s+/g, ' ');
    } catch (error) {
      return defaultValue;
    }
  }

  /**
   * Extract attribute from element
   */
  static extractAttribute($, selector, attribute, defaultValue = '') {
    try {
      const element = $(selector);
      if (element.length === 0) return defaultValue;

      return element.attr(attribute) || defaultValue;
    } catch (error) {
      return defaultValue;
    }
  }

  /**
   * Extract multiple text values from elements
   */
  static extractMultiple($, selector) {
    const results = [];
    try {
      $(selector).each((i, elem) => {
        const text = $(elem).text().trim();
        if (text) {
          results.push(text);
        }
      });
    } catch (error) {
      // Return empty array on error
    }
    return results;
  }

  /**
   * Clean and normalize text
   */
  static cleanText(text) {
    if (!text) return '';

    return text
      .replace(/\s+/g, ' ')  // Replace multiple spaces with single space
      .replace(/\n+/g, ' ')  // Replace newlines with space
      .replace(/\t+/g, ' ')  // Replace tabs with space
      .trim();
  }

  /**
   * Extract skills from text using common patterns
   */
  static extractSkillsFromText(text) {
    if (!text) return [];

    const skills = [];
    const commonSkills = [
      'JavaScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'Swift', 'Kotlin',
      'React', 'Angular', 'Vue', 'Node.js', 'Express', 'Django', 'Flask', 'Spring',
      'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch',
      'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Git', 'CI/CD',
      'HTML', 'CSS', 'TypeScript', 'GraphQL', 'REST', 'API',
      'Machine Learning', 'AI', 'Data Science', 'Analytics'
    ];

    // Check for each skill in the text (case-insensitive)
    const lowerText = text.toLowerCase();
    commonSkills.forEach(skill => {
      if (lowerText.includes(skill.toLowerCase())) {
        skills.push(skill);
      }
    });

    return [...new Set(skills)]; // Remove duplicates
  }
}

module.exports = DataExtractor;
