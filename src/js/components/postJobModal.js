// Employer Job Creation & Editing Wizard with Live Card Preview (Firestore-Backed)
import { appState } from '../state.js';
import { showToast } from './toast.js';

export function openPostJobModal(existingJob = null) {
  if (!appState.isAuthenticated() || appState.getRole() !== 'employer') {
    showToast('Please log in with an Employer account to post or edit gigs.', 'info');
    if (window.openAuthModal) window.openAuthModal('login', null, 'employer');
    return;
  }

  const existing = document.getElementById('post-job-modal-root');
  if (existing) existing.remove();

  const isEditing = Boolean(existingJob && existingJob.id);
  const empProfile = appState.getEmployerProfile() || {};

  const modalRoot = document.createElement('div');
  modalRoot.id = 'post-job-modal-root';
  modalRoot.className = 'modal-backdrop';

  const formData = {
    title: existingJob?.title || 'Visual Identity & Canva Designer',
    company: existingJob?.company || empProfile.companyName || 'NextGen Studios',
    category: existingJob?.category || 'Design',
    remoteType: existingJob?.remoteType || 'Remote',
    workType: existingJob?.workType || 'Part-time',
    location: existingJob?.location || empProfile.location || 'Remote, India',
    payMin: existingJob?.payMin || 8000,
    payMax: existingJob?.payMax || 12000,
    payPeriod: existingJob?.payPeriod || 'month',
    timeCommitment: existingJob?.timeCommitment || '10 hrs / week',
    experience: existingJob?.experience || 'No Experience Needed',
    skills: existingJob?.skillsRequired || ['Canva', 'Instagram', 'Social Media'],
    description: existingJob?.description || 'Looking for a motivated student designer to create aesthetic Instagram posts, story covers, and promotional reels flyers.'
  };

  function updateLivePreview() {
    const previewContainer = modalRoot.querySelector('#live-preview-box');
    if (!previewContainer) return;

    previewContainer.innerHTML = `
      <div class="job-card" style="margin: 0; box-shadow: var(--shadow-sm); border: 1.5px solid var(--brand-primary);">
        <div class="job-card-header">
          <div class="job-company-block">
            <div class="company-logo-badge" style="background: #F0EBFA; color: #6F5AA8;">
              ${(formData.company || 'GN').substring(0, 2).toUpperCase()}
            </div>
            <div class="company-meta">
              <h4>${formData.title || 'Job Title Preview'}</h4>
              <div class="company-name">
                <span>${formData.company || 'Company'}</span>
                <span class="badge badge-verified">✓ Verified</span>
              </div>
            </div>
          </div>
          <span class="badge badge-lavender">Preview</span>
        </div>

        <div class="job-details-row">
          <span class="badge badge-lavender">${formData.remoteType}</span>
          <span class="badge badge-nude">${formData.workType}</span>
          <span class="badge badge-lavender" style="font-weight: 500;">⏱ ${formData.timeCommitment}</span>
        </div>

        <div class="job-pay-highlight">
          ₹${(parseInt(formData.payMin, 10) || 0).toLocaleString('en-IN')} – ₹${(parseInt(formData.payMax, 10) || 0).toLocaleString('en-IN')}
          <span>/ ${formData.payPeriod}</span>
        </div>

        <div class="job-skills-list">
          ${formData.skills.map(s => `<span class="skill-tag match">${s}</span>`).join('')}
        </div>

        <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4; margin-bottom: 12px;">
          ${(formData.description || '').substring(0, 110)}...
        </p>

        <div class="job-card-footer">
          <span style="font-size: 0.8rem; color: var(--text-secondary);">⏳ Open for student applications</span>
          <button class="btn btn-primary btn-sm" disabled style="opacity: 0.85;">Easy Apply →</button>
        </div>
      </div>
    `;
  }

  const categories = ['Design', 'Development', 'Content Writing', 'Marketing', 'Tutoring', 'Video Editing', 'Social Media', 'Events'];
  const workTypes = [
    { value: 'Part-time', label: 'Part-time' },
    { value: 'Freelance', label: 'Freelance Gig' },
    { value: 'Short-term', label: 'Short-term Project' }
  ];
  const remoteTypes = [
    { value: 'Remote', label: 'Remote (Work from Anywhere)' },
    { value: 'Hybrid', label: 'Hybrid' },
    { value: 'On-site', label: 'On-site' }
  ];
  const payPeriods = [
    { value: 'month', label: 'per month' },
    { value: 'hour', label: 'per hour' },
    { value: 'project', label: 'per project' },
    { value: 'day', label: 'per day' }
  ];

  modalRoot.innerHTML = `
    <div class="modal-container" style="max-width: 960px;">
      <div class="modal-header">
        <div>
          <span class="badge badge-lavender" style="margin-bottom: 4px;">For Employers &amp; Founders</span>
          <h3 class="modal-title">${isEditing ? 'Edit Job Listing' : 'Post a Student Opportunity'}</h3>
        </div>
        <button class="modal-close-btn" id="close-post-job-btn" aria-label="Close modal">✕</button>
      </div>

      <div class="modal-body post-job-modal-grid" style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 32px;">
        <div>
          <div class="form-group">
            <label class="form-label">Job / Gig Title</label>
            <input type="text" id="job-title-input" class="form-input" value="${formData.title}" placeholder="e.g. Social Media Designer, Math Tutor..." />
          </div>

          <div class="form-grid-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            <div class="form-group">
              <label class="form-label">Company / Startup Name</label>
              <input type="text" id="job-company-input" class="form-input" value="${formData.company}" />
            </div>
            <div class="form-group">
              <label class="form-label">Category</label>
              <select id="job-category-select" class="form-select">
                ${categories.map(c => `<option value="${c}" ${formData.category === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-grid-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
            <div class="form-group">
              <label class="form-label">Work Type</label>
              <select id="job-worktype-select" class="form-select">
                ${workTypes.map(w => `<option value="${w.value}" ${formData.workType === w.value ? 'selected' : ''}>${w.label}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Work Location</label>
              <select id="job-remotetype-select" class="form-select">
                ${remoteTypes.map(r => `<option value="${r.value}" ${formData.remoteType === r.value ? 'selected' : ''}>${r.label}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-grid-3" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px;">
            <div class="form-group">
              <label class="form-label">Min Pay (₹)</label>
              <input type="number" id="job-paymin-input" class="form-input" value="${formData.payMin}" />
            </div>
            <div class="form-group">
              <label class="form-label">Max Pay (₹)</label>
              <input type="number" id="job-paymax-input" class="form-input" value="${formData.payMax}" />
            </div>
            <div class="form-group">
              <label class="form-label">Pay Period</label>
              <select id="job-payperiod-select" class="form-select">
                ${payPeriods.map(p => `<option value="${p.value}" ${formData.payPeriod === p.value ? 'selected' : ''}>${p.label}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Time Commitment</label>
            <input type="text" id="job-hours-input" class="form-input" value="${formData.timeCommitment}" placeholder="e.g. 10–12 hrs / week, Flexible" />
          </div>

          <div class="form-group">
            <label class="form-label">Required Skills (Comma separated)</label>
            <input type="text" id="job-skills-input" class="form-input" value="${formData.skills.join(', ')}" placeholder="e.g. Canva, Instagram, Copywriting" />
          </div>

          <div class="form-group">
            <label class="form-label">Short Description</label>
            <textarea id="job-desc-input" class="form-textarea" rows="3">${formData.description}</textarea>
          </div>
        </div>

        <div>
          <h4 style="margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>👁</span> Live Card Preview
          </h4>
          <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 16px;">
            This is exactly how students will discover and interact with your listing.
          </p>
          <div id="live-preview-box"></div>

          <div style="background: var(--brand-soft); border-radius: var(--radius-md); padding: 16px; margin-top: 20px; font-size: 0.85rem; color: var(--brand-deep);">
            <strong>✨ GigNest Student Guarantee:</strong> Listings with clear INR pay rates and flexible study hours receive 4x more qualified student applicants within 24 hours.
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn btn-ghost" id="cancel-post-btn">Cancel</button>
        <button class="btn btn-primary btn-lg" id="publish-job-btn">
          ${isEditing ? 'Save Listing Changes ✓' : 'Publish Opportunity 🚀'}
        </button>
      </div>
    </div>
  `;

  function syncForm() {
    formData.title = modalRoot.querySelector('#job-title-input').value;
    formData.company = modalRoot.querySelector('#job-company-input').value;
    formData.category = modalRoot.querySelector('#job-category-select').value;
    formData.workType = modalRoot.querySelector('#job-worktype-select').value;
    formData.remoteType = modalRoot.querySelector('#job-remotetype-select').value;
    formData.payMin = parseInt(modalRoot.querySelector('#job-paymin-input').value, 10) || 0;
    formData.payMax = parseInt(modalRoot.querySelector('#job-paymax-input').value, 10) || 0;
    formData.payPeriod = modalRoot.querySelector('#job-payperiod-select').value;
    formData.timeCommitment = modalRoot.querySelector('#job-hours-input').value;
    formData.description = modalRoot.querySelector('#job-desc-input').value;

    const skillsRaw = modalRoot.querySelector('#job-skills-input').value;
    formData.skills = skillsRaw.split(',').map(s => s.trim()).filter(Boolean);

    updateLivePreview();
  }

  modalRoot.querySelectorAll('input, select, textarea').forEach(input => input.addEventListener('input', syncForm));
  modalRoot.querySelector('#close-post-job-btn').onclick = () => modalRoot.remove();
  modalRoot.querySelector('#cancel-post-btn').onclick = () => modalRoot.remove();

  modalRoot.querySelector('#publish-job-btn').onclick = async () => {
    syncForm();
    if (!formData.title.trim()) {
      showToast('Please enter a job title', 'warning');
      return;
    }

    const publishBtn = modalRoot.querySelector('#publish-job-btn');
    publishBtn.disabled = true;
    publishBtn.textContent = isEditing ? 'Saving...' : 'Publishing...';

    try {
      if (isEditing) {
        await appState.editJob(existingJob.id, {
          title: formData.title.trim(),
          company: formData.company.trim(),
          companyLogoText: (formData.company.trim() || 'GN').substring(0, 2).toUpperCase(),
          category: formData.category,
          workType: formData.workType,
          remoteType: formData.remoteType,
          payMin: formData.payMin,
          payMax: formData.payMax,
          payPeriod: formData.payPeriod,
          timeCommitment: formData.timeCommitment,
          skillsRequired: formData.skills,
          description: formData.description
        });
        showToast(`Updated "${formData.title}"!`, 'success');
        modalRoot.remove();
      } else {
        const created = await appState.postJob(formData);
        showToast(`Published "${created.title}" to Cloud Firestore!`, 'success');
        modalRoot.remove();
        window.location.hash = '#employer';
      }
    } catch (err) {
      publishBtn.disabled = false;
      publishBtn.textContent = isEditing ? 'Save Listing Changes ✓' : 'Publish Opportunity 🚀';
      showToast(err?.message || 'Failed to save job listing', 'warning');
    }
  };

  updateLivePreview();
  document.body.appendChild(modalRoot);
}

window.openPostJobModal = openPostJobModal;
