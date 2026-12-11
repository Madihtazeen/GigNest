// Reusable Job Opportunity Card Component
import { appState } from '../state.js';
import { showToast } from './toast.js';

export function renderJobCard(job, options = {}) {
  const isSaved = appState.isJobSaved(job.id);
  const userSkills = (appState.getState().user.verifiedSkills || []).map(s => s.replace(' ✓', '').toLowerCase());
  
  // Check skills match
  const skillsHtml = job.skillsRequired.map(skill => {
    const isMatch = userSkills.some(us => skill.toLowerCase().includes(us) || us.includes(skill.toLowerCase()));
    return `<span class="skill-tag ${isMatch ? 'match' : ''}">${isMatch ? '✓ ' : ''}${skill}</span>`;
  }).join('');

  const payPeriodLabel = {
    month: '/ mo',
    hour: '/ hr',
    project: '/ project',
    day: '/ day'
  }[job.payPeriod] || '';

  const card = document.createElement('div');
  card.className = 'job-card';
  card.dataset.jobId = job.id;

  card.innerHTML = `
    <div>
      <div class="job-card-header">
        <div class="job-company-block">
          <div class="company-logo-badge" style="background: ${job.companyLogoBg || '#F0EBFA'}; color: ${job.companyLogoColor || '#6F5AA8'};">
            ${job.companyLogoText || job.company.substring(0, 2).toUpperCase()}
          </div>
          <div class="company-meta">
            <h4 class="job-title-clickable" style="cursor: pointer;">${job.title}</h4>
            <div class="company-name">
              <span>${job.company}</span>
              ${job.verified ? '<span class="badge badge-verified">✓ Verified</span>' : ''}
            </div>
          </div>
        </div>
        <button class="btn-icon save-job-btn ${isSaved ? 'active' : ''}" title="${isSaved ? 'Remove from saved' : 'Save job'}" aria-label="Save job">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? '#e53935' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>

      <div class="job-details-row">
        <span class="badge badge-lavender">${job.remoteType}</span>
        <span class="badge badge-nude">${job.workType}</span>
        <span class="badge badge-lavender" style="font-weight: 500;">⏱ ${job.timeCommitment}</span>
        <span class="badge badge-nude" style="font-weight: 500;">📍 ${job.location}</span>
      </div>

      <div class="job-pay-highlight">
        ₹${job.payMin.toLocaleString('en-IN')} – ₹${job.payMax.toLocaleString('en-IN')}
        <span>${payPeriodLabel}</span>
      </div>

      <div class="job-skills-list">
        ${skillsHtml}
      </div>
    </div>

    <div>
      <div class="job-card-footer">
        <div class="job-deadline">
          <span>⏳ Apply in ${job.deadlineDays} days</span>
        </div>
        <div style="display: flex; gap: 8px;">
          <button class="btn btn-secondary btn-sm view-details-btn">
            Details
          </button>
          <button class="btn btn-primary btn-sm easy-apply-btn">
            Easy Apply <span class="arrow-icon">→</span>
          </button>
        </div>
      </div>
    </div>
  `;

  // Bind Events
  const saveBtn = card.querySelector('.save-job-btn');
  saveBtn.addEventListener('click', async e => {
    e.stopPropagation();
    if (!appState.isAuthenticated()) {
      showToast('Please log in to save jobs', 'info');
      if (window.openAuthModal) window.openAuthModal('login');
      return;
    }
    try {
      const savedNow = await appState.toggleSaveJob(job.id);
      saveBtn.classList.toggle('active', savedNow);
      const icon = saveBtn.querySelector('svg');
      icon.setAttribute('fill', savedNow ? '#e53935' : 'none');
      showToast(savedNow ? `Saved "${job.title}" to favorites` : `Removed "${job.title}" from saved`, 'info');
    } catch (err) {
      showToast(err?.message || 'Could not update saved job', 'warning');
    }
  });

  const detailsBtn = card.querySelector('.view-details-btn');
  const titleClickable = card.querySelector('.job-title-clickable');
  const openDetails = () => {
    window.location.hash = `#job/${job.id}`;
  };

  detailsBtn.addEventListener('click', openDetails);
  titleClickable.addEventListener('click', openDetails);

  const applyBtn = card.querySelector('.easy-apply-btn');
  applyBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (window.openApplicationModal) {
      window.openApplicationModal(job);
    } else {
      window.location.hash = `#job/${job.id}`;
    }
  });

  return card;
}
