#!/usr/bin/env node

require('dotenv').config();
const ScraperService = require('../src/services/scraperService');
const fs = require('fs');
const path = require('path');

/**
 * CLI tool to run the job scraper
 */
async function main() {
  const args = process.argv.slice(2);

  // Parse command line arguments
  const options = {
    source: 'demo',
    maxJobs: parseInt(process.env.SCRAPER_MAX_JOBS) || 20,
    exportJson: false,
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--source' && args[i + 1]) {
      options.source = args[i + 1];
      i++;
    } else if (args[i] === '--max' && args[i + 1]) {
      options.maxJobs = parseInt(args[i + 1]);
      i++;
    } else if (args[i] === '--export-json') {
      options.exportJson = true;
    } else if (args[i] === '--help' || args[i] === '-h') {
      printHelp();
      process.exit(0);
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('🤖 JPMS Job Scraper');
  console.log('='.repeat(50));
  console.log(`Source: ${options.source}`);
  console.log(`Max Jobs: ${options.maxJobs}`);
  console.log('='.repeat(50) + '\n');

  try {
    const scraperService = new ScraperService();

    // Run scraping
    const stats = await scraperService.scrapeAndStore(options.source, options);

    // Export to JSON if requested
    if (options.exportJson && stats.jobs.length > 0) {
      const outputDir = path.join(__dirname, '../examples');
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const outputFile = path.join(outputDir, 'scraped-jobs.json');
      fs.writeFileSync(outputFile, JSON.stringify(stats.jobs, null, 2));
      console.log(`\n💾 Exported ${stats.jobs.length} jobs to: ${outputFile}\n`);
    }

    // Show database stats
    console.log('📈 Database Statistics:\n');
    const dbStats = await scraperService.getStats();
    console.log(`Total jobs in database: ${dbStats.total_jobs}`);
    console.log('\nJobs by source:');
    dbStats.by_source.forEach(s => {
      console.log(`  - ${s.source}: ${s.count}`);
    });

    console.log('\n✅ Scraping completed successfully!\n');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Scraping failed:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

function printHelp() {
  console.log(`
JPMS Job Scraper - Command Line Tool

Usage:
  node scripts/runScraper.js [options]

Options:
  --source <name>     Source to scrape from (default: demo)
  --max <number>      Maximum number of jobs to scrape (default: 20)
  --export-json       Export scraped jobs to JSON file
  --help, -h          Show this help message

Examples:
  # Scrape 10 demo jobs
  node scripts/runScraper.js --max 10

  # Scrape and export to JSON
  node scripts/runScraper.js --max 15 --export-json

  # Scrape from custom source
  node scripts/runScraper.js --source linkedin --max 20
`);
}

// Run the scraper
main();
