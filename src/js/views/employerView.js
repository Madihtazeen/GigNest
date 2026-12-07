// Employer Dashboard, Job Management & Applicant Review Hub
import { appState } from '../state.js';
import { openPostJobModal } from '../components/postJobModal.js';
import { showToast } from '../components/toast.js';

export function renderEmployerView() {
  const container = document.createElement('div');
  container.className = 'employer-dashboard-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  function renderDashboard() {
    const jobs = appState.getJobs();
    const applications = appState.getApplications();

    // Stats
    const totalApplicants = applications.length + 8; // mock count + real submitted
    const shortlistedCount = applications.filter(a => a.status === 'Shortlisted').length + 3;
    const hiredCount = applications.filter(a => a.status === 'Accepted').length + 2;

    container.innerHTML = `
      <!-- Header with Post a Job CTA -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
        <div>
          <span class="badge badge-lavender" style="margin-bottom: 8px;">Employer & Startup Portal</span>
          <h1 style="font-size: 2.1rem; margin-bottom: 4px;">Employer Dashboard</h1>
          <p style="color: var(--text-secondary); font-size: 1rem;">Hire talented Indian college students with verified proof-of-work skills.</p>
        </div>
        <button class="btn btn-primary btn-lg" id="employer-post-job-btn">
          + Post a Student Gig 🚀
        </button>
      </div>

      <!-- Overview Stats Banner -->
      <div class="stats-banner" style="margin: 0 0 36px 0; max-width: 100%;">
        <div class="stat-item">
          <div class="stat-number">${jobs.length}</div>
          <div class="stat-label">Active Listings</div>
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
          <div class="stat-label">Hired & Working</div>
        </div>
      </div>

      <!-- Main Layout: Candidates Review + Active Jobs -->
      <div class="employer-layout" style="display: grid; grid-template-columns: 2fr 1.2fr; gap: 32px;">
        <!-- Left Column: Student Candidate Review Panel -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
            <div>
              <h2 style="font-size: 1.45rem;">Candidate Review Hub</h2>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">Review student applicants, verified skill badges, and portfolios.</p>
            </div>
            <span class="badge badge-lavender">${applications.length} Recent Submissions</span>
          </div>

          <div id="applicant-cards-container" style="display: flex; flex-direction: column; gap: 20px;">
            ${applications.map(app => `
              <div class="job-card" style="margin: 0; border: 1.5px solid var(--border-subtle);">
                <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 14px;">
                  <div style="display: flex; align-items: center; gap: 14px;">
                    <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--brand-primary); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.1rem;">
                      PS
                    </div>
                    <div>
                      <div style="display: flex; align-items: center; gap: 8px;">
                        <h3 style="font-size: 1.15rem;">Priya Sharma</h3>
                        <span class="badge badge-verified">✓ Verified Student</span>
                      </div>
                      <p style="font-size: 0.85rem; color: var(--text-secondary);">
                        Delhi University · B.Des 3rd Year · Applied for: <strong>${app.jobTitle}</strong>
                      </p>
                    </div>
                  </div>

                  <span class="badge ${app.status === 'Shortlisted' ? 'badge-lavender' : app.status === 'Accepted' ? 'badge-success' : app.status === 'Rejected' ? 'badge-danger' : 'badge-nude'}">
                    Status: ${app.status}
                  </span>
                </div>

                <!-- Verified Skills -->
                <div style="margin-bottom: 12px;">
                  <span style="font-size: 0.8rem; font-weight: 600; color: var(--text-secondary);">Verified Badges:</span>
                  <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 4px;">
                    <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">Canva ✓</span>
                    <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">Figma ✓</span>
                    <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">Content Writing ✓</span>
                  </div>
                </div>

                <!-- Pitch Message -->
                <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 14px; margin-bottom: 16px; font-size: 0.9rem; color: var(--text-primary); line-height: 1.5;">
                  <strong>Applicant Pitch:</strong> "${app.proposal}"
                </div>

                <!-- Actions: Shortlist, Message, Accept, Reject -->
                <div class="job-card-footer" style="padding-top: 14px;">
                  <a href="#profile" style="font-size: 0.85rem; color: var(--brand-deep); font-weight: 700;">
                    View Student Portfolio ↗
                  </a>

                  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    <button class="btn btn-secondary btn-sm candidate-action-btn" data-app-id="${app.id}" data-action="Shortlisted">
                      ⭐ Shortlist
                    </button>
                    <button class="btn btn-primary btn-sm candidate-action-btn" data-app-id="${app.id}" data-action="Accepted" style="background: var(--success);">
                      ✓ Hire Student
                    </button>
                    <button class="btn btn-ghost btn-sm candidate-action-btn" data-app-id="${app.id}" data-action="Rejected" style="color: var(--danger);">
                      Archive
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Right Column: Active Job Postings -->
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
            <h2 style="font-size: 1.35rem;">Active Job Listings</h2>
            <button class="btn btn-ghost btn-sm" id="quick-post-link" style="color: var(--brand-deep);">+ New</button>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${jobs.slice(0, 5).map(job => `
              <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 18px; box-shadow: var(--shadow-xs);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
                  <h4 style="font-size: 1rem;">${job.title}</h4>
                  <span class="badge badge-success">Active</span>
                </div>
                <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 10px;">
                  ₹${job.payMin.toLocaleString('en-IN')}–₹${job.payMax.toLocaleString('en-IN')} / ${job.payPeriod} · ${job.remoteType}
                </p>
                <div style="display: flex; align-items: center; justify-content: space-between; font-size: 0.8rem; color: var(--text-light); border-top: 1px solid var(--border-subtle); padding-top: 10px;">
                  <span>👥 8 student applicants</span>
                  <a href="#job/${job.id}" style="color: var(--brand-deep); font-weight: 600;">View Public Page →</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    // Bind Post Job Modal
    const postBtn = container.querySelector('#employer-post-job-btn');
    const quickPost = container.querySelector('#quick-post-link');
    if (postBtn) postBtn.onclick = openPostJobModal;
    if (quickPost) quickPost.onclick = openPostJobModal;

    // Candidate actions (Shortlist, Hire, Reject)
    container.querySelectorAll('.candidate-action-btn').forEach(btn => {
      btn.onclick = () => {
        const appId = btn.dataset.appId;
        const action = btn.dataset.action;
        appState.updateApplicationStatus(appId, action);
        showToast(`Candidate status updated to: ${action}!`, 'success');
        renderDashboard();
      };
    });
  }

  renderDashboard();
  return container;
}
