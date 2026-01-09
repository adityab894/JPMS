# Job Preference Matching System (JPMS)

A complete backend system for matching candidates with job opportunities based on preferences and requirements.

> **Hiring Assessment Project** - Demonstrates database design, API development, web scraping, and matching algorithms.

---

## 🎯 Project Overview

This system implements a rule-based job matching algorithm that:
- Manages candidate profiles with job preferences
- Scrapes and stores job listings from various sources
- Matches candidates with suitable jobs using weighted scoring
- Provides an admin dashboard for viewing matches

---

## 📋 Features

### ✅ All Assessment Requirements Met

1. **Candidate Schema** - Comprehensive profile with preferences
2. **Job Schema** - Complete job information with source tracking
3. **Job Scraping** - Ethical scraping with rate limiting
4. **Matching Logic** - Weighted scoring (Skills 40%, Role 25%, Industry 15%, Location 10%, Experience 10%)
5. **Admin View** - Web-based dashboard at http://localhost:3000

---

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL
- **Scraping**: Axios + Cheerio
- **Frontend**: Vanilla HTML/CSS/JavaScript

---

## 📁 Project Structure

```
JPMS/
├── migrations/              # Database schema migrations
│   ├── 001_create_candidates_table.sql
│   └── 002_create_jobs_table.sql
├── src/
│   ├── config/             # Database configuration
│   │   ├── database.js
│   │   └── migrate.js
│   ├── models/             # Data models
│   │   ├── Candidate.js
│   │   └── Job.js
│   ├── controllers/        # API request handlers
│   │   ├── candidateController.js
│   │   ├── jobController.js
│   │   └── matchController.js
│   ├── routes/             # API route definitions
│   │   ├── candidateRoutes.js
│   │   ├── jobRoutes.js
│   │   └── matchRoutes.js
│   ├── services/           # Business logic
│   │   ├── matchingEngine.js
│   │   ├── matchService.js
│   │   └── scraperService.js
│   └── scrapers/           # Web scraping
│       ├── baseScraper.js
│       ├── jobBoardScraper.js
│       └── utils/
│           ├── dataExtractor.js
│           ├── skillNormalizer.js
│           └── jobTransformer.js
├── scripts/                # CLI tools
│   └── runScraper.js
├── public/                 # Admin dashboard UI
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── examples/               # Sample outputs
│   ├── example-scraped-jobs.json
│   └── example-match-results.json
├── .env.example           # Environment template
├── .gitignore
├── package.json
├── server.js              # Application entry point
├── README.md              # This file
├── ASSESSMENT_CHECKLIST.md # Requirements verification
├── SCRAPER_GUIDE.md       # Scraping documentation
├── MATCHING_GUIDE.md      # Matching algorithm details
└── SAMPLE_REQUESTS.md     # API examples
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)

### 1. Clone Repository
```bash
git clone <repository-url>
cd JPMS
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
```bash
cp .env.example .env
```

Edit `.env` with your PostgreSQL credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=jpms_db
DB_USER=postgres
DB_PASSWORD=your_password
PORT=3000
```

### 4. Create Database
```bash
# Using psql
psql -U postgres -c "CREATE DATABASE jpms_db;"

# Or use pgAdmin to create the database
```

### 5. Run Migrations
```bash
npm run migrate
```

This creates the `candidates` and `jobs` tables.

### 6. Scrape Sample Jobs
```bash
node scripts/runScraper.js --max 15
```

### 7. Start Server
```bash
npm start
# or for development with auto-reload
npm run dev
```

Server will start on http://localhost:3000

---

## 📊 Usage

### Admin Dashboard
Open http://localhost:3000 in your browser.

**Features:**
- View all candidates
- Select a candidate to see matched jobs
- Filter matches by minimum score
- View detailed scoring breakdown
- See matched skills

### API Endpoints

#### Candidates
```bash
# Create candidate
POST /api/candidates
Content-Type: application/json
{
  "name": "John Doe",
  "email": "john@example.com",
  "preferred_industries": ["Technology"],
  "preferred_roles": ["Software Engineer"],
  "preferred_skills": ["JavaScript", "React", "Node.js"],
  "location": "San Francisco, CA",
  "experience_level": "Mid"
}

# Get all candidates
GET /api/candidates
```

#### Jobs
```bash
# Create job
POST /api/jobs

# Get all jobs
GET /api/jobs
```

#### Matches
```bash
# Get all matches for candidate
GET /api/matches/:candidateId

# Get top N matches
GET /api/matches/:candidateId/top?limit=10

# Get matches above score
GET /api/matches/:candidateId/above?minScore=70

# Admin view - all candidates with matches
GET /api/matches/admin?limit=5

# Match statistics
GET /api/matches/stats
```

---

## 🔍 Scraping Approach

### Ethical Practices
- **Rate Limiting**: 2-second delay between requests
- **User Agent Rotation**: Random user agents
- **Request Timeout**: 10-second maximum
- **Job Limit**: Maximum 20 jobs per run (configurable)
- **Retry Logic**: Up to 3 retries with exponential backoff

### Skill Normalization
Skills are automatically normalized:
- "js", "JS" → "JavaScript"
- "node", "nodejs" → "Node.js"
- "react", "reactjs" → "React"
- "postgres" → "PostgreSQL"

### Run Scraper
```bash
# Scrape 15 jobs
node scripts/runScraper.js --max 15

# Scrape and export to JSON
node scripts/runScraper.js --max 20 --export-json

# Show help
node scripts/runScraper.js --help
```

---

## 🎯 Matching Logic

### Weighted Scoring Algorithm (100 points total)

1. **Skills Match (40%)**: `(matched_skills / required_skills) × 40`
2. **Role Match (25%)**: Job title contains preferred role
3. **Industry Match (15%)**: Job industry in preferred industries
4. **Location Match (10%)**: Location compatibility (remote = full points)
5. **Experience Match (10%)**: Experience level alignment (±1 level = 5 pts)

### Example Match
**Candidate:**
- Skills: ["JavaScript", "React", "Node.js"]
- Roles: ["Software Engineer"]
- Industries: ["Technology"]

**Job:**
- Title: "Senior Software Engineer"
- Skills: ["JavaScript", "React", "Node.js", "AWS", "Docker"]
- Industry: "Technology"

**Score:**
- Skills: 24/40 (3/5 = 60%)
- Role: 25/25 ✓
- Industry: 15/15 ✓
- Location: 10/10 ✓
- Experience: 5/10 (±1 level)
- **Total: 79 points**

---

## 📝 Assumptions & Limitations

### Assumptions
- All candidates have at least basic preferences set
- Job data is reasonably structured
- Skills can be normalized to standard names
- Remote jobs are universally acceptable

### Current Limitations
- Demo scraper only (not connected to real job boards)
- No authentication/authorization
- No salary range matching
- No job description NLP analysis

### Future Enhancements
- Real job board integration with APIs
- Salary range matching
- User authentication
- Email notifications for new matches
- Match history tracking
- Advanced filtering options

---

## 🧪 Testing

### Quick Test
```bash
# 1. Create a test candidate
curl -X POST http://localhost:3000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "preferred_industries": ["Technology"],
    "preferred_roles": ["Software Engineer"],
    "preferred_skills": ["JavaScript", "React", "Node.js"]
  }'

# 2. Scrape jobs
node scripts/runScraper.js --max 10

# 3. Get matches
curl http://localhost:3000/api/matches/1/top?limit=5

# 4. Open dashboard
# Visit http://localhost:3000
```

---

## 📚 Documentation

- **[ASSESSMENT_CHECKLIST.md](ASSESSMENT_CHECKLIST.md)** - Requirements verification
- **[SCRAPER_GUIDE.md](SCRAPER_GUIDE.md)** - Complete scraping documentation
- **[MATCHING_GUIDE.md](MATCHING_GUIDE.md)** - Matching algorithm details
- **[SAMPLE_REQUESTS.md](SAMPLE_REQUESTS.md)** - API examples with responses

---

## 🎓 Key Highlights

### Clean Architecture
- Layered design (Models → Services → Controllers → Routes)
- Separation of concerns
- RESTful API conventions
- Error handling throughout

### Explainable AI
- Transparent scoring algorithm
- Detailed breakdown for each match
- Matched skills listing
- No black-box decisions

### Production-Ready
- Input validation
- Error handling
- Logging
- Environment configuration
- Database migrations

---

## 📄 License

ISC

---

## 👤 Author

Built as a hiring assessment demonstrating:
- Database schema design
- RESTful API development
- Web scraping techniques
- Matching algorithms
- Full-stack development
- Clean code practices
