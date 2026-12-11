// Client-Side Hash Router for GigNest SPA with Role-Based Route Guards
import { appState } from './state.js';
import { renderNavbar, renderBottomNav } from './components/navbar.js';
import { renderHomeView } from './views/homeView.js';
import { renderJobsView } from './views/jobsView.js';
import { renderJobDetailView } from './views/jobDetailView.js';
import { renderLearnView } from './views/learnView.js';
import { renderCourseDetailView } from './views/courseDetailView.js';
import { renderDashboardView } from './views/dashboardView.js';
import { renderApplicationsView } from './views/applicationsView.js';
import { renderWorkView } from './views/workView.js';
import { renderEarningsView } from './views/earningsView.js';
import { renderProfileView } from './views/profileView.js';
import { renderMessagesView } from './views/messagesView.js';
import { renderEmployerView } from './views/employerView.js';

function renderLoadingView() {
  const wrap = document.createElement('div');
  wrap.className = 'container';
  wrap.style.padding = '80px 16px';
  wrap.innerHTML = `
    <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 48px 24px;">
      <div class="empty-state-icon">⏳</div>
      <h3>Loading your GigNest workspace...</h3>
      <p style="margin-bottom: 0;">Connecting securely with Firebase.</p>
    </div>
  `;
  return wrap;
}

function renderProtectedGate({ icon = '🔐', title, description, preferredRole = 'student' }) {
  const wrap = document.createElement('div');
  wrap.className = 'container animate-fade-in';
  wrap.style.padding = '48px 16px 80px 16px';
  wrap.innerHTML = `
    <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 48px 24px; max-width: 520px; box-shadow: var(--shadow-sm);">
      <div class="empty-state-icon">${icon}</div>
      <h2 style="font-size: 1.5rem; margin-bottom: 8px;">${title}</h2>
      <p style="color: var(--text-secondary); margin-bottom: 24px;">${description}</p>
      <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
        <button type="button" class="btn btn-outline" id="gate-login-btn">Log In</button>
        <button type="button" class="btn btn-primary" id="gate-signup-btn">Sign Up Free 🚀</button>
      </div>
    </div>
  `;
  wrap.querySelector('#gate-login-btn').onclick = () => {
    if (window.openAuthModal) window.openAuthModal('login', null, preferredRole);
  };
  wrap.querySelector('#gate-signup-btn').onclick = () => {
    if (window.openAuthModal) window.openAuthModal('signup', null, preferredRole);
  };
  return wrap;
}

export class Router {
  constructor() {
    this.headerContainer = document.getElementById('app-header');
    this.mainContainer = document.getElementById('app-main');
    this.bottomNavContainer = document.getElementById('app-bottom-nav');
    this.currentRoute = 'home';

    window.addEventListener('hashchange', () => this.handleRoute());
    appState.subscribe(() => {
      this.renderCurrentRouteView();
    });
  }

  init() {
    this.handleRoute();
  }

  updateNavbar(activeRoute = 'home') {
    if (this.headerContainer) {
      this.headerContainer.innerHTML = '';
      this.headerContainer.appendChild(renderNavbar(activeRoute));
    }
    if (this.bottomNavContainer) {
      this.bottomNavContainer.innerHTML = '';
      this.bottomNavContainer.appendChild(renderBottomNav(activeRoute));
    }
  }

  handleRoute() {
    this.renderCurrentRouteView(true);
  }

  renderCurrentRouteView(scrollTop = false) {
    const rawHash = window.location.hash.slice(1) || 'home';
    const [path] = rawHash.split('?');

    const isLoading = appState.isLoading();
    const isAuth = appState.isAuthenticated();
    const role = appState.getRole();

    let activeRoute = 'home';
    let viewElement = null;

    const protectedStudentRoutes = ['dashboard', 'applications', 'my-work', 'earnings', 'messages', 'profile'];
    const isProtectedRoute = protectedStudentRoutes.includes(path) || path === 'employer';

    if (isLoading && isProtectedRoute) {
      activeRoute = path === 'employer' ? 'employer' : path;
      viewElement = renderLoadingView();
    } else if (path === '' || path === 'home') {
      activeRoute = 'home';
      viewElement = renderHomeView();
    } else if (path === 'jobs') {
      activeRoute = 'jobs';
      viewElement = renderJobsView();
    } else if (path.startsWith('job/')) {
      activeRoute = 'jobs';
      const jobId = path.replace('job/', '');
      viewElement = renderJobDetailView(jobId);
    } else if (path === 'learn') {
      activeRoute = 'learn';
      viewElement = renderLearnView();
    } else if (path.startsWith('course/')) {
      activeRoute = 'learn';
      const courseId = path.replace('course/', '');
      viewElement = renderCourseDetailView(courseId);
    } else if (path === 'employer') {
      activeRoute = 'employer';
      if (!isAuth) {
        viewElement = renderProtectedGate({
          icon: '💼',
          title: 'Employer Sign-In Required',
          description: 'Log in or create an Employer account to post student gigs, manage listings, and review applicants.',
          preferredRole: 'employer'
        });
      } else if (role !== 'employer') {
        viewElement = renderProtectedGate({
          icon: '🎓',
          title: 'Employer Account Required',
          description: 'You are currently signed in as a Student. Log in or sign up with an Employer account to access the Employer Dashboard.',
          preferredRole: 'employer'
        });
      } else {
        viewElement = renderEmployerView();
      }
    } else if (protectedStudentRoutes.includes(path)) {
      activeRoute = path;
      if (!isAuth) {
        viewElement = renderProtectedGate({
          icon: '🔐',
          title: 'Sign in to continue',
          description: 'Log in or create a free GigNest account to access your dashboard, applications, profile, and messages.',
          preferredRole: 'student'
        });
      } else if (role === 'employer' && path !== 'messages') {
        viewElement = renderProtectedGate({
          icon: '💼',
          title: 'Student Workspace',
          description: 'You are signed in as an Employer. Visit the Employer Portal or sign in with a Student account to view student tools.',
          preferredRole: 'student'
        });
      } else if (path === 'dashboard') {
        viewElement = renderDashboardView();
      } else if (path === 'applications') {
        viewElement = renderApplicationsView();
      } else if (path === 'my-work') {
        viewElement = renderWorkView();
      } else if (path === 'earnings') {
        viewElement = renderEarningsView();
      } else if (path === 'profile') {
        viewElement = renderProfileView();
      } else if (path === 'messages') {
        viewElement = renderMessagesView();
      }
    } else {
      activeRoute = 'home';
      viewElement = renderHomeView();
    }

    this.currentRoute = activeRoute;
    this.updateNavbar(activeRoute);
    this.mainContainer.innerHTML = '';
    this.mainContainer.appendChild(viewElement);

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
}
