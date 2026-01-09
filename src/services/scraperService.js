const JobBoardScraper = require('../scrapers/jobBoardScraper');
const JobTransformer = require('../scrapers/utils/jobTransformer');
const Job = require('../models/Job');

/**
 * Scraper service - orchestrates job scraping and storage
 */
class ScraperService {
  constructor() {
    this.scraper = new JobBoardScraper();
  }

  /**
   * Run scraping process and store jobs in database
   */
  async scrapeAndStore(source = 'demo', options = {}) {
    const startTime = Date.now();
    const stats = {
      total: 0,
      stored: 0,
      duplicates: 0,
      errors: 0,
      jobs: [],
    };

    try {
      console.log('🔍 Starting job scraping process...\n');

      // Scrape jobs
      const rawJobs = await this.scraper.scrapeJobs(source);
      stats.total = rawJobs.length;

      console.log(`\n📦 Processing ${stats.total} jobs...\n`);

      // Transform and store each job
      for (const rawJob of rawJobs) {
        try {
          // Transform to database schema
          const transformedJob = JobTransformer.transform(rawJob);

          // Validate
          JobTransformer.validate(transformedJob);

          // Check for duplicates by job_url
          if (transformedJob.job_url) {
            const existing = await this.checkDuplicate(transformedJob.job_url);
            if (existing) {
              console.log(`⊘ Duplicate: ${transformedJob.job_title} at ${transformedJob.company_name}`);
              stats.duplicates++;
              continue;
            }
          }

          // Store in database
          const savedJob = await Job.create(transformedJob);
          console.log(`✓ Stored: ${savedJob.job_title} at ${savedJob.company_name}`);
          stats.stored++;
          stats.jobs.push(savedJob);

        } catch (error) {
          console.error(`✗ Error processing job: ${error.message}`);
          stats.errors++;
        }
      }

      const duration = ((Date.now() - startTime) / 1000).toFixed(2);

      console.log('\n' + '='.repeat(50));
      console.log('📊 Scraping Summary');
      console.log('='.repeat(50));
      console.log(`Total jobs scraped: ${stats.total}`);
      console.log(`Successfully stored: ${stats.stored}`);
      console.log(`Duplicates skipped: ${stats.duplicates}`);
      console.log(`Errors: ${stats.errors}`);
      console.log(`Duration: ${duration}s`);
      console.log('='.repeat(50) + '\n');

      return stats;
    } catch (error) {
      console.error('❌ Scraping failed:', error.message);
      throw error;
    }
  }

  /**
   * Check if job URL already exists in database
   */
  async checkDuplicate(jobUrl) {
    try {
      const { query } = require('../config/database');
      const result = await query('SELECT id FROM jobs WHERE job_url = $1 LIMIT 1', [jobUrl]);
      return result.rows.length > 0;
    } catch (error) {
      console.error('Error checking duplicate:', error.message);
      return false;
    }
  }

  /**
   * Get scraping statistics
   */
  async getStats() {
    try {
      const { query } = require('../config/database');

      const totalJobs = await query('SELECT COUNT(*) as count FROM jobs');
      const jobsBySource = await query(`
        SELECT source, COUNT(*) as count 
        FROM jobs 
        GROUP BY source 
        ORDER BY count DESC
      `);
      const recentJobs = await query(`
        SELECT job_title, company_name, created_at 
        FROM jobs 
        ORDER BY created_at DESC 
        LIMIT 5
      `);

      return {
        total_jobs: parseInt(totalJobs.rows[0].count),
        by_source: jobsBySource.rows,
        recent_jobs: recentJobs.rows,
      };
    } catch (error) {
      console.error('Error getting stats:', error.message);
      throw error;
    }
  }
}

module.exports = ScraperService;
