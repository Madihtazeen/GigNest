// Student Applications Management View
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderApplicationsView() {
  const container = document.createElement('div');
  container.className = 'applications-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  let currentTab = 'All';

  container.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
      <div>
        <span class="badge badge-lavender" style="margin-bottom: 8px;">Opportunity Tracker</span>
        <h1 style="font-size: 2.1rem; margin-bottom: 4px;">My Applications</h1>
        <p style="color: var(--text-secondary); font-size: 1rem;">Track application status, employer feedback, and interview schedules.</p>
      </div>
      <a href="#jobs" class="btn btn-primary btn-sm">
        + Discover New Gigs
      </a>
    </div>

    <!-- Status Tabs -->
    <div style="display: flex; gap: 8px; border-bottom: 1px solid var(--border-subtle); padding-bottom: 12px; margin-bottom: 28px; flex-wrap: wrap;">
      <button class="filter-chip active app-tab-btn" data-tab="All">All (<span id="count-all">0</span>)</button>
      <button class="filter-chip app-tab-btn" data-tab="Under Review">Under Review (<span id="count-review">0</span>)</button>
      <button class="filter-chip app-tab-btn" data-tab="Shortlisted">Shortlisted (<span id="count-shortlisted">0</span>)</button>
      <button class="filter-chip app-tab-btn" data-tab="Accepted">Accepted (<span id="count-accepted">0</span>)</button>
      <button class="filter-chip app-tab-btn" data-tab="Rejected">Archived (<span id="count-rejected">0</span>)</button>
    </div>

    <!-- Applications List Container -->
    <div id="applications-list-container" style="display: flex; flex-direction: column; gap: 18px;">
      <!-- Populated via JS -->
    </div>
  `;

  const listContainer = container.querySelector('#applications-list-container');

  function renderList() {
    const apps = appState.getApplications();

    // Update Counts
    container.querySelector('#count-all').textContent = apps.length;
    container.querySelector('#count-review').textContent = apps.filter(a => a.status === 'Under Review' || a.status === 'Applied').length;
    container.querySelector('#count-shortlisted').textContent = apps.filter(a => a.status === 'Shortlisted').length;
    container.querySelector('#count-accepted').textContent = apps.filter(a => a.status === 'Accepted').length;
    container.querySelector('#count-rejected').textContent = apps.filter(a => a.status === 'Rejected').length;

    let filtered = apps;
    if (currentTab === 'Under Review') {
      filtered = apps.filter(a => a.status === 'Under Review' || a.status === 'Applied');
    } else if (currentTab === 'Shortlisted') {
      filtered = apps.filter(a => a.status === 'Shortlisted');
    } else if (currentTab === 'Accepted') {
      filtered = apps.filter(a => a.status === 'Accepted');
    } else if (currentTab === 'Rejected') {
      filtered = apps.filter(a => a.status === 'Rejected');
    }

    listContainer.innerHTML = '';

    if (filtered.length === 0) {
      listContainer.innerHTML = `
        <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 50px 20px;">
          <div class="empty-state-icon">📋</div>
          <h3>No applications in "${currentTab}"</h3>
          <p>Your next opportunity could be waiting. Discover student gigs matching your skills!</p>
          <a href="#jobs" class="btn btn-primary btn-sm">Explore Jobs →</a>
        </div>
      `;
      return;
    }

    filtered.forEach(app => {
      const card = document.createElement('div');
      card.className = 'job-card';
      card.style.margin = '0';

      const statusBadgeMap = {
        'Applied': '<span class="badge badge-lavender">Applied</span>',
        'Under Review': '<span class="badge" style="background: var(--brand-soft); color: var(--brand-deep); font-weight: 700;">In Review ⏳</span>',
        'Shortlisted': '<span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">Shortlisted ⭐</span>',
        'Accepted': '<span class="badge badge-success">Accepted 🎉</span>',
        'Rejected': '<span class="badge" style="background: #FFEBEE; color: #C62828;">Archived</span>'
      };

      card.innerHTML = `
        <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div class="company-logo-badge" style="background: ${app.companyLogoBg || '#F0EBFA'}; color: ${app.companyLogoColor || '#6F5AA8'};">
              ${app.companyLogoText || app.company.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 style="font-size: 1.15rem; margin-bottom: 2px;">${app.jobTitle}</h3>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">${app.company} · ${app.pay}</p>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 10px;">
            ${statusBadgeMap[app.status] || '<span class="badge">Submitted</span>'}
          </div>
        </div>

        <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 12px 16px; font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 16px;">
          <strong>Your Pitch:</strong> "${app.proposal || 'Application submitted with verified student portfolio.'}"
        </div>

        <div class="job-card-footer" style="padding-top: 12px;">
          <span style="font-size: 0.84rem; color: var(--text-secondary);">Applied on ${app.appliedDate} · Last update: ${app.lastUpdate}</span>
          <div style="display: flex; gap: 8px;">
            <a href="#messages" class="btn btn-secondary btn-sm">Message Employer</a>
            <a href="#job/${app.jobId}" class="btn btn-outline btn-sm">View Listing</a>
          </div>
        </div>
      `;

      listContainer.appendChild(card);
    });
  }

  // Bind Tabs
  const tabBtns = container.querySelectorAll('.app-tab-btn');
  tabBtns.forEach(btn => {
    btn.onclick = () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTab = btn.dataset.tab;
      renderList();
    };
  });

  renderList();
  return container;
}
