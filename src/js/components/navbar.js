// Navigation Bar Component & Mobile Bottom Bar
import { appState } from '../state.js';
import { openPostJobModal } from './postJobModal.js';

export function renderNavbar(activeRoute = 'home') {
  const currentRole = appState.getRole();
  const user = appState.getState().user;
  const firstName = (user.name || 'Student').split(' ')[0];
  const initials = (user.name || 'PS')
    .split(' ')
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const header = document.createElement('header');
  header.className = 'navbar';

  header.innerHTML = `
    <div class="container navbar-container">
      <a href="#home" class="brand-logo" id="nav-brand-logo">
        <div class="brand-icon-wrapper">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
            <path d="M2 17l10 5 10-5"></path>
            <path d="M2 12l10 5 10-5"></path>
          </svg>
        </div>
        <span>GigNest</span>
      </a>

      <!-- Desktop Nav Links (Single Row) -->
      <ul class="nav-links">
        <li><a href="#home" class="nav-link ${activeRoute === 'home' ? 'active' : ''}">Home</a></li>
        <li><a href="#jobs" class="nav-link ${activeRoute.startsWith('job') ? 'active' : ''}">Find Jobs</a></li>
        <li><a href="#learn" class="nav-link ${activeRoute === 'learn' ? 'active' : ''}">Learn &amp; Skills</a></li>
        <li><a href="#dashboard" class="nav-link ${activeRoute === 'dashboard' ? 'active' : ''}">Dashboard</a></li>
        <li><a href="#applications" class="nav-link ${activeRoute === 'applications' ? 'active' : ''}">Applications</a></li>
        <li><a href="#employer" class="nav-link ${activeRoute === 'employer' ? 'active' : ''}">For Employers</a></li>
      </ul>

      <!-- Nav Actions & Mode Switcher -->
      <div class="nav-actions">
        <!-- Role Switcher -->
        <div class="role-switcher desktop-role-switcher" title="Switch between Student and Employer experience">
          <button type="button" class="role-btn role-btn-student ${currentRole === 'student' ? 'active' : ''}">
            <span>🎓</span><span>Student</span>
          </button>
          <button type="button" class="role-btn role-btn-employer ${currentRole === 'employer' ? 'active' : ''}">
            <span>💼</span><span>Employer</span>
          </button>
        </div>

        ${currentRole === 'employer' ? `
          <button type="button" class="btn btn-primary btn-sm nav-post-btn" id="nav-post-job-btn">
            + Post<span class="hide-xs"> a Gig</span>
          </button>
        ` : `
          <a href="#profile" class="nav-profile-pill" aria-label="View profile">
            <div class="nav-avatar">${initials}</div>
            <span class="nav-profile-name">${firstName}</span>
          </a>
        `}

        <!-- Mobile / Tablet Menu Button -->
        <button type="button" class="nav-mobile-toggle" id="mobile-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>

    <!-- Collapsible Mobile / Tablet Drawer -->
    <div class="mobile-nav-drawer" id="mobile-nav-drawer" aria-hidden="true">
      <div class="container mobile-drawer-inner">
        <div class="role-switcher mobile-role-switcher" title="Switch between Student and Employer experience">
          <button type="button" class="role-btn role-btn-student ${currentRole === 'student' ? 'active' : ''}">
            <span>🎓</span><span>Student Mode</span>
          </button>
          <button type="button" class="role-btn role-btn-employer ${currentRole === 'employer' ? 'active' : ''}">
            <span>💼</span><span>Employer Mode</span>
          </button>
        </div>

        <div class="mobile-drawer-links">
          <a href="#home" class="mobile-drawer-link ${activeRoute === 'home' ? 'active' : ''}">🏠 Home</a>
          <a href="#jobs" class="mobile-drawer-link ${activeRoute.startsWith('job') ? 'active' : ''}">🔍 Find Jobs</a>
          <a href="#learn" class="mobile-drawer-link ${activeRoute === 'learn' ? 'active' : ''}">📚 Learn &amp; Skills</a>
          <a href="#dashboard" class="mobile-drawer-link ${activeRoute === 'dashboard' ? 'active' : ''}">📊 Dashboard</a>
          <a href="#applications" class="mobile-drawer-link ${activeRoute === 'applications' ? 'active' : ''}">📋 Applications</a>
          <a href="#my-work" class="mobile-drawer-link ${activeRoute === 'my-work' ? 'active' : ''}">⚡ Active Work</a>
          <a href="#earnings" class="mobile-drawer-link ${activeRoute === 'earnings' ? 'active' : ''}">💰 Earnings</a>
          <a href="#messages" class="mobile-drawer-link ${activeRoute === 'messages' ? 'active' : ''}">💬 Messages</a>
          <a href="#profile" class="mobile-drawer-link ${activeRoute === 'profile' ? 'active' : ''}">👤 My Profile</a>
          <a href="#employer" class="mobile-drawer-link ${activeRoute === 'employer' ? 'active' : ''}">💼 For Employers</a>
        </div>
      </div>
    </div>
  `;

  // Bind Role Switcher (desktop & mobile drawer)
  header.querySelectorAll('.role-btn-student').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.setRole('student');
      if (window.location.hash === '#employer') {
        window.location.hash = '#dashboard';
      } else {
        window.dispatchEvent(new Event('hashchange'));
      }
    });
  });

  header.querySelectorAll('.role-btn-employer').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.setRole('employer');
      window.location.hash = '#employer';
    });
  });

  const postBtn = header.querySelector('#nav-post-job-btn');
  if (postBtn) {
    postBtn.addEventListener('click', openPostJobModal);
  }

  // Mobile menu toggle
  const toggleBtn = header.querySelector('#mobile-menu-toggle');
  const drawer = header.querySelector('#mobile-nav-drawer');
  if (toggleBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    };

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('click', (e) => {
      if (!header.contains(e.target) && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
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

