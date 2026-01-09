-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    job_title VARCHAR(255) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(255) NOT NULL,
    required_skills TEXT[] NOT NULL DEFAULT '{}',
    experience_level VARCHAR(50),
    location VARCHAR(255),
    job_type VARCHAR(50),
    source VARCHAR(100),
    job_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for common queries
CREATE INDEX idx_jobs_industry ON jobs(industry);
CREATE INDEX idx_jobs_location ON jobs(location);
CREATE INDEX idx_jobs_experience_level ON jobs(experience_level);

-- Add comment for documentation
COMMENT ON TABLE jobs IS 'Stores job listings from various sources';
COMMENT ON COLUMN jobs.required_skills IS 'Array of required skills for the job';
COMMENT ON COLUMN jobs.experience_level IS 'Required experience level: Entry, Mid, Senior, Lead, Executive';
COMMENT ON COLUMN jobs.job_type IS 'Job type: Full-time, Part-time, Contract, Internship';
COMMENT ON COLUMN jobs.source IS 'Source of the job listing (e.g., LinkedIn, Indeed, Company Website)';
COMMENT ON COLUMN jobs.job_url IS 'URL to the original job posting';
