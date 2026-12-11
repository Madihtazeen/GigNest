// Employer Dashboard, Company Profile, Job CRUD & Applicant Review Hub
import { appState } from '../state.js';
import { openPostJobModal } from '../components/postJobModal.js';
import { showToast } from '../components/toast.js';

export function renderEmployerView() {
  const container = document.createElement('div');
  container.className = 'employer-dashboard-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  function renderDashboard() {
    const uid = appState.getUid();
    const empProfile = appState.getEmployerProfile() || {};
    const allJobs = appState.getJobs();
    const myJobs = allJobs.filter(j => j.employerId === uid);
    const applications = appState.getApplications();

    const totalApplicants = applications.length;
    const shortlistedCount = applications.filter(a => a.status === 'Shortlisted').length;
    const hiredCount = applications.filter(a => a.status === 'Accepted').length;

    container.innerHTML = `
      <!-- Header with Post a Job & Company Profile CTA -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 24px;">
        <div>
          <span class="badge badge-lavender" style="margin-bottom: 8px;">Employer &amp; Startup Portal</span>
          <h1 style="font-size: clamp(1.6rem, 3vw, 2.1rem); margin-bottom: 4px;">
            ${empProfile.companyName || 'Employer Dashboard'}
          </h1>
          <p style="color: var(--text-secondary); font-size: 0.98rem;">
            ${empProfile.description || 'Manage your student gigs, company profile, and incoming student applications.'}
          </p>
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button class="btn btn-secondary" id="edit-company-profile-btn">
            🏢 Company Profile
          </button>
          <button class="btn btn-primary" id="employer-post-job-btn">
            + Post a Student Gig 🚀
          </button>
        </div>
      </div>

      <!-- Overview Stats Banner -->
      <div class="stats-banner" style="margin: 0 0 36px 0; max-width: 100%;">
        <div class="stat-item">
          <div class="stat-number">${myJobs.length}</div>
          <div class="stat-label">Your Active Listings</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">${totalApplicants}</div>
          <div class="stat-label">Total Applicants</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">${shortlistedCount}</div>
          <div class="stat-label">Shortlisted Students</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">${hiredCount}</div>
          <div class="stat-label">Hired &amp; Working</div>
        </div>
      </div>

      <!-- Main Layout: Candidates Review + Employer's Active Jobs -->
      <div class="employer-layout" style="display: grid; grid-template-columns: 2fr 1.2fr; gap: 32px;">
        <!-- Left Column: Student Candidate Review Panel -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
            <div>
              <h2 style="font-size: 1.45rem;">Candidate Review Hub</h2>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">Review student applicants, verified skill badges, resumes, and portfolios.</p>
            </div>
            <span class="badge badge-lavender">${applications.length} Applications</span>
          </div>

          <div id="applicant-cards-container" style="display: flex; flex-direction: column; gap: 20px;">
            ${applications.length === 0 ? `
              <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 44px 20px;">
                <div class="empty-state-icon">👥</div>
                <h3>No applications yet</h3>
                <p>Post a student gig on the right to start receiving proposals and verified portfolios.</p>
              </div>
            ` : applications.map(app => {
              const stuInitials = (app.studentName || 'ST')
                .split(' ')
                .filter(Boolean)
                .map(p => p[0])
                .join('')
                .slice(0, 2)
                .toUpperCase();
              const stuSkills = app.studentSkills || [];
              return `
                <div class="job-card" style="margin: 0; border: 1.5px solid var(--border-subtle);">
                  <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
                    <div style="display: flex; align-items: center; gap: 14px;">
                      <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--brand-primary); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1rem; flex-shrink: 0;">
                        ${stuInitials}
                      </div>
                      <div>
                        <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 8px;">
                          <h3 style="font-size: 1.12rem;">${app.studentName || 'Student Applicant'}</h3>
                          <span class="badge badge-verified">✓ Verified Student</span>
                        </div>
                        <p style="font-size: 0.85rem; color: var(--text-secondary);">
                          ${app.studentUniversity || 'University Student'} · Applied for: <strong>${app.jobTitle}</strong>
                        </p>
                      </div>
                    </div>

                    <span class="badge ${app.status === 'Shortlisted' ? 'badge-lavender' : app.status === 'Accepted' ? 'badge-success' : app.status === 'Rejected' ? 'badge-danger' : 'badge-nude'}">
                      Status: ${app.status}
                    </span>
                  </div>

                  <!-- Verified Skills -->
                  ${stuSkills.length > 0 ? `
                    <div style="margin-bottom: 12px;">
                      <span style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary);">Verified Badges:</span>
                      <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px;">
                        ${stuSkills.map(sk => `<span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">${sk}</span>`).join('')}
                      </div>
                    </div>
                  ` : ''}

                  <!-- Pitch Message -->
                  <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 14px; margin-bottom: 14px; font-size: 0.9rem; color: var(--text-primary); line-height: 1.5;">
                    <strong>Applicant Pitch:</strong> "${app.proposal || 'No proposal text provided.'}"
                  </div>

                  <!-- Links (Portfolio / Resume) -->
                  <div style="display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 14px; font-size: 0.84rem;">
                    ${app.links ? `
                      <a href="${app.links}" target="_blank" rel="noopener noreferrer" style="color: var(--brand-deep); font-weight: 700;">
                        🔗 Submitted Work Link ↗
                      </a>
                    ` : ''}
                    ${app.resumeUrl ? `
                      <a href="${app.resumeUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--success); font-weight: 700;">
                        📄 View Uploaded Resume ↗
                      </a>
                    ` : ''}
                  </div>

                  <!-- Actions -->
                  <div class="job-card-footer" style="padding-top: 14px; gap: 10px;">
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                      <button type="button" class="btn btn-ghost btn-sm view-applicant-profile-btn" data-student-id="${app.studentId}" data-student-name="${app.studentName || 'Student'}">
                        👤 View Profile
                      </button>
                      <button type="button" class="btn btn-ghost btn-sm message-applicant-btn" data-student-id="${app.studentId}" data-student-name="${app.studentName || 'Student'}" data-job-title="${app.jobTitle}">
                        💬 Message
                      </button>
                    </div>

                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                      <button class="btn btn-secondary btn-sm candidate-action-btn" data-app-id="${app.id}" data-action="Shortlisted">
                        ⭐ Shortlist
                      </button>
                      <button class="btn btn-primary btn-sm candidate-action-btn" data-app-id="${app.id}" data-action="Accepted" style="background: var(--success);">
                        ✓ Hire Student
                      </button>
                      <button class="btn btn-ghost btn-sm candidate-action-btn" data-app-id="${app.id}" data-action="Rejected" style="color: var(--danger);">
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Right Column: Employer's Own Job Postings (Create, Edit, Delete) -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
            <h2 style="font-size: 1.35rem;">Your Job Listings</h2>
            <button class="btn btn-ghost btn-sm" id="quick-post-link" style="color: var(--brand-deep);">+ New</button>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${myJobs.length === 0 ? `
              <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 22px; text-align: center;">
                <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 14px;">
                  You haven't published any listings to Firestore yet.
                </p>
                <div style="display: flex; flex-direction: column; gap: 8px;">
                  <button type="button" class="btn btn-primary btn-sm" id="empty-post-job-btn">+ Post Your First Gig</button>
                  <button type="button" class="btn btn-secondary btn-sm" id="seed-sample-jobs-btn">✨ Seed 4 Starter Listings</button>
                </div>
              </div>
            ` : myJobs.map(job => `
              <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 18px; box-shadow: var(--shadow-xs);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 6px;">
                  <h4 style="font-size: 1rem;">${job.title}</h4>
                  <span class="badge badge-success">Active</span>
                </div>
                <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 12px;">
                  ₹${(job.payMin || 0).toLocaleString('en-IN')}–₹${(job.payMax || 0).toLocaleString('en-IN')} / ${job.payPeriod || 'month'} · ${job.remoteType || 'Remote'}
                </p>
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 0.8rem; border-top: 1px solid var(--border-subtle); padding-top: 10px;">
                  <a href="#job/${job.id}" style="color: var(--brand-deep); font-weight: 600;">View Public Page →</a>
                  <div style="display: flex; gap: 6px;">
                    <button type="button" class="btn btn-secondary btn-sm edit-job-btn" data-job-id="${job.id}" style="padding: 4px 10px; font-size: 0.76rem;">
                      ✏️ Edit
                    </button>
                    <button type="button" class="btn btn-ghost btn-sm delete-job-btn" data-job-id="${job.id}" data-job-title="${job.title}" style="padding: 4px 10px; font-size: 0.76rem; color: var(--danger);">
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind Post / Seed / Company Profile
    const postBtn = container.querySelector('#employer-post-job-btn');
    const quickPost = container.querySelector('#quick-post-link');
    const emptyPost = container.querySelector('#empty-post-job-btn');
    if (postBtn) postBtn.onclick = () => openPostJobModal();
    if (quickPost) quickPost.onclick = () => openPostJobModal();
    if (emptyPost) emptyPost.onclick = () => openPostJobModal();

    const seedBtn = container.querySelector('#seed-sample-jobs-btn');
    if (seedBtn) {
      seedBtn.onclick = async () => {
        seedBtn.disabled = true;
        seedBtn.textContent = 'Seeding...';
        try {
          await appState.seedSampleJobsForEmployer();
          showToast('Added 4 starter student gigs to Firestore!', 'success');
          renderDashboard();
        } catch (err) {
          seedBtn.disabled = false;
          seedBtn.textContent = '✨ Seed 4 Starter Listings';
          showToast(err?.message || 'Could not seed jobs', 'warning');
        }
      };
    }

    const companyBtn = container.querySelector('#edit-company-profile-btn');
    if (companyBtn) {
      companyBtn.onclick = () => openCompanyProfileModal(empProfile);
    }

    // Edit & Delete own job listings
    container.querySelectorAll('.edit-job-btn').forEach(btn => {
      btn.onclick = () => {
        const job = appState.getJobById(btn.dataset.jobId);
        if (job) openPostJobModal(job);
      };
    });

    container.querySelectorAll('.delete-job-btn').forEach(btn => {
      btn.onclick = async () => {
        const jobId = btn.dataset.jobId;
        const jobTitle = btn.dataset.jobTitle;
        btn.disabled = true;
        btn.textContent = '...';
        try {
          await appState.removeJob(jobId);
          showToast(`Deleted "${jobTitle}"`, 'info');
          renderDashboard();
        } catch (err) {
          btn.disabled = false;
          btn.textContent = '🗑️ Delete';
          showToast(err?.message || 'Could not delete job', 'warning');
        }
      };
    });

    // Candidate actions (Shortlist, Hire, Reject)
    container.querySelectorAll('.candidate-action-btn').forEach(btn => {
      btn.onclick = async () => {
        const appId = btn.dataset.appId;
        const action = btn.dataset.action;
        btn.disabled = true;
        try {
          await appState.updateApplicationStatus(appId, action);
          showToast(`Candidate status updated to: ${action}!`, 'success');
          renderDashboard();
        } catch (err) {
          btn.disabled = false;
          showToast(err?.message || 'Failed to update status', 'warning');
        }
      };
    });

    // View Applicant Profile Modal
    container.querySelectorAll('.view-applicant-profile-btn').forEach(btn => {
      btn.onclick = async () => {
        const studentId = btn.dataset.studentId;
        const fallbackName = btn.dataset.studentName;
        try {
          const profile = await appState.fetchApplicantProfile(studentId);
          openApplicantProfileModal(profile || { name: fallbackName });
        } catch (err) {
          showToast(err?.message || 'Could not load student profile', 'warning');
        }
      };
    });

    // Message Student
    container.querySelectorAll('.message-applicant-btn').forEach(btn => {
      btn.onclick = async () => {
        try {
          await appState.startConversation({
            studentId: btn.dataset.studentId,
            employerId: uid,
            studentName: btn.dataset.studentName,
            employerName: empProfile.companyName || empProfile.contactName || 'Employer',
            jobContext: btn.dataset.jobTitle
          });
          window.location.hash = '#messages';
        } catch (err) {
          showToast(err?.message || 'Could not open conversation', 'warning');
        }
      };
    });
  }

  function openCompanyProfileModal(empProfile) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 520px;">
        <div class="modal-header">
          <h3 class="modal-title">Edit Company Profile</h3>
          <button class="modal-close-btn" id="emp-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Company / Startup Name</label>
            <input type="text" id="emp-company" class="form-input" value="${empProfile.companyName || ''}" />
          </div>
          <div class="form-grid-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">Contact Person</label>
              <input type="text" id="emp-contact" class="form-input" value="${empProfile.contactName || ''}" />
            </div>
            <div class="form-group">
              <label class="form-label">Role / Title</label>
              <input type="text" id="emp-title" class="form-input" value="${empProfile.title || ''}" />
            </div>
          </div>
          <div class="form-grid-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">Location</label>
              <input type="text" id="emp-location" class="form-input" value="${empProfile.location || ''}" />
            </div>
            <div class="form-group">
              <label class="form-label">Website</label>
              <input type="url" id="emp-website" class="form-input" value="${empProfile.website || ''}" placeholder="https://..." />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">About Your Organization</label>
            <textarea id="emp-desc" class="form-textarea" rows="3">${empProfile.description || ''}</textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" id="save-company-btn">Save Company Profile</button>
        </div>
      </div>
    `;
    modal.querySelector('#emp-close').onclick = () => modal.remove();
    modal.querySelector('#save-company-btn').onclick = async () => {
      const saveBtn = modal.querySelector('#save-company-btn');
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving...';
      try {
        await appState.updateCompanyProfile({
          companyName: modal.querySelector('#emp-company').value.trim(),
          contactName: modal.querySelector('#emp-contact').value.trim(),
          title: modal.querySelector('#emp-title').value.trim(),
          location: modal.querySelector('#emp-location').value.trim(),
          website: modal.querySelector('#emp-website').value.trim(),
          description: modal.querySelector('#emp-desc').value.trim()
        });
        showToast('Company profile saved to Firestore!', 'success');
        modal.remove();
        renderDashboard();
      } catch (err) {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Save Company Profile';
        showToast(err?.message || 'Could not update company profile', 'warning');
      }
    };
    document.body.appendChild(modal);
  }

  function openApplicantProfileModal(profile) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 560px;">
        <div class="modal-header">
          <div>
            <span class="badge badge-lavender" style="margin-bottom: 4px;">Student Profile</span>
            <h3 class="modal-title">${profile.name || 'Student Applicant'}</h3>
          </div>
          <button class="modal-close-btn" id="applicant-prof-close">✕</button>
        </div>
        <div class="modal-body">
          <p style="font-weight: 600; color: var(--brand-deep); margin-bottom: 4px;">${profile.title || 'College Student'}</p>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 14px;">
            🎓 ${profile.university || 'University'} · 📍 ${profile.location || 'India'}
          </p>
          <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.55; margin-bottom: 16px;">
            ${profile.bio || 'No bio added yet.'}
          </p>

          ${profile.resumeUrl ? `
            <div style="margin-bottom: 16px;">
              <a href="${profile.resumeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                📄 Open Resume (${profile.resumeName || 'PDF'}) ↗
              </a>
            </div>
          ` : ''}

          <div style="margin-bottom: 16px;">
            <strong style="font-size: 0.85rem;">Verified Skill Badges:</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px;">
              ${(profile.verifiedSkills || []).length > 0
                ? profile.verifiedSkills.map(s => `<span class="badge badge-verified">${s}</span>`).join('')
                : '<span style="font-size: 0.84rem; color: var(--text-secondary);">None yet</span>'}
            </div>
          </div>

          <div>
            <strong style="font-size: 0.85rem;">Portfolio Projects:</strong>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px;">
              ${(profile.portfolioProjects || []).length > 0
                ? profile.portfolioProjects.map(p => `
                  <div style="padding: 10px 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); background: var(--surface-subtle);">
                    <div style="font-weight: 700; font-size: 0.9rem;">${p.title}</div>
                    <div style="font-size: 0.82rem; color: var(--text-secondary); margin: 4px 0;">${p.description || ''}</div>
                    <div style="display: flex; gap: 12px; font-size: 0.8rem;">
                      ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" style="color: var(--brand-deep); font-weight: 700;">Live Link ↗</a>` : ''}
                      ${p.documentUrl ? `<a href="${p.documentUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--success); font-weight: 700;">Document ↗</a>` : ''}
                    </div>
                  </div>
                `).join('')
                : '<span style="font-size: 0.84rem; color: var(--text-secondary);">No portfolio projects added yet.</span>'}
            </div>
          </div>
        </div>
      </div>
    `;
    modal.querySelector('#applicant-prof-close').onclick = () => modal.remove();
    document.body.appendChild(modal);
  }

  renderDashboard();
  return container;
}
