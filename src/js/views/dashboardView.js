// Student Dashboard View
import { appState } from '../state.js';
import { renderJobCard } from '../components/jobCard.js';

export function renderDashboardView() {
  const container = document.createElement('div');
  container.className = 'student-dashboard-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  const state = appState.getState();
  const user = state.user;
  const applications = state.applications;
  const courses = state.courses;
  const earnings = state.earnings;
  const activeWork = state.activeWork;

  // Applications stats
  const appCounts = {
    applied: applications.filter(a => a.status === 'Applied').length,
    underReview: applications.filter(a => a.status === 'Under Review').length,
    shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
    accepted: applications.filter(a => a.status === 'Accepted').length,
    rejected: applications.filter(a => a.status === 'Rejected').length
  };

  // Recommended opportunities (Matches user skills)
  const recommendedJobs = state.jobs.slice(0, 3);

  // Active courses with progress
  const activeCourses = courses.filter(c => (c.defaultProgress || 0) > 0);

  container.innerHTML = `
    <!-- Top Greeting Banner -->
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
      <div>
        <h1 style="font-size: 2.1rem; margin-bottom: 4px;">Good morning, ${user.name.split(' ')[0]} 👋</h1>
        <p style="color: var(--text-secondary); font-size: 1rem;">Here is what’s happening with your student applications, learning, and earnings today.</p>
      </div>
      <div style="display: flex; gap: 10px;">
        <a href="#jobs" class="btn btn-secondary btn-sm">Find Jobs</a>
        <a href="#applications" class="btn btn-primary btn-sm">Track Applications (${applications.length})</a>
      </div>
    </div>

    <!-- Quick Metrics Row -->
    <div class="stats-banner" style="margin: 0 0 32px 0; max-width: 100%;">
      <div class="stat-item">
        <div class="stat-number">₹${earnings.total.toLocaleString('en-IN')}</div>
        <div class="stat-label">Total Earned</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">₹${earnings.available.toLocaleString('en-IN')}</div>
        <div class="stat-label">Available for Payout</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">${applications.length}</div>
        <div class="stat-label">Active Applications</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">${user.verifiedSkills.length}</div>
        <div class="stat-label">Verified Skill Badges</div>
      </div>
    </div>

    <!-- Dashboard Content Grid -->
    <div class="dashboard-grid" style="display: grid; grid-template-columns: 2fr 1.1fr; gap: 32px;">
      <!-- Left Main Column -->
      <div>
        <!-- Section: Recommended for You -->
        <div style="margin-bottom: 36px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <div>
              <h3 style="font-size: 1.35rem;">Recommended for you</h3>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">Opportunities matched to your Canva skills and weekend availability.</p>
            </div>
            <a href="#jobs" style="font-size: 0.88rem; color: var(--brand-deep); font-weight: 700;">Explore all →</a>
          </div>

          <div id="dash-recommended-jobs-list" style="display: flex; flex-direction: column; gap: 18px;">
            <!-- Rendered below -->
          </div>
        </div>

        <!-- Section: Application Pipeline Status -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-xs); margin-bottom: 36px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px;">
            <h3 style="font-size: 1.25rem;">Application Pipeline</h3>
            <a href="#applications" style="font-size: 0.85rem; color: var(--brand-deep); font-weight: 600;">View details →</a>
          </div>

          <div class="pipeline-grid" style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; text-align: center;">
            <div style="background: var(--surface-subtle); padding: 12px 8px; border-radius: var(--radius-md);">
              <div style="font-size: 1.3rem; font-weight: 800; color: var(--text-primary);">${appCounts.applied}</div>
              <div style="font-size: 0.78rem; color: var(--text-secondary); margin-top: 2px;">Applied</div>
            </div>
            <div style="background: var(--brand-soft); padding: 12px 8px; border-radius: var(--radius-md);">
              <div style="font-size: 1.3rem; font-weight: 800; color: var(--brand-deep);">${appCounts.underReview}</div>
              <div style="font-size: 0.78rem; color: var(--brand-deep); margin-top: 2px; font-weight: 600;">In Review</div>
            </div>
            <div style="background: #EDE7F6; padding: 12px 8px; border-radius: var(--radius-md);">
              <div style="font-size: 1.3rem; font-weight: 800; color: #5E35B1;">${appCounts.shortlisted}</div>
              <div style="font-size: 0.78rem; color: #5E35B1; margin-top: 2px; font-weight: 600;">Shortlisted</div>
            </div>
            <div style="background: #E8F5E9; padding: 12px 8px; border-radius: var(--radius-md);">
              <div style="font-size: 1.3rem; font-weight: 800; color: #2E7D32;">${appCounts.accepted}</div>
              <div style="font-size: 0.78rem; color: #2E7D32; margin-top: 2px; font-weight: 600;">Accepted</div>
            </div>
            <div style="background: #FFEBEE; padding: 12px 8px; border-radius: var(--radius-md);">
              <div style="font-size: 1.3rem; font-weight: 800; color: #C62828;">${appCounts.rejected}</div>
              <div style="font-size: 0.78rem; color: #C62828; margin-top: 2px;">Archived</div>
            </div>
          </div>
        </div>

        <!-- Section: Active Work & Upcoming Tasks -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-xs);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <h3 style="font-size: 1.25rem;">Active Work & Deadlines</h3>
            <a href="#my-work" style="font-size: 0.85rem; color: var(--brand-deep); font-weight: 600;">Manage deliverables →</a>
          </div>

          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${activeWork.map(w => `
              <div style="border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 16px; background: #FFFCFA;">
                <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                  <h4 style="font-size: 1rem;">${w.title}</h4>
                  <span class="badge badge-warning">Due ${w.deadline}</span>
                </div>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 10px;">
                  Client: <strong>${w.client}</strong> (${w.clientContact}) · Compensation: <strong style="color: #1E6B37;">${w.pay}</strong>
                </p>
                <div style="display: flex; flex-direction: column; gap: 6px;">
                  ${w.milestones.map(m => `
                    <label style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: ${m.done ? 'var(--text-light)' : 'var(--text-primary)'}; cursor: pointer;">
                      <input type="checkbox" ${m.done ? 'checked' : ''} disabled style="accent-color: var(--brand-deep);" />
                      <span style="${m.done ? 'text-decoration: line-through;' : ''}">${m.title}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Right Sidebar Column -->
      <aside>
        <!-- Learning Progress -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-xs); margin-bottom: 28px;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
            <h3 style="font-size: 1.15rem;">Learning Progress</h3>
            <a href="#learn" style="font-size: 0.82rem; color: var(--brand-deep); font-weight: 600;">View all</a>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${activeCourses.length === 0 ? `
              <p style="font-size: 0.85rem; color: var(--text-secondary);">
                No courses started yet. Start a free course in Learn &amp; Skills to earn verified badges!
              </p>
            ` : activeCourses.map(c => `
              <div style="padding-bottom: 12px; border-bottom: 1px solid var(--border-subtle);">
                <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px;">
                  <span>${c.title}</span>
                  <span style="color: var(--brand-deep);">${c.defaultProgress}%</span>
                </div>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill" style="width: ${c.defaultProgress}%;"></div>
                </div>
              </div>
            `).join('')}
          </div>

          <a href="#learn" class="btn btn-outline btn-sm" style="width: 100%; margin-top: 16px;">
            Continue Learning →
          </a>
        </div>

        <!-- Financial Summary Snapshot -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-xs); margin-bottom: 28px;">
          <h3 style="font-size: 1.15rem; margin-bottom: 16px;">Earnings Snapshot</h3>
          
          <div style="background: var(--surface-subtle); padding: 16px; border-radius: var(--radius-md); margin-bottom: 14px;">
            <span style="font-size: 0.82rem; color: var(--text-secondary);">Available Payout</span>
            <div style="font-size: 1.6rem; font-weight: 800; color: #1E6B37; margin: 4px 0;">₹${earnings.available.toLocaleString('en-IN')}</div>
            <span style="font-size: 0.78rem; color: var(--text-light);">+ ₹${earnings.pendingEscrow.toLocaleString('en-IN')} pending in escrow</span>
          </div>

          <a href="#earnings" class="btn btn-primary btn-sm" style="width: 100%;">
            View Financial Dashboard →
          </a>
        </div>

        <!-- Recommended Skills to Learn -->
        <div style="background: linear-gradient(135deg, var(--brand-soft) 0%, var(--accent-nude-soft) 100%); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-xs);">
          <span class="badge badge-lavender" style="margin-bottom: 8px;">Unlock Higher Pay</span>
          <h3 style="font-size: 1.15rem; margin-bottom: 8px;">Recommended Skills</h3>
          <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 16px;">
            Students who learn <strong>CapCut Video Editing</strong> or <strong>Notion Setup</strong> unlock 24+ additional gigs averaging ₹12,000/mo.
          </p>
          <a href="#learn" class="btn btn-secondary btn-sm" style="width: 100%;">
            Explore Skill Roadmap →
          </a>
        </div>
      </aside>
    </div>
  `;

  // Render recommended jobs
  const jobsList = container.querySelector('#dash-recommended-jobs-list');
  recommendedJobs.forEach(job => {
    jobsList.appendChild(renderJobCard(job));
  });

  return container;
}
