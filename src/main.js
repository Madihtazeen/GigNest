// GigNest Application Entry Point
import './css/variables.css';
import './css/base.css';
import './css/components.css';
import './css/animations.css';
import './css/responsive.css';

import { Router } from './js/router.js';
import { initToast } from './js/components/toast.js';

// Global application bootstrap
document.addEventListener('DOMContentLoaded', () => {
  initToast();
  const router = new Router();
  router.init();
  console.log('🚀 GigNest Platform initialized successfully.');
});
