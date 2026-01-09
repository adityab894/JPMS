# Job Preference Matching System

A production-ready backend system for matching candidates with job opportunities based on their preferences.

## Overview

This system implements a rule-based job matching algorithm that manages candidate profiles, scrapes job listings, and matches candidates with suitable positions using weighted scoring.

## Features

- **Candidate Management** - Store profiles with job preferences (industries, roles, skills, location, experience)
- **Job Scraping** - Ethical web scraping with rate limiting and skill normalization
- **Smart Matching** - Weighted scoring algorithm (Skills 40%, Role 25%, Industry 15%, Location 10%, Experience 10%)
- **Admin Dashboard** - Web interface for viewing candidates and their matched jobs
- **RESTful API** - Complete API for all operations

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL
- **Scraping**: Axios + Cheerio
- **Frontend**: HTML/CSS/JavaScript

## Quick Start

### Prerequisites
- Node.js (v18+)
- PostgreSQL (v14+)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# 3. Create database
createdb jpms_db

# 4. Run migrations
npm run migrate

# 5. Scrape sample jobs (optional)
node scripts/runScraper.js --max 15

# 6. Start server
npm start
```

Server runs on http://localhost:3000

## Usage

### Admin Dashboard
Open http://localhost:3000 to:
- View all candidates
- Select a candidate to see matched jobs
- View match scores and breakdowns
- Filter results by minimum score

### API Endpoints

#### Candidates
```bash
# Create candidate
POST /api/candidates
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
# Get matches for candidate
GET /api/matches/:candidateId

# Get top N matches
GET /api/matches/:candidateId/top?limit=10

# Get matches above minimum score
GET /api/matches/:candidateId/above?minScore=70

# Admin view - all candidates with matches
GET /api/matches/admin?limit=5

# Match statistics
GET /api/matches/stats
```

## Project Structure

```
JPMS/
├── migrations/              # Database schema
├── src/
│   ├── config/             # Database configuration
│   ├── models/             # Data models (Candidate, Job)
│   ├── controllers/        # API request handlers
│   ├── routes/             # API routes
│   ├── services/           # Business logic (matching, scraping)
│   └── scrapers/           # Web scraping utilities
├── scripts/                # CLI tools (runScraper.js)
├── public/                 # Admin dashboard UI
├── examples/               # Sample outputs
├── server.js               # Application entry point
└── package.json
```

## Matching Algorithm

The system uses weighted scoring across 5 criteria:

1. **Skills Match (40 points)** - Percentage of required skills the candidate has
2. **Role Match (25 points)** - Job title matches preferred roles
3. **Industry Match (15 points)** - Job industry in preferred industries  
4. **Location Match (10 points)** - Location compatibility (remote jobs match all)
5. **Experience Match (10 points)** - Experience level alignment (±1 level = 5 pts)

**Total Score: 0-100 points**

### Example
Candidate with JavaScript, React, Node.js skills applying for "Senior Full Stack Developer" requiring JavaScript, React, Node.js, AWS, Docker:

- Skills: 24/40 (3/5 skills = 60%)
- Role: 25/25 (matches "Full Stack Developer")
- Industry: 15/15 (Technology)
- Location: 10/10 (San Francisco, CA)
- Experience: 5/10 (Mid vs Senior = 1 level difference)
- **Total: 79 points**

## Job Scraping

### Features
- Rate limiting (2-second delays)
- User agent rotation
- Skill normalization (e.g., "js" → "JavaScript")
- Duplicate detection by job URL
- Configurable job limits

### Usage
```bash
# Scrape 15 jobs
node scripts/runScraper.js --max 15

# Scrape and export to JSON
node scripts/runScraper.js --max 20 --export-json

# Show help
node scripts/runScraper.js --help
```

## Database Schema

### Candidates Table
```sql
CREATE TABLE candidates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    preferred_industries TEXT[],
    preferred_roles TEXT[],
    preferred_skills TEXT[],
    location VARCHAR(255),
    experience_level VARCHAR(50),
    job_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
    id SERIAL PRIMARY KEY,
    job_title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(255) NOT NULL,
    required_skills TEXT[],
    experience_level VARCHAR(50),
    location VARCHAR(255),
    source VARCHAR(100),
    job_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Development

```bash
# Run in development mode with auto-reload
npm run dev

# Run database migrations
npm run migrate

# Run job scraper
node scripts/runScraper.js
```

## Environment Variables

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=jpms_db
DB_USER=postgres
DB_PASSWORD=your_password

# Server
PORT=3000
NODE_ENV=development

# Scraper
SCRAPER_DELAY_MS=2000
SCRAPER_MAX_JOBS=20
SCRAPER_TIMEOUT_MS=10000
```

## Testing

```bash
# Create test candidate
curl -X POST http://localhost:3000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "preferred_industries": ["Technology"],
    "preferred_roles": ["Software Engineer"],
    "preferred_skills": ["JavaScript", "React", "Node.js"]
  }'

# Get matches
curl http://localhost:3000/api/matches/1/top?limit=10
```

## Architecture

- **Layered Design** - Models → Services → Controllers → Routes
- **Separation of Concerns** - Clear responsibility boundaries
- **RESTful API** - Standard HTTP methods and status codes
- **Error Handling** - Comprehensive error handling throughout
- **Input Validation** - Request validation at controller level

## License

ISC

## Author

Built to demonstrate clean architecture, database design, API development, web scraping, and matching algorithms.
