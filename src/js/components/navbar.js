// Navigation Bar Component & Mobile Bottom Bar
import { appState } from '../state.js';
import { openPostJobModal } from './postJobModal.js';

export function renderNavbar(activeRoute = 'home') {
  const currentRole = appState.getRole();
  const savedCount = appState.getSavedJobIds().length;
  const user = appState.getState().user;

  const header = document.createElement('header');
  header.className = 'navbar';

  header.innerHTML = `
    <div class="container navbar-container">
      <a href="#home" class="brand-logo" id="nav-brand-logo">
        <div class="brand-icon-wrapper">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
        </div>
        <span>GigNest</span>
      </a>

      <!-- Desktop Nav Links -->
      <ul class="nav-links">
        <li><a href="#home" class="nav-link ${activeRoute === 'home' ? 'active' : ''}">Home</a></li>
        <li><a href="#jobs" class="nav-link ${activeRoute.startsWith('job') ? 'active' : ''}">Find Jobs</a></li>
        <li><a href="#learn" class="nav-link ${activeRoute === 'learn' ? 'active' : ''}">Learn & Skills</a></li>
        <li><a href="#dashboard" class="nav-link ${activeRoute === 'dashboard' ? 'active' : ''}">Dashboard</a></li>
        <li><a href="#applications" class="nav-link ${activeRoute === 'applications' ? 'active' : ''}">Applications</a></li>
        <li><a href="#employer" class="nav-link ${activeRoute === 'employer' ? 'active' : ''}">For Employers</a></li>
      </ul>

      <!-- Nav Actions & Mode Switcher -->
      <div class="nav-actions">
        <!-- Role Switcher -->
        <div class="role-switcher" title="Switch between Student and Employer experience">
          <button class="role-btn ${currentRole === 'student' ? 'active' : ''}" id="role-btn-student">
            🎓 Student
          </button>
          <button class="role-btn ${currentRole === 'employer' ? 'active' : ''}" id="role-btn-employer">
            💼 Employer
          </button>
        </div>

        ${currentRole === 'employer' ? `
          <button class="btn btn-primary btn-sm" id="nav-post-job-btn">
            + Post a Gig
          </button>
        ` : `
          <a href="#profile" class="btn btn-ghost btn-sm" style="display: flex; align-items: center; gap: 8px; padding: 4px 10px;">
            <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--brand-primary); color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem;">
              PS
            </div>
            <span style="font-size: 0.88rem; font-weight: 600; color: var(--text-primary);">${user.name.split(' ')[0]}</span>
          </a>
        `}
      </div>
    </div>
  `;

  // Bind Role Switcher
  const studentBtn = header.querySelector('#role-btn-student');
  const employerBtn = header.querySelector('#role-btn-employer');

  studentBtn.addEventListener('click', () => {
    appState.setRole('student');
    if (window.location.hash === '#employer') {
      window.location.hash = '#dashboard';
    } else {
      window.dispatchEvent(new Event('hashchange'));
    }
  });

  employerBtn.addEventListener('click', () => {
    appState.setRole('employer');
    window.location.hash = '#employer';
  });

  const postBtn = header.querySelector('#nav-post-job-btn');
  if (postBtn) {
    postBtn.addEventListener('click', openPostJobModal);
  }

  return header;
}

export function renderBottomNav(activeRoute = 'home') {
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';

  nav.innerHTML = `
    <a href="#home" class="bottom-nav-item ${activeRoute === 'home' ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
      <span>Home</span>
    </a>

    <a href="#jobs" class="bottom-nav-item ${activeRoute.startsWith('job') ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
      <span>Jobs</span>
    </a>

    <a href="#learn" class="bottom-nav-item ${activeRoute === 'learn' ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
      <span>Learn</span>
    </a>

    <a href="#dashboard" class="bottom-nav-item ${activeRoute === 'dashboard' ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="7" height="7"></rect>
        <rect x="14" y="3" width="7" height="7"></rect>
        <rect x="14" y="14" width="7" height="7"></rect>
        <rect x="3" y="14" width="7" height="7"></rect>
      </svg>
      <span>Dashboard</span>
    </a>

    <a href="#profile" class="bottom-nav-item ${activeRoute === 'profile' ? 'active' : ''}">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
      <span>Profile</span>
    </a>
  `;

  return nav;
}
