# Job Scraper Guide

Complete guide for using the JPMS job scraping system.

## Overview

The job scraper extracts job listings and stores them in the database with normalized data. It includes:

- **Ethical scraping** with rate limiting
- **Skill normalization** (e.g., "JS" → "JavaScript")
- **Duplicate detection** by job URL
- **Data transformation** to match database schema
- **CLI tool** for easy execution

---

## Quick Start

### Run the Scraper

```bash
# Scrape 15 demo jobs
node scripts/runScraper.js --max 15

# Scrape and export to JSON
node scripts/runScraper.js --max 20 --export-json

# Show help
node scripts/runScraper.js --help
```

### Output

The scraper will:
1. Fetch/generate job listings
2. Transform data to database schema
3. Check for duplicates
4. Store in PostgreSQL
5. Display summary statistics

---

## Configuration

### Environment Variables

Add to your `.env` file:

```bash
# Scraper settings
SCRAPER_DELAY_MS=2000        # Delay between requests (milliseconds)
SCRAPER_MAX_JOBS=20          # Maximum jobs per run
SCRAPER_TIMEOUT_MS=10000     # Request timeout
```

### Command Line Options

| Option | Description | Default |
|--------|-------------|---------|
| `--source <name>` | Source to scrape from | `demo` |
| `--max <number>` | Maximum jobs to scrape | `20` |
| `--export-json` | Export results to JSON | `false` |
| `--help` | Show help message | - |

---

## How It Works

### 1. Data Extraction

The scraper extracts:
- Job title
- Company name
- Industry
- Required skills
- Experience level
- Location
- Job type
- Job description
- Source URL

### 2. Skill Normalization

Skills are automatically normalized:

| Input | Output |
|-------|--------|
| `js`, `JS` | `JavaScript` |
| `node`, `nodejs` | `Node.js` |
| `react`, `reactjs` | `React` |
| `postgres` | `PostgreSQL` |

### 3. Data Transformation

Raw data is transformed to match the Job schema:

```javascript
{
  job_title: "Senior Developer",
  company_name: "TechCorp",
  industry: "Technology",
  required_skills: ["JavaScript", "React", "Node.js"],
  experience_level: "Senior",  // Normalized: Entry/Mid/Senior/Lead/Executive
  location: "San Francisco, CA",
  job_type: "Full-time",       // Normalized: Full-time/Part-time/Contract/Internship
  source: "Demo Scraper",
  job_url: "https://example.com/jobs/1"
}
```

### 4. Duplicate Detection

Jobs are checked against existing entries by `job_url` to prevent duplicates.

---

## Example Output

### Console Output

```
==================================================
🤖 JPMS Job Scraper
==================================================
Source: demo
Max Jobs: 15
==================================================

🔍 Starting job scraping process...

📦 Processing 15 jobs...

✓ Stored: Senior Full Stack Developer at TechCorp Solutions
✓ Stored: Data Engineer at DataFlow Inc
✓ Stored: Frontend Developer at Creative Digital Agency
⊘ Duplicate: DevOps Engineer at CloudScale Systems
✓ Stored: Machine Learning Engineer at AI Innovations Lab
...

==================================================
📊 Scraping Summary
==================================================
Total jobs scraped: 15
Successfully stored: 12
Duplicates skipped: 3
Errors: 0
Duration: 8.45s
==================================================

📈 Database Statistics:

Total jobs in database: 27

Jobs by source:
  - Demo Scraper: 15
  - LinkedIn: 8
  - Indeed: 4

✅ Scraping completed successfully!
```

### JSON Export

When using `--export-json`, jobs are saved to `examples/scraped-jobs.json`:

```json
[
  {
    "id": 1,
    "job_title": "Senior Full Stack Developer",
    "company_name": "TechCorp Solutions",
    "industry": "Technology",
    "required_skills": ["JavaScript", "React", "Node.js", "PostgreSQL", "AWS"],
    "experience_level": "Senior",
    "location": "San Francisco, CA",
    "job_type": "Full-time",
    "source": "Demo Scraper",
    "job_url": "https://example.com/jobs/1",
    "created_at": "2026-01-09T09:15:00.000Z",
    "updated_at": "2026-01-09T09:15:00.000Z"
  }
]
```

---

## Ethical Scraping Guidelines

### ✅ Best Practices

1. **Respect robots.txt** - Check site's robots.txt before scraping
2. **Rate limiting** - Default 2-second delay between requests
3. **User agent** - Identify your scraper with proper user agent
4. **Terms of service** - Verify you're allowed to scrape
5. **No authentication bypass** - Only scrape public data
6. **Reasonable limits** - Don't overload servers (max 20 jobs)

### ⚠️ Legal Considerations

- Always check website terms of service
- Respect copyright and data ownership
- Don't scrape personal/private information
- Consider using official APIs when available

### 🔧 Current Implementation

The demo scraper generates sample jobs for testing. For production:

1. Verify target site allows scraping
2. Use official APIs if available
3. Implement site-specific selectors
4. Add proper error handling
5. Monitor for site structure changes

---

## Troubleshooting

### Common Issues

**Issue**: "Error fetching URL"
- **Solution**: Check internet connection, verify URL is accessible

**Issue**: "Validation failed"
- **Solution**: Check that required fields (title, company, industry) are present

**Issue**: "Database connection error"
- **Solution**: Ensure PostgreSQL is running and `.env` is configured

**Issue**: "All jobs marked as duplicates"
- **Solution**: Jobs with same URL already exist, use different source or clear database

---

## Architecture

```
src/scrapers/
├── baseScraper.js           # Base class with rate limiting
├── jobBoardScraper.js       # Job board scraping logic
└── utils/
    ├── dataExtractor.js     # HTML parsing utilities
    ├── skillNormalizer.js   # Skill normalization
    └── jobTransformer.js    # Data transformation

src/services/
└── scraperService.js        # Orchestration & storage

scripts/
└── runScraper.js           # CLI tool
```

---

## Next Steps

After scraping jobs, you can:

1. **View jobs via API**
   ```bash
   curl http://localhost:3000/api/jobs
   ```

2. **Implement matching** (Milestone 3)
   - Match candidates with scraped jobs
   - Calculate compatibility scores

3. **Add more sources**
   - Implement site-specific scrapers
   - Use official job board APIs

4. **Schedule scraping**
   - Set up cron jobs for regular scraping
   - Monitor for new listings

---

## Support

For issues or questions:
- Check the [README.md](file:///C:/Users/adity/JPMS/README.md)
- Review [example-scraped-jobs.json](file:///C:/Users/adity/JPMS/examples/example-scraped-jobs.json)
- Examine scraper logs for errors
