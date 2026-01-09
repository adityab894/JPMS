# Sample API Requests and Responses

This document contains sample requests and responses for testing the JPMS API.

## Candidate API Examples

### Create Candidate - Example 1 (Full Profile)

**Request:**
```http
POST http://localhost:3000/api/candidates
Content-Type: application/json

{
  "name": "Sarah Johnson",
  "email": "sarah.johnson@example.com",
  "preferred_industries": ["Technology", "Healthcare"],
  "preferred_roles": ["Software Engineer", "Full Stack Developer"],
  "preferred_skills": ["JavaScript", "React", "Node.js", "PostgreSQL"],
  "location": "San Francisco, CA",
  "experience_level": "Mid",
  "job_type": "Full-time"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Sarah Johnson",
    "email": "sarah.johnson@example.com",
    "preferred_industries": ["Technology", "Healthcare"],
    "preferred_roles": ["Software Engineer", "Full Stack Developer"],
    "preferred_skills": ["JavaScript", "React", "Node.js", "PostgreSQL"],
    "location": "San Francisco, CA",
    "experience_level": "Mid",
    "job_type": "Full-time",
    "created_at": "2026-01-08T10:30:00.000Z",
    "updated_at": "2026-01-08T10:30:00.000Z"
  }
}
```

### Create Candidate - Example 2 (Minimal Profile)

**Request:**
```http
POST http://localhost:3000/api/candidates
Content-Type: application/json

{
  "name": "Mike Chen",
  "email": "mike.chen@example.com",
  "preferred_industries": ["Finance"],
  "preferred_roles": ["Data Analyst"],
  "preferred_skills": ["Python", "SQL", "Tableau"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "name": "Mike Chen",
    "email": "mike.chen@example.com",
    "preferred_industries": ["Finance"],
    "preferred_roles": ["Data Analyst"],
    "preferred_skills": ["Python", "SQL", "Tableau"],
    "location": null,
    "experience_level": null,
    "job_type": null,
    "created_at": "2026-01-08T10:32:00.000Z",
    "updated_at": "2026-01-08T10:32:00.000Z"
  }
}
```

### Create Candidate - Error Example (Missing Required Fields)

**Request:**
```http
POST http://localhost:3000/api/candidates
Content-Type: application/json

{
  "email": "incomplete@example.com"
}
```

**Response:**
```json
{
  "success": false,
  "error": "Name and email are required fields"
}
```

### Create Candidate - Error Example (Duplicate Email)

**Request:**
```http
POST http://localhost:3000/api/candidates
Content-Type: application/json

{
  "name": "John Duplicate",
  "email": "sarah.johnson@example.com"
}
```

**Response:**
```json
{
  "success": false,
  "error": "A candidate with this email already exists"
}
```

### Get All Candidates

**Request:**
```http
GET http://localhost:3000/api/candidates
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 2,
      "name": "Mike Chen",
      "email": "mike.chen@example.com",
      "preferred_industries": ["Finance"],
      "preferred_roles": ["Data Analyst"],
      "preferred_skills": ["Python", "SQL", "Tableau"],
      "location": null,
      "experience_level": null,
      "job_type": null,
      "created_at": "2026-01-08T10:32:00.000Z",
      "updated_at": "2026-01-08T10:32:00.000Z"
    },
    {
      "id": 1,
      "name": "Sarah Johnson",
      "email": "sarah.johnson@example.com",
      "preferred_industries": ["Technology", "Healthcare"],
      "preferred_roles": ["Software Engineer", "Full Stack Developer"],
      "preferred_skills": ["JavaScript", "React", "Node.js", "PostgreSQL"],
      "location": "San Francisco, CA",
      "experience_level": "Mid",
      "job_type": "Full-time",
      "created_at": "2026-01-08T10:30:00.000Z",
      "updated_at": "2026-01-08T10:30:00.000Z"
    }
  ]
}
```

---

## Job API Examples

### Create Job - Example 1 (Tech Company)

**Request:**
```http
POST http://localhost:3000/api/jobs
Content-Type: application/json

{
  "job_title": "Senior Full Stack Engineer",
  "company_name": "TechCorp Inc",
  "industry": "Technology",
  "required_skills": ["JavaScript", "React", "Node.js", "AWS", "Docker"],
  "experience_level": "Senior",
  "location": "San Francisco, CA",
  "job_type": "Full-time",
  "source": "LinkedIn",
  "job_url": "https://linkedin.com/jobs/view/12345"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "job_title": "Senior Full Stack Engineer",
    "company_name": "TechCorp Inc",
    "industry": "Technology",
    "required_skills": ["JavaScript", "React", "Node.js", "AWS", "Docker"],
    "experience_level": "Senior",
    "location": "San Francisco, CA",
    "job_type": "Full-time",
    "source": "LinkedIn",
    "job_url": "https://linkedin.com/jobs/view/12345",
    "created_at": "2026-01-08T10:35:00.000Z",
    "updated_at": "2026-01-08T10:35:00.000Z"
  }
}
```

### Create Job - Example 2 (Healthcare)

**Request:**
```http
POST http://localhost:3000/api/jobs
Content-Type: application/json

{
  "job_title": "Healthcare Data Engineer",
  "company_name": "MedTech Solutions",
  "industry": "Healthcare",
  "required_skills": ["Python", "SQL", "ETL", "HIPAA Compliance"],
  "experience_level": "Mid",
  "location": "Remote",
  "job_type": "Full-time",
  "source": "Indeed",
  "job_url": "https://indeed.com/viewjob?jk=abc123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 2,
    "job_title": "Healthcare Data Engineer",
    "company_name": "MedTech Solutions",
    "industry": "Healthcare",
    "required_skills": ["Python", "SQL", "ETL", "HIPAA Compliance"],
    "experience_level": "Mid",
    "location": "Remote",
    "job_type": "Full-time",
    "source": "Indeed",
    "job_url": "https://indeed.com/viewjob?jk=abc123",
    "created_at": "2026-01-08T10:36:00.000Z",
    "updated_at": "2026-01-08T10:36:00.000Z"
  }
}
```

### Create Job - Example 3 (Finance)

**Request:**
```http
POST http://localhost:3000/api/jobs
Content-Type: application/json

{
  "job_title": "Junior Data Analyst",
  "company_name": "Global Finance Corp",
  "industry": "Finance",
  "required_skills": ["SQL", "Excel", "Tableau", "Python"],
  "experience_level": "Entry",
  "location": "New York, NY",
  "job_type": "Full-time"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "job_title": "Junior Data Analyst",
    "company_name": "Global Finance Corp",
    "industry": "Finance",
    "required_skills": ["SQL", "Excel", "Tableau", "Python"],
    "experience_level": "Entry",
    "location": "New York, NY",
    "job_type": "Full-time",
    "source": null,
    "job_url": null,
    "created_at": "2026-01-08T10:37:00.000Z",
    "updated_at": "2026-01-08T10:37:00.000Z"
  }
}
```

### Create Job - Error Example (Missing Required Fields)

**Request:**
```http
POST http://localhost:3000/api/jobs
Content-Type: application/json

{
  "job_title": "Software Engineer"
}
```

**Response:**
```json
{
  "success": false,
  "error": "Job title, company name, and industry are required fields"
}
```

### Get All Jobs

**Request:**
```http
GET http://localhost:3000/api/jobs
```

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 3,
      "job_title": "Junior Data Analyst",
      "company_name": "Global Finance Corp",
      "industry": "Finance",
      "required_skills": ["SQL", "Excel", "Tableau", "Python"],
      "experience_level": "Entry",
      "location": "New York, NY",
      "job_type": "Full-time",
      "source": null,
      "job_url": null,
      "created_at": "2026-01-08T10:37:00.000Z",
      "updated_at": "2026-01-08T10:37:00.000Z"
    },
    {
      "id": 2,
      "job_title": "Healthcare Data Engineer",
      "company_name": "MedTech Solutions",
      "industry": "Healthcare",
      "required_skills": ["Python", "SQL", "ETL", "HIPAA Compliance"],
      "experience_level": "Mid",
      "location": "Remote",
      "job_type": "Full-time",
      "source": "Indeed",
      "job_url": "https://indeed.com/viewjob?jk=abc123",
      "created_at": "2026-01-08T10:36:00.000Z",
      "updated_at": "2026-01-08T10:36:00.000Z"
    },
    {
      "id": 1,
      "job_title": "Senior Full Stack Engineer",
      "company_name": "TechCorp Inc",
      "industry": "Technology",
      "required_skills": ["JavaScript", "React", "Node.js", "AWS", "Docker"],
      "experience_level": "Senior",
      "location": "San Francisco, CA",
      "job_type": "Full-time",
      "source": "LinkedIn",
      "job_url": "https://linkedin.com/jobs/view/12345",
      "created_at": "2026-01-08T10:35:00.000Z",
      "updated_at": "2026-01-08T10:35:00.000Z"
    }
  ]
}
```

---

## Testing with cURL

### Create a Candidate
```bash
curl -X POST http://localhost:3000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sarah Johnson",
    "email": "sarah.johnson@example.com",
    "preferred_industries": ["Technology", "Healthcare"],
    "preferred_roles": ["Software Engineer"],
    "preferred_skills": ["JavaScript", "Node.js"]
  }'
```

### Get All Candidates
```bash
curl http://localhost:3000/api/candidates
```

### Create a Job
```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "job_title": "Senior Full Stack Engineer",
    "company_name": "TechCorp Inc",
    "industry": "Technology",
    "required_skills": ["JavaScript", "React", "Node.js"]
  }'
```

### Get All Jobs
```bash
curl http://localhost:3000/api/jobs
```
