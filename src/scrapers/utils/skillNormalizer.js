/**
 * Skill normalization utilities
 */
class SkillNormalizer {
  /**
   * Skill normalization map
   */
  static skillMap = {
    // JavaScript variants
    'js': 'JavaScript',
    'javascript': 'JavaScript',
    'ecmascript': 'JavaScript',
    'es6': 'JavaScript',
    'es2015': 'JavaScript',

    // TypeScript
    'ts': 'TypeScript',
    'typescript': 'TypeScript',

    // Python
    'python': 'Python',
    'python3': 'Python',
    'py': 'Python',

    // Java
    'java': 'Java',
    'jdk': 'Java',

    // Node.js
    'node': 'Node.js',
    'nodejs': 'Node.js',
    'node.js': 'Node.js',

    // React
    'react': 'React',
    'reactjs': 'React',
    'react.js': 'React',

    // Angular
    'angular': 'Angular',
    'angularjs': 'Angular',

    // Vue
    'vue': 'Vue.js',
    'vuejs': 'Vue.js',
    'vue.js': 'Vue.js',

    // Databases
    'postgres': 'PostgreSQL',
    'postgresql': 'PostgreSQL',
    'mysql': 'MySQL',
    'mongo': 'MongoDB',
    'mongodb': 'MongoDB',
    'sql': 'SQL',

    // Cloud
    'aws': 'AWS',
    'amazon web services': 'AWS',
    'azure': 'Azure',
    'gcp': 'GCP',
    'google cloud': 'GCP',

    // DevOps
    'docker': 'Docker',
    'kubernetes': 'Kubernetes',
    'k8s': 'Kubernetes',
    'git': 'Git',
    'github': 'Git',
    'gitlab': 'Git',
  };

  /**
   * Normalize a single skill name
   */
  static normalize(skill) {
    if (!skill) return null;

    const cleaned = skill.trim().toLowerCase();
    return this.skillMap[cleaned] || this.capitalize(skill.trim());
  }

  /**
   * Normalize an array of skills
   */
  static normalizeArray(skills) {
    if (!Array.isArray(skills)) return [];

    const normalized = skills
      .map(skill => this.normalize(skill))
      .filter(skill => skill !== null);

    // Remove duplicates
    return [...new Set(normalized)];
  }

  /**
   * Parse skills from comma-separated string
   */
  static parseSkillString(skillString) {
    if (!skillString) return [];

    const skills = skillString
      .split(/[,;|]/)  // Split by comma, semicolon, or pipe
      .map(s => s.trim())
      .filter(s => s.length > 0);

    return this.normalizeArray(skills);
  }

  /**
   * Capitalize first letter of each word
   */
  static capitalize(str) {
    return str
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }

  /**
   * Extract and normalize skills from job description
   */
  static extractFromDescription(description) {
    if (!description) return [];

    const skills = [];
    const lowerDesc = description.toLowerCase();

    // Check for skills in our map
    Object.keys(this.skillMap).forEach(key => {
      if (lowerDesc.includes(key)) {
        skills.push(this.skillMap[key]);
      }
    });

    return [...new Set(skills)]; // Remove duplicates
  }
}

module.exports = SkillNormalizer;
