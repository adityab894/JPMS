// API Base URL
const API_BASE = 'http://localhost:3000/api';

// State
let currentCandidate = null;
let allCandidates = [];
let currentMatches = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadStats();
  loadCandidates();
});

// Load Statistics
async function loadStats() {
  try {
    const response = await fetch(`${API_BASE}/matches/stats`);
    const data = await response.json();

    if (data.success) {
      document.getElementById('totalCandidates').textContent = data.data.total_candidates;
      document.getElementById('totalJobs').textContent = data.data.total_jobs;
      document.getElementById('avgMatches').textContent = data.data.average_matches_per_candidate;
    }
  } catch (error) {
    console.error('Error loading stats:', error);
  }
}

// Load Candidates
async function loadCandidates() {
  const container = document.getElementById('candidateList');
  container.innerHTML = '<div class="loading">Loading candidates...</div>';

  try {
    const response = await fetch(`${API_BASE}/candidates`);
    const data = await response.json();

    if (data.success && data.data.length > 0) {
      allCandidates = data.data;
      renderCandidates(data.data);
    } else {
      container.innerHTML = '<div class="empty-state"><p>No candidates found</p></div>';
    }
  } catch (error) {
    console.error('Error loading candidates:', error);
    container.innerHTML = '<div class="error">Failed to load candidates</div>';
  }
}

// Render Candidates
function renderCandidates(candidates) {
  const container = document.getElementById('candidateList');
  container.innerHTML = candidates.map(candidate => `
        <div class="candidate-card" onclick="selectCandidate(${candidate.id})">
            <div class="candidate-name">${escapeHtml(candidate.name)}</div>
            <div class="candidate-email">${escapeHtml(candidate.email)}</div>
        </div>
    `).join('');
}

// Select Candidate
async function selectCandidate(candidateId) {
  // Update active state
  document.querySelectorAll('.candidate-card').forEach(card => {
    card.classList.remove('active');
  });
  event.currentTarget.classList.add('active');

  // Find candidate
  currentCandidate = allCandidates.find(c => c.id === candidateId);
  if (!currentCandidate) return;

  // Update header
  document.getElementById('contentTitle').textContent = `Matches for ${currentCandidate.name}`;

  // Show candidate details
  displayCandidateDetails(currentCandidate);

  // Load matches
  await loadMatches(candidateId);
}

// Display Candidate Details
function displayCandidateDetails(candidate) {
  const detailsDiv = document.getElementById('candidateDetails');
  detailsDiv.style.display = 'block';

  document.getElementById('prefIndustries').textContent =
    formatArray(candidate.preferred_industries);
  document.getElementById('prefRoles').textContent =
    formatArray(candidate.preferred_roles);
  document.getElementById('prefSkills').textContent =
    formatArray(candidate.preferred_skills);
  document.getElementById('prefLocation').textContent =
    candidate.location || 'Not specified';
  document.getElementById('prefExperience').textContent =
    candidate.experience_level || 'Not specified';
}

// Load Matches
async function loadMatches(candidateId) {
  const container = document.getElementById('jobsContainer');
  container.innerHTML = '<div class="loading">Loading matches...</div>';

  try {
    const limit = document.getElementById('limitSelect').value;
    const url = limit === 'all'
      ? `${API_BASE}/matches/${candidateId}`
      : `${API_BASE}/matches/${candidateId}/top?limit=${limit}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.success) {
      currentMatches = data.data.matches;
      applyFilter();
    } else {
      container.innerHTML = '<div class="error">Failed to load matches</div>';
    }
  } catch (error) {
    console.error('Error loading matches:', error);
    container.innerHTML = '<div class="error">Failed to load matches</div>';
  }
}

// Apply Filter
function applyFilter() {
  const minScore = parseInt(document.getElementById('minScore').value) || 0;
  const filtered = currentMatches.filter(match => match.total_score >= minScore);
  renderMatches(filtered);
}

// Render Matches
function renderMatches(matches) {
  const container = document.getElementById('jobsContainer');

  if (matches.length === 0) {
    container.innerHTML = '<div class="empty-state"><p>No matches found</p></div>';
    return;
  }

  container.innerHTML = matches.map(match => `
        <div class="job-card">
            <div class="job-header">
                <div class="job-title-section">
                    <h3>${escapeHtml(match.job_title)}</h3>
                    <div class="company-name">${escapeHtml(match.company_name)}</div>
                </div>
                <div class="score-badge ${getScoreClass(match.total_score)}">
                    ${match.total_score}
                </div>
            </div>

            <div class="job-details">
                <div class="detail-item">
                    <strong>📍</strong> ${escapeHtml(match.job_details.location || 'Not specified')}
                </div>
                <div class="detail-item">
                    <strong>💼</strong> ${escapeHtml(match.job_details.job_type || 'Not specified')}
                </div>
                <div class="detail-item">
                    <strong>📊</strong> ${escapeHtml(match.job_details.experience_level || 'Not specified')}
                </div>
            </div>

            <div class="score-breakdown">
                <h4>Score Breakdown</h4>
                <div class="score-items">
                    <div class="score-item">
                        <span>Skills</span>
                        <span class="score-item-value">${match.breakdown.skills_score}/40</span>
                    </div>
                    <div class="score-item">
                        <span>Role</span>
                        <span class="score-item-value">${match.breakdown.role_score}/25</span>
                    </div>
                    <div class="score-item">
                        <span>Industry</span>
                        <span class="score-item-value">${match.breakdown.industry_score}/15</span>
                    </div>
                    <div class="score-item">
                        <span>Location</span>
                        <span class="score-item-value">${match.breakdown.location_score}/10</span>
                    </div>
                    <div class="score-item">
                        <span>Experience</span>
                        <span class="score-item-value">${match.breakdown.experience_score}/10</span>
                    </div>
                </div>
            </div>

            ${match.matched_skills.length > 0 ? `
                <div class="matched-skills">
                    <h4>✓ Matched Skills (${match.matched_skills.length})</h4>
                    <div class="skills-list">
                        ${match.matched_skills.map(skill =>
    `<span class="skill-tag">${escapeHtml(skill)}</span>`
  ).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// Helper Functions
function getScoreClass(score) {
  if (score >= 70) return 'high';
  if (score >= 40) return 'medium';
  return 'low';
}

function formatArray(arr) {
  if (!arr || arr.length === 0) return 'Not specified';
  return arr.join(', ');
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
