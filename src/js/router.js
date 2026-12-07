// Client-Side Hash Router for GigNest SPA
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

export class Router {
  constructor() {
    this.headerContainer = document.getElementById('app-header');
    this.mainContainer = document.getElementById('app-main');
    this.bottomNavContainer = document.getElementById('app-bottom-nav');
    this.currentRoute = 'home';

    window.addEventListener('hashchange', () => this.handleRoute());
    appState.subscribe(() => {
      // Re-render navigation state if role, auth, or badges change
      this.updateNavbar(this.currentRoute);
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
    const rawHash = window.location.hash.slice(1) || 'home';
    const [path, queryString] = rawHash.split('?');

    let activeRoute = 'home';
    let viewElement = null;

    if (path === '' || path === 'home') {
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
    } else if (path === 'dashboard') {
      activeRoute = 'dashboard';
      viewElement = renderDashboardView();
    } else if (path === 'applications') {
      activeRoute = 'applications';
      viewElement = renderApplicationsView();
    } else if (path === 'my-work') {
      activeRoute = 'my-work';
      viewElement = renderWorkView();
    } else if (path === 'earnings') {
      activeRoute = 'earnings';
      viewElement = renderEarningsView();
    } else if (path === 'profile') {
      activeRoute = 'profile';
      viewElement = renderProfileView();
    } else if (path === 'messages') {
      activeRoute = 'messages';
      viewElement = renderMessagesView();
    } else if (path === 'employer') {
      activeRoute = 'employer';
      viewElement = renderEmployerView();
    } else {
      activeRoute = 'home';
      viewElement = renderHomeView();
    }

    // Render view
    this.currentRoute = activeRoute;
    this.updateNavbar(activeRoute);
    this.mainContainer.innerHTML = '';
    this.mainContainer.appendChild(viewElement);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}
