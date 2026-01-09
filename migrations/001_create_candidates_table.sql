-- Create candidates table
CREATE TABLE IF NOT EXISTS candidates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    preferred_industries TEXT[] NOT NULL DEFAULT '{}',
    preferred_roles TEXT[] NOT NULL DEFAULT '{}',
    preferred_skills TEXT[] NOT NULL DEFAULT '{}',
    location VARCHAR(255),
    experience_level VARCHAR(50),
    job_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email for faster lookups
CREATE INDEX idx_candidates_email ON candidates(email);

-- Add comment for documentation
COMMENT ON TABLE candidates IS 'Stores candidate profiles and job preferences';
COMMENT ON COLUMN candidates.preferred_industries IS 'Array of preferred industries (e.g., Tech, Finance, Healthcare)';
COMMENT ON COLUMN candidates.preferred_roles IS 'Array of preferred job roles (e.g., Software Engineer, Data Analyst)';
COMMENT ON COLUMN candidates.preferred_skills IS 'Array of preferred skills (e.g., JavaScript, Python, SQL)';
COMMENT ON COLUMN candidates.experience_level IS 'Experience level: Entry, Mid, Senior, Lead, Executive';
COMMENT ON COLUMN candidates.job_type IS 'Job type preference: Full-time, Part-time, Contract, Internship';
