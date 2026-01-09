# Job Matching Guide

Complete guide for the JPMS job matching system with weighted scoring.

## Overview

The matching system uses a rule-based algorithm with weighted scoring to match candidates with suitable jobs. The system is transparent, explainable, and requires no machine learning.

**Total Score: 100 points**

---

## Scoring Breakdown

### 1. Skills Match (40 points)

**Weight:** 40% of total score  
**Logic:** Percentage of required job skills that the candidate has

**Calculation:**
```
skills_score = (matched_skills / required_skills) × 40
```

**Example:**
- Job requires: `["JavaScript", "React", "Node.js", "AWS", "Docker"]` (5 skills)
- Candidate has: `["JavaScript", "React", "Node.js", "PostgreSQL"]` (4 skills)
- Matched: `["JavaScript", "React", "Node.js"]` (3 skills)
- Score: `(3 / 5) × 40 = 24 points`

### 2. Role Match (25 points)

**Weight:** 25% of total score  
**Logic:** Does the job title match any of the candidate's preferred roles?

**Calculation:**
- Match found: **25 points**
- No match: **0 points**

**Matching Rules:**
- Case-insensitive
- Partial match (e.g., "Software Engineer" matches "Senior Software Engineer")
- Bidirectional (job title in role OR role in job title)

**Example:**
- Candidate prefers: `["Software Engineer", "Full Stack Developer"]`
- Job title: "Senior Full Stack Developer"
- Match: ✓ (contains "Full Stack Developer")
- Score: **25 points**

### 3. Industry Match (15 points)

**Weight:** 15% of total score  
**Logic:** Is the job's industry in the candidate's preferred industries?

**Calculation:**
- Match found: **15 points**
- No match: **0 points**

**Example:**
- Candidate prefers: `["Technology", "Healthcare"]`
- Job industry: "Technology"
- Match: ✓
- Score: **15 points**

### 4. Location Match (10 points)

**Weight:** 10% of total score  
**Logic:** Location compatibility

**Calculation:**
- Remote job: **10 points** (matches any preference)
- Exact location match: **10 points**
- Partial location match: **5 points** (same city/region)
- No match: **0 points**

**Example:**
- Candidate location: "San Francisco, CA"
- Job location: "San Francisco, CA"
- Match: ✓ (exact)
- Score: **10 points**

### 5. Experience Level Match (10 points)

**Weight:** 10% of total score  
**Logic:** How close is the candidate's experience to the job requirement?

**Experience Hierarchy:**
`Entry → Mid → Senior → Lead → Executive`

**Calculation:**
- Exact match: **10 points**
- One level difference: **5 points**
- Two+ levels difference: **0 points**

**Example:**
- Candidate: "Mid"
- Job requires: "Senior"
- Difference: 1 level
- Score: **5 points**

---

## API Endpoints

### Get All Matches for Candidate

```http
GET /api/matches/:candidateId
```

Returns all job matches for a candidate, sorted by score.

**Example:**
```bash
curl http://localhost:3000/api/matches/1
```

**Response:**
```json
{
  "success": true,
  "data": {
    "candidate_id": 1,
    "candidate_name": "Sarah Johnson",
    "candidate_preferences": {
      "industries": ["Technology", "Healthcare"],
      "roles": ["Software Engineer", "Full Stack Developer"],
      "skills": ["JavaScript", "React", "Node.js", "PostgreSQL"],
      "location": "San Francisco, CA",
      "experience_level": "Mid"
    },
    "total_jobs": 15,
    "total_matches": 12,
    "matches": [...]
  }
}
```

### Get Top N Matches

```http
GET /api/matches/:candidateId/top?limit=10
```

Returns top N matches (default: 10).

**Example:**
```bash
curl http://localhost:3000/api/matches/1/top?limit=5
```

### Get Matches Above Score

```http
GET /api/matches/:candidateId/above?minScore=50
```

Returns only matches above a minimum score.

**Example:**
```bash
curl http://localhost:3000/api/matches/1/above?minScore=70
```

### Admin View - All Candidates

```http
GET /api/matches/admin?limit=5
```

Returns all candidates with their top matches (admin view).

**Example:**
```bash
curl http://localhost:3000/api/matches/admin?limit=3
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total_candidates": 2,
    "candidates": [
      {
        "candidate_id": 1,
        "candidate_name": "Sarah Johnson",
        "candidate_email": "sarah.johnson@example.com",
        "top_matches": [...]
      }
    ]
  }
}
```

### Get Match Statistics

```http
GET /api/matches/stats
```

Returns matching statistics.

**Example:**
```bash
curl http://localhost:3000/api/matches/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "total_candidates": 2,
    "total_jobs": 15,
    "average_matches_per_candidate": 12,
    "candidates_with_matches": 2
  }
}
```

---

## Match Result Format

Each match includes:

```json
{
  "job_id": 4,
  "job_title": "Senior Full Stack Developer",
  "company_name": "TechCorp Solutions",
  "total_score": 90,
  "breakdown": {
    "skills_score": 40,
    "role_score": 25,
    "industry_score": 15,
    "location_score": 10,
    "experience_score": 0
  },
  "matched_skills": [
    "JavaScript",
    "React",
    "Node.js",
    "PostgreSQL"
  ],
  "job_details": {
    "location": "San Francisco, CA",
    "job_type": "Full-time",
    "experience_level": "Senior",
    "required_skills": [
      "JavaScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "AWS"
    ]
  }
}
```

---

## Scoring Examples

### Example 1: Perfect Match (100 points)

**Candidate:**
- Skills: `["JavaScript", "React", "Node.js"]`
- Roles: `["Full Stack Developer"]`
- Industries: `["Technology"]`
- Location: `"Remote"`
- Experience: `"Senior"`

**Job:**
- Title: "Senior Full Stack Developer"
- Skills: `["JavaScript", "React", "Node.js"]`
- Industry: "Technology"
- Location: "Remote"
- Experience: "Senior"

**Score Breakdown:**
- Skills: 40/40 (100% match)
- Role: 25/25 (match)
- Industry: 15/15 (match)
- Location: 10/10 (remote)
- Experience: 10/10 (exact)
- **Total: 100 points** ✓

### Example 2: Good Match (75 points)

**Candidate:**
- Skills: `["Python", "SQL", "AWS"]`
- Roles: `["Data Engineer"]`
- Industries: `["Technology"]`
- Location: `"San Francisco, CA"`
- Experience: `"Mid"`

**Job:**
- Title: "Data Engineer"
- Skills: `["Python", "SQL", "Apache Spark", "AWS", "ETL"]`
- Industry: "Technology"
- Location: "Remote"
- Experience: "Mid"

**Score Breakdown:**
- Skills: 24/40 (3/5 = 60%)
- Role: 25/25 (match)
- Industry: 15/15 (match)
- Location: 10/10 (remote)
- Experience: 10/10 (exact)
- **Total: 84 points** ✓

### Example 3: Weak Match (30 points)

**Candidate:**
- Skills: `["JavaScript", "React"]`
- Roles: `["Frontend Developer"]`
- Industries: `["Technology"]`
- Location: `"New York, NY"`
- Experience: `"Entry"`

**Job:**
- Title: "Backend Developer"
- Skills: `["Java", "Spring Boot", "PostgreSQL", "Microservices"]`
- Industry: "Finance"
- Location: "Boston, MA"
- Experience: "Senior"

**Score Breakdown:**
- Skills: 0/40 (no match)
- Role: 0/25 (no match)
- Industry: 0/15 (no match)
- Location: 0/10 (no match)
- Experience: 0/10 (3 levels difference)
- **Total: 0 points** ✗

---

## Usage Workflow

### 1. Create Candidate

```bash
curl -X POST http://localhost:3000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "preferred_industries": ["Technology"],
    "preferred_roles": ["Software Engineer"],
    "preferred_skills": ["JavaScript", "React", "Node.js"],
    "location": "San Francisco, CA",
    "experience_level": "Mid"
  }'
```

### 2. Scrape Jobs

```bash
node scripts/runScraper.js --max 15
```

### 3. Get Matches

```bash
curl http://localhost:3000/api/matches/1/top?limit=10
```

### 4. Review Results

Examine:
- Total scores
- Scoring breakdown
- Matched skills
- Job details

---

## Customization

### Adjust Scoring Weights

Edit `src/services/matchingEngine.js`:

```javascript
this.weights = {
  skills: 50,      // Increase skill importance
  role: 20,        // Decrease role importance
  industry: 15,
  location: 10,
  experience: 5,   // Decrease experience importance
};
```

### Add Minimum Score Filter

```bash
# Only show matches above 60 points
curl http://localhost:3000/api/matches/1/above?minScore=60
```

---

## Best Practices

1. **Skills are King** - 40% weight ensures technical fit is prioritized
2. **Role Matters** - 25% ensures job title alignment
3. **Industry Preference** - 15% for sector alignment
4. **Location Flexibility** - Remote jobs always score full points
5. **Experience Tolerance** - ±1 level gets partial credit

---

## Troubleshooting

**Issue:** All scores are 0
- **Solution:** Check candidate has preferences set and jobs exist in database

**Issue:** No matches returned
- **Solution:** Lower minimum score or check candidate preferences match available jobs

**Issue:** Unexpected scores
- **Solution:** Review scoring breakdown to see which criteria matched/didn't match

---

## Next Steps

- Add salary range matching
- Implement job type preferences (remote/hybrid/on-site)
- Add company size preferences
- Create notification system for new matches
- Build matching history tracking
