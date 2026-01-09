# JPMS Project Submission

## Quick Start Commands

```bash
# 1. Install dependencies
npm install

# 2. Setup database
createdb jpms_db

# 3. Run migrations
npm run migrate

# 4. Scrape sample jobs
node scripts/runScraper.js --max 15

# 5. Start server
npm start

# 6. Open admin dashboard
# Visit http://localhost:3000
```

## Test API

```bash
# Create test candidate
curl -X POST http://localhost:3000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "preferred_industries": ["Technology"],
    "preferred_roles": ["Software Engineer"],
    "preferred_skills": ["JavaScript", "React", "Node.js"],
    "location": "San Francisco, CA",
    "experience_level": "Mid"
  }'

# Get matches
curl http://localhost:3000/api/matches/1/top?limit=10
```

## Project Highlights

- ✅ All 5 assessment requirements met
- ✅ Clean, maintainable code
- ✅ Comprehensive documentation
- ✅ Working admin dashboard
- ✅ Explainable matching algorithm
- ✅ Ethical scraping implementation

## Documentation

- **README.md** - Complete setup and usage guide
- **ASSESSMENT_CHECKLIST.md** - Requirements verification
- **SCRAPER_GUIDE.md** - Scraping details
- **MATCHING_GUIDE.md** - Algorithm explanation
- **SAMPLE_REQUESTS.md** - API examples

## Tech Stack

- Node.js + Express.js
- PostgreSQL
- Axios + Cheerio
- Vanilla JavaScript (UI)
