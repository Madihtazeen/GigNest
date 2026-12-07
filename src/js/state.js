// Persistent Reactive State Management for GigNest
import { initialJobs } from '../data/mockJobs.js';
import { initialCourses } from '../data/mockCourses.js';
import { initialStudentProfile, initialApplications, initialActiveWork, initialEarnings, initialMessages } from '../data/mockData.js';

const STORAGE_KEY = 'gignest_app_state_v1';

const DEFAULT_ACCOUNTS = [
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@du.ac.in',
    password: 'password123',
    role: 'student',
    university: 'Delhi University · B.Des 3rd Year',
    title: 'Visual Design & Communication Student'
  },
  {
    name: 'Rohan Mehta',
    email: 'rohan@zomatolive.in',
    password: 'password123',
    role: 'employer',
    university: 'Zomato Live & Events',
    title: 'Campus Outreach Lead'
  }
];

class AppState {
  constructor() {
    this.listeners = [];
    this.state = this.loadState();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        parsed.courses = this.mergeCoursesWithDefaults(parsed.courses || []);
        parsed.auth = this.mergeAuthWithDefaults(parsed.auth);
        return parsed;
      }
    } catch (e) {
      console.warn('Failed to load local storage state:', e);
    }

    // Default state
    return {
      role: 'student', // 'student' | 'employer'
      auth: {
        isAuthenticated: true,
        currentEmail: 'priya.sharma@du.ac.in',
        accounts: DEFAULT_ACCOUNTS.map(a => ({ ...a }))
      },
      user: { ...initialStudentProfile, email: 'priya.sharma@du.ac.in' },
      jobs: [...initialJobs],
      savedJobIds: ['job-1', 'job-6'],
      courses: initialCourses.map(c => ({ ...c, modules: c.modules.map(m => ({ ...m })) })),
      applications: [...initialApplications],
      activeWork: [...initialActiveWork],
      earnings: { ...initialEarnings },
      messages: [...initialMessages]
    };
  }

  mergeAuthWithDefaults(savedAuth) {
    if (!savedAuth || typeof savedAuth !== 'object') {
      return {
        isAuthenticated: true,
        currentEmail: 'priya.sharma@du.ac.in',
        accounts: DEFAULT_ACCOUNTS.map(a => ({ ...a }))
      };
    }
    const existingEmails = new Set((savedAuth.accounts || []).map(a => a.email.toLowerCase()));
    const mergedAccounts = [
      ...(savedAuth.accounts || []),
      ...DEFAULT_ACCOUNTS.filter(da => !existingEmails.has(da.email.toLowerCase())).map(a => ({ ...a }))
    ];
    return {
      isAuthenticated: savedAuth.isAuthenticated !== undefined ? savedAuth.isAuthenticated : true,
      currentEmail: savedAuth.currentEmail || 'priya.sharma@du.ac.in',
      accounts: mergedAccounts
    };
  }

  mergeCoursesWithDefaults(savedCourses) {
    const savedById = new Map(savedCourses.map(c => [c.id, c]));
    return initialCourses.map(baseCourse => {
      const existing = savedById.get(baseCourse.id);
      if (!existing) {
        return { ...baseCourse, modules: baseCourse.modules.map(m => ({ ...m })) };
      }
      const existingModulesById = new Map((existing.modules || []).map(m => [m.id, m]));
      const mergedModules = (baseCourse.modules || []).map(bm => {
        const em = existingModulesById.get(bm.id);
        return em ? { ...bm, completed: em.completed } : { ...bm };
      });
      return {
        ...baseCourse,
        defaultProgress: existing.defaultProgress ?? baseCourse.defaultProgress,
        modules: mergedModules
      };
    });
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Failed to persist state:', e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => {
      try {
        listener(this.state);
      } catch (e) {
        console.error('Error in state listener:', e);
      }
    });
  }

  // Getters
  getState() {
    return this.state;
  }

  getRole() {
    return this.state.role;
  }

  isAuthenticated() {
    return Boolean(this.state.auth?.isAuthenticated);
  }

  getAuth() {
    return this.state.auth;
  }

  login(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const accounts = this.state.auth?.accounts || [];
    const match = accounts.find(a => a.email.toLowerCase() === cleanEmail);
    if (!match || match.password !== password) {
      return { ok: false, error: 'Invalid email or password. Please check your credentials or use a demo account.' };
    }

    this.state.auth.isAuthenticated = true;
    this.state.auth.currentEmail = match.email;
    this.state.role = match.role || 'student';
    this.state.user = {
      ...this.state.user,
      name: match.name,
      email: match.email,
      university: match.university || this.state.user.university,
      title: match.title || this.state.user.title
    };
    this.saveState();
    return { ok: true, account: match };
  }

  signup({ name, email, password, role = 'student', organization = '' }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const accounts = this.state.auth?.accounts || [];
    if (accounts.some(a => a.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please log in instead.' };
    }

    const newAccount = {
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      university: organization.trim() || (role === 'employer' ? 'Verified Startup Partner' : 'Indian College Student'),
      title: role === 'employer' ? 'Hiring Manager' : 'Student Creator & Freelancer'
    };

    this.state.auth.accounts.push(newAccount);
    this.state.auth.isAuthenticated = true;
    this.state.auth.currentEmail = newAccount.email;
    this.state.role = role;
    this.state.user = {
      ...this.state.user,
      name: newAccount.name,
      email: newAccount.email,
      university: newAccount.university,
      title: newAccount.title
    };
    this.saveState();
    return { ok: true, account: newAccount };
  }

  signOut() {
    if (!this.state.auth) {
      this.state.auth = { isAuthenticated: false, currentEmail: '', accounts: DEFAULT_ACCOUNTS.map(a => ({ ...a })) };
    } else {
      this.state.auth.isAuthenticated = false;
      this.state.auth.currentEmail = '';
    }
    this.saveState();
  }

  getJobs() {
    return this.state.jobs;
  }

  getJobById(id) {
    return this.state.jobs.find(j => j.id === id);
  }

  getCourses() {
    return this.state.courses;
  }

  getCourseById(id) {
    return this.state.courses.find(c => c.id === id);
  }

  getApplications() {
    return this.state.applications;
  }

  getSavedJobIds() {
    return this.state.savedJobIds;
  }

  isJobSaved(id) {
    return this.state.savedJobIds.includes(id);
  }

  // Actions
  setRole(role) {
    this.state.role = role;
    this.saveState();
  }

  toggleSaveJob(id) {
    if (this.isJobSaved(id)) {
      this.state.savedJobIds = this.state.savedJobIds.filter(item => item !== id);
    } else {
      this.state.savedJobIds.push(id);
    }
    this.saveState();
    return this.isJobSaved(id);
  }

  applyForJob(jobId, proposal, links = '') {
    const job = this.getJobById(jobId);
    if (!job) return null;

    // Check if already applied
    const existing = this.state.applications.find(a => a.jobId === jobId);
    if (existing) return existing;

    const newApp = {
      id: 'app-' + Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogoText: job.companyLogoText || job.company.substring(0, 2).toUpperCase(),
      companyLogoBg: job.companyLogoBg || '#F0EBFA',
      companyLogoColor: job.companyLogoColor || '#6F5AA8',
      pay: `₹${job.payMin.toLocaleString('en-IN')} – ₹${job.payMax.toLocaleString('en-IN')} / ${job.payPeriod}`,
      appliedDate: 'Just now',
      status: 'Applied',
      proposal: proposal,
      links: links,
      lastUpdate: 'Submitted recently'
    };

    this.state.applications.unshift(newApp);
    this.saveState();
    return newApp;
  }

  toggleCourseModule(courseId, moduleId) {
    const course = this.getCourseById(courseId);
    if (!course || !course.modules) return null;

    const mod = course.modules.find(m => m.id === moduleId);
    if (!mod) return null;

    mod.completed = !mod.completed;
    const completedCount = course.modules.filter(m => m.completed).length;
    course.defaultProgress = Math.round((completedCount / course.modules.length) * 100);

    if (course.defaultProgress >= 100 && course.badgeUnlocked && !this.state.user.verifiedSkills.includes(course.badgeUnlocked)) {
      this.state.user.verifiedSkills.push(course.badgeUnlocked);
    }

    this.saveState();
    return course;
  }

  completeCourse(courseId) {
    const course = this.getCourseById(courseId);
    if (!course) return;

    course.defaultProgress = 100;
    if (course.modules) {
      course.modules.forEach(m => m.completed = true);
    }

    // Award skill badge to student profile if not already present
    if (course.badgeUnlocked && !this.state.user.verifiedSkills.includes(course.badgeUnlocked)) {
      this.state.user.verifiedSkills.push(course.badgeUnlocked);
    }

    this.saveState();
    return course;
  }

  postJob(newJobData) {
    const newJob = {
      id: 'job-' + Date.now(),
      title: newJobData.title,
      company: newJobData.company || 'Campus Studio',
      companyLogoText: (newJobData.company || 'CS').substring(0, 2).toUpperCase(),
      companyLogoBg: '#F0EBFA',
      companyLogoColor: '#6F5AA8',
      verified: true,
      location: newJobData.location || 'Remote, India',
      workType: newJobData.workType || 'Part-time',
      remoteType: newJobData.remoteType || 'Remote',
      category: newJobData.category || 'Design',
      payMin: parseInt(newJobData.payMin) || 5000,
      payMax: parseInt(newJobData.payMax) || 10000,
      payPeriod: newJobData.payPeriod || 'month',
      timeCommitment: newJobData.timeCommitment || '10 hrs / week',
      experience: newJobData.experience || 'No Experience Needed',
      postedDaysAgo: 0,
      deadlineDays: 14,
      skillsRequired: newJobData.skills || ['Communication', 'Creative'],
      matchReason: 'Recently posted student opportunity',
      description: newJobData.description || 'Exciting student opportunity with flexible hours and competitive stipend.',
      responsibilities: newJobData.responsibilities || ['Complete assigned project deliverables', 'Participate in weekly async syncs'],
      requirements: newJobData.requirements || ['Passionate and proactive student', 'Strong desire to learn and contribute'],
      benefits: ['Flexible schedule', 'Experience Certificate', 'Mentorship'],
      employer: {
        name: 'You (Recruiting Lead)',
        title: 'Hiring Manager',
        companyRating: 5.0,
        hiredCount: 1,
        responseRate: 'Instant'
      }
    };

    this.state.jobs.unshift(newJob);
    this.saveState();
    return newJob;
  }

  updateApplicationStatus(appId, newStatus) {
    const app = this.state.applications.find(a => a.id === appId);
    if (app) {
      app.status = newStatus;
      app.lastUpdate = 'Updated just now';
      this.saveState();
    }
  }

  updateMilestone(workId, milestoneId, isDone) {
    const work = this.state.activeWork.find(w => w.id === workId);
    if (work && work.milestones) {
      const ms = work.milestones.find(m => m.id === milestoneId);
      if (ms) {
        ms.done = isDone;
        this.saveState();
      }
    }
  }

  withdrawEarnings(amount, payoutDetail) {
    if (amount <= 0 || amount > this.state.earnings.available) {
      return false;
    }

    this.state.earnings.available -= amount;
    this.state.earnings.transactions.unshift({
      id: 'tx-' + Date.now(),
      title: 'Withdrawal to ' + payoutDetail,
      client: 'GigNest SafePay Payout',
      date: 'Just now',
      amount: amount,
      status: 'Processing',
      paymentMethod: payoutDetail
    });

    this.saveState();
    return true;
  }

  addPortfolioProject(project) {
    const newProj = {
      id: 'proj-' + Date.now(),
      title: project.title,
      category: project.category || 'General',
      description: project.description,
      skills: project.skills || ['Creativity'],
      link: project.link || 'https://gignest.app',
      coverEmoji: project.coverEmoji || '📁',
      coverColor: '#F0EBFA'
    };

    this.state.user.portfolioProjects.unshift(newProj);
    this.saveState();
    return newProj;
  }

  updateProfile(profileData) {
    this.state.user = {
      ...this.state.user,
      ...profileData
    };
    this.saveState();
  }

  sendMessage(conversationId, text) {
    const conv = this.state.messages.find(c => c.id === conversationId);
    if (conv) {
      conv.messages.push({
        id: 'msg-' + Date.now(),
        sender: 'me',
        text: text,
        time: 'Just now'
      });
      conv.lastTime = 'Just now';
      this.saveState();
      return true;
    }
    return false;
  }
}

export const appState = new AppState();
