// Reactive Cloud-Backed State Management for GigNest (Firebase Auth + Firestore + Storage)
import { initialJobs } from '../data/mockJobs.js';
import { initialCourses } from '../data/mockCourses.js';
import { initialActiveWork, initialEarnings } from '../data/mockData.js';
import {
  subscribeToAuth,
  loginUser,
  registerUser,
  logoutUser,
  resetUserPassword,
  getCachedUserMeta
} from './services/authService.js';

function withTimeout(promise, ms = 2500) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('firestore-timeout')), ms))
  ]);
}
import {
  getUserDocument,
  createUserDocument,
  getStudentProfile,
  createStudentProfile,
  updateStudentProfile,
  getEmployerProfile,
  createEmployerProfile,
  updateEmployerProfile,
  fetchAllJobs,
  createJobListing,
  updateJobListing,
  deleteJobListing,
  getSavedJobsDoc,
  saveUserSavedJobs,
  submitJobApplication,
  fetchStudentApplications,
  fetchEmployerApplications,
  updateApplicationStatusInDb,
  getCourseProgressDoc,
  saveCourseProgressDoc,
  fetchConversationsForUser,
  createOrFetchConversation,
  sendMessageInDb
} from './services/dbService.js';
import {
  uploadProfilePhoto,
  uploadResume,
  uploadPortfolioDocument
} from './services/storageService.js';

function cloneDefaultCourses() {
  return initialCourses.map(c => ({
    ...c,
    modules: (c.modules || []).map(m => ({ ...m }))
  }));
}

class AppState {
  constructor() {
    this.listeners = [];
    this.initialized = false;
    this.state = {
      loading: true,
      jobsLoading: true,
      role: 'student', // 'student' | 'employer'
      auth: {
        isAuthenticated: false,
        uid: null,
        currentEmail: ''
      },
      user: {
        name: 'Guest Student',
        email: '',
        title: 'College Student',
        university: 'Indian University',
        location: 'India',
        bio: '',
        availability: '10–15 hrs / week',
        hourlyRate: '₹600 / hr',
        avatarUrl: '',
        resumeUrl: '',
        resumeName: '',
        verifiedSkills: [],
        portfolioProjects: [],
        reviews: []
      },
      employerProfile: {
        companyName: '',
        contactName: '',
        title: 'Hiring Manager',
        website: '',
        location: 'Remote, India',
        description: '',
        verified: true
      },
      jobs: [...initialJobs],
      jobsSource: 'starter', // 'firestore' | 'starter'
      savedJobIds: [],
      courses: cloneDefaultCourses(),
      applications: [],
      activeWork: [...initialActiveWork],
      earnings: { ...initialEarnings },
      messages: []
    };

    this.initFirebaseSync();
  }

  initFirebaseSync() {
    this.refreshPublicJobs();

    subscribeToAuth(async firebaseUser => {
      if (!firebaseUser) {
        this.state.loading = false;
        this.state.auth = {
          isAuthenticated: false,
          uid: null,
          currentEmail: ''
        };
        this.state.role = 'student';
        this.state.user = {
          name: 'Guest Student',
          email: '',
          title: 'College Student',
          university: 'Indian University',
          location: 'India',
          bio: '',
          availability: '10–15 hrs / week',
          hourlyRate: '₹400 / hr',
          avatarUrl: '',
          resumeUrl: '',
          resumeName: '',
          verifiedSkills: [],
          portfolioProjects: [],
          reviews: []
        };
        this.state.employerProfile = {
          companyName: '',
          contactName: '',
          title: 'Hiring Manager',
          website: '',
          location: 'Remote, India',
          description: '',
          verified: true
        };
        this.state.savedJobIds = [];
        this.state.applications = [];
        this.state.courses = cloneDefaultCourses();
        this.state.messages = [];
        this.initialized = true;
        this.notify();
        return;
      }

      this.state.loading = true;
      this.notify();

      try {
        await this.hydrateAuthenticatedUser(firebaseUser);
      } catch (err) {
        console.error('Failed to hydrate user data from Firestore:', err);
      } finally {
        this.state.loading = false;
        this.initialized = true;
        this.notify();
      }
    });
  }

  async refreshPublicJobs() {
    this.state.jobsLoading = true;
    try {
      const firestoreJobs = await withTimeout(fetchAllJobs(), 2500);
      if (firestoreJobs.length > 0) {
        this.state.jobs = firestoreJobs;
        this.state.jobsSource = 'firestore';
      } else {
        this.state.jobs = [...initialJobs];
        this.state.jobsSource = 'starter';
      }
    } catch (err) {
      console.warn('Using starter job catalog (Firestore offline/unavailable):', err?.message || err);
      this.state.jobs = [...initialJobs];
      this.state.jobsSource = 'starter';
    } finally {
      this.state.jobsLoading = false;
      this.notify();
    }
  }

  async hydrateAuthenticatedUser(firebaseUser) {
    const uid = firebaseUser.uid;
    const cached = getCachedUserMeta(uid);
    const fallbackName = cached?.name || firebaseUser.displayName || (firebaseUser.email || 'User').split('@')[0];
    const fallbackRole = cached?.role || 'student';

    // Immediately establish authenticated session so UI unlocks smoothly and never hangs
    this.state.auth = {
      isAuthenticated: true,
      uid,
      currentEmail: firebaseUser.email || cached?.email || ''
    };
    this.state.role = fallbackRole;
    this.state.user = {
      ...this.state.user,
      name: fallbackName,
      email: firebaseUser.email || cached?.email || '',
      university: cached?.organization || this.state.user.university
    };
    if (fallbackRole === 'employer') {
      this.state.employerProfile = {
        ...this.state.employerProfile,
        contactName: fallbackName,
        companyName: cached?.organization || this.state.employerProfile.companyName || `${fallbackName}'s Studio`
      };
    }
    this.state.loading = false;
    this.initialized = true;
    this.notify();

    // Hydrate Firestore data in background with fast timeout (never fail login if Firestore is offline)
    let userDoc = null;
    try {
      userDoc = await withTimeout(getUserDocument(uid), 2500);
      if (!userDoc) {
        userDoc = {
          uid,
          name: fallbackName,
          email: firebaseUser.email || '',
          role: fallbackRole
        };
        await withTimeout(createUserDocument(uid, userDoc), 2500).catch(() => { });
      }
    } catch (err) {
      console.warn('Firestore user lookup skipped (offline/unprovisioned):', err?.message || err);
    }

    const role = userDoc?.role || fallbackRole;
    this.state.role = role;

    if (role === 'employer') {
      let empProfile = null;
      try {
        empProfile = await withTimeout(getEmployerProfile(uid), 2500);
        if (!empProfile) {
          empProfile = {
            uid,
            contactName: userDoc?.name || fallbackName,
            companyName: cached?.organization || 'My Startup',
            title: 'Hiring Lead',
            email: firebaseUser.email || '',
            website: '',
            location: 'Remote, India',
            description: 'Looking for motivated college students for flexible gigs.',
            verified: true
          };
          await withTimeout(createEmployerProfile(uid, empProfile), 2500).catch(() => { });
        }
      } catch (_) { }

      if (empProfile) {
        this.state.employerProfile = empProfile;
        this.state.user = {
          ...this.state.user,
          name: empProfile.contactName || userDoc?.name || fallbackName,
          email: firebaseUser.email || '',
          title: empProfile.title || 'Hiring Lead',
          university: empProfile.companyName || ''
        };
      }

      const [apps, convs] = await Promise.all([
        withTimeout(fetchEmployerApplications(uid), 2500).catch(() => []),
        withTimeout(fetchConversationsForUser(uid), 2500).catch(() => [])
      ]);
      this.state.applications = apps;
      this.state.messages = convs;
    } else {
      let studentProf = null;
      try {
        studentProf = await withTimeout(getStudentProfile(uid), 2500);
        if (!studentProf) {
          studentProf = {
            uid,
            name: userDoc?.name || fallbackName,
            email: firebaseUser.email || '',
            title: 'College Student & Freelancer',
            university: cached?.organization || 'Indian University',
            location: 'India',
            bio: 'Building practical skills and proof-of-work projects on GigNest.',
            availability: '10–15 hrs / week',
            hourlyRate: '₹400 / hr',
            avatarUrl: '',
            resumeUrl: '',
            resumeName: '',
            verifiedSkills: [],
            portfolioProjects: [],
            reviews: []
          };
          await withTimeout(createStudentProfile(uid, studentProf), 2500).catch(() => { });
        }
      } catch (_) { }

      if (studentProf) {
        this.state.user = studentProf;
      }

      const [savedIds, progressDoc, apps, convs] = await Promise.all([
        withTimeout(getSavedJobsDoc(uid), 2500).catch(() => []),
        withTimeout(getCourseProgressDoc(uid), 2500).catch(() => null),
        withTimeout(fetchStudentApplications(uid), 2500).catch(() => []),
        withTimeout(fetchConversationsForUser(uid), 2500).catch(() => [])
      ]);

      this.state.savedJobIds = savedIds;
      this.state.applications = apps;
      this.state.messages = convs;
      this.applyCourseProgressDoc(progressDoc);
    }

    this.notify();
    await this.refreshPublicJobs();
  }

  applyCourseProgressDoc(progressDoc) {
    const baseCourses = cloneDefaultCourses();
    if (!progressDoc) {
      this.state.courses = baseCourses;
      return;
    }

    const coursesMap = progressDoc.coursesMap || {};
    this.state.courses = baseCourses.map(course => {
      const savedCourse = coursesMap[course.id];
      if (!savedCourse) return course;
      const completedModuleIds = new Set(savedCourse.completedModuleIds || []);
      const updatedModules = (course.modules || []).map(m => ({
        ...m,
        completed: completedModuleIds.has(m.id)
      }));
      return {
        ...course,
        defaultProgress: savedCourse.progress ?? 0,
        modules: updatedModules
      };
    });

    if (Array.isArray(progressDoc.verifiedSkills)) {
      const merged = new Set([
        ...(this.state.user.verifiedSkills || []),
        ...progressDoc.verifiedSkills
      ]);
      this.state.user.verifiedSkills = Array.from(merged);
    }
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

  isLoading() {
    return this.state.loading;
  }

  getRole() {
    return this.state.role;
  }

  isAuthenticated() {
    return Boolean(this.state.auth?.isAuthenticated);
  }

  getUid() {
    return this.state.auth?.uid || null;
  }

  getAuth() {
    return this.state.auth;
  }

  getEmployerProfile() {
    return this.state.employerProfile;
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

  // Auth Actions
  async login(email, password) {
    return loginUser(email, password);
  }

  async signup(payload) {
    return registerUser(payload);
  }

  async resetPassword(email) {
    return resetUserPassword(email);
  }

  async signOut() {
    await logoutUser();
  }

  // Student Actions
  async toggleSaveJob(id) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to save jobs.');

    const currentlySaved = this.isJobSaved(id);
    const updatedIds = currentlySaved
      ? this.state.savedJobIds.filter(item => item !== id)
      : [...this.state.savedJobIds, id];

    this.state.savedJobIds = updatedIds;
    this.notify();

    await saveUserSavedJobs(uid, updatedIds);
    return !currentlySaved;
  }

  async applyForJob(jobId, proposal, links = '') {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in as a student to apply.');
    if (this.state.role !== 'student') {
      throw new Error('Only student accounts can apply for opportunities.');
    }

    const job = this.getJobById(jobId);
    if (!job) throw new Error('Job opportunity not found.');

    const existing = this.state.applications.find(a => a.jobId === jobId);
    if (existing) return existing;

    const payload = {
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogoText: job.companyLogoText || job.company.substring(0, 2).toUpperCase(),
      companyLogoBg: job.companyLogoBg || '#F0EBFA',
      companyLogoColor: job.companyLogoColor || '#6F5AA8',
      employerId: job.employerId || 'starter-employer',
      studentId: uid,
      studentName: this.state.user.name,
      studentEmail: this.state.auth.currentEmail,
      studentUniversity: this.state.user.university || '',
      studentSkills: this.state.user.verifiedSkills || [],
      resumeUrl: this.state.user.resumeUrl || '',
      resumeName: this.state.user.resumeName || '',
      pay: `₹${job.payMin.toLocaleString('en-IN')} – ₹${job.payMax.toLocaleString('en-IN')} / ${job.payPeriod}`,
      proposal,
      links
    };

    const created = await submitJobApplication(payload);
    this.state.applications.unshift(created);
    this.notify();
    return created;
  }

  async persistCourseState() {
    const uid = this.getUid();
    if (!uid) return;

    const coursesMap = {};
    this.state.courses.forEach(c => {
      coursesMap[c.id] = {
        progress: c.defaultProgress || 0,
        completedModuleIds: (c.modules || []).filter(m => m.completed).map(m => m.id)
      };
    });

    await saveCourseProgressDoc(uid, coursesMap, this.state.user.verifiedSkills || []);
    if (this.state.role === 'student') {
      await updateStudentProfile(uid, { verifiedSkills: this.state.user.verifiedSkills || [] });
    }
  }

  async toggleCourseModule(courseId, moduleId) {
    const course = this.getCourseById(courseId);
    if (!course || !course.modules) return null;

    const mod = course.modules.find(m => m.id === moduleId);
    if (!mod) return null;

    mod.completed = !mod.completed;
    const completedCount = course.modules.filter(m => m.completed).length;
    course.defaultProgress = Math.round((completedCount / course.modules.length) * 100);

    if (
      course.defaultProgress >= 100 &&
      course.badgeUnlocked &&
      !this.state.user.verifiedSkills.includes(course.badgeUnlocked)
    ) {
      this.state.user.verifiedSkills.push(course.badgeUnlocked);
    }

    this.notify();
    if (this.isAuthenticated()) {
      await this.persistCourseState();
    }
    return course;
  }

  async completeCourse(courseId) {
    const course = this.getCourseById(courseId);
    if (!course) return null;

    course.defaultProgress = 100;
    if (course.modules) {
      course.modules.forEach(m => {
        m.completed = true;
      });
    }

    if (course.badgeUnlocked && !this.state.user.verifiedSkills.includes(course.badgeUnlocked)) {
      this.state.user.verifiedSkills.push(course.badgeUnlocked);
    }

    this.notify();
    if (this.isAuthenticated()) {
      await this.persistCourseState();
    }
    return course;
  }

  async updateProfile(profileData) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to update your profile.');

    this.state.user = {
      ...this.state.user,
      ...profileData
    };
    this.notify();

    await updateStudentProfile(uid, profileData);
    if (profileData.name) {
      await createUserDocument(uid, { name: profileData.name });
    }
  }

  async addPortfolioProject(project) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to add portfolio projects.');

    const newProj = {
      id: 'proj-' + Date.now(),
      title: project.title,
      category: project.category || 'General',
      description: project.description,
      skills: project.skills || ['Creativity'],
      link: project.link || '',
      documentUrl: project.documentUrl || '',
      documentName: project.documentName || '',
      coverEmoji: project.coverEmoji || '📁',
      coverColor: '#F0EBFA'
    };

    const updatedProjects = [newProj, ...(this.state.user.portfolioProjects || [])];
    this.state.user.portfolioProjects = updatedProjects;
    this.notify();

    await updateStudentProfile(uid, { portfolioProjects: updatedProjects });
    return newProj;
  }

  async uploadStudentAvatar(file, onProgress) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to upload a profile picture.');
    const uploaded = await uploadProfilePhoto(uid, file, onProgress);
    await this.updateProfile({ avatarUrl: uploaded.url });
    return uploaded;
  }

  async uploadStudentResume(file, onProgress) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to upload a resume.');
    const uploaded = await uploadResume(uid, file, onProgress);
    await this.updateProfile({ resumeUrl: uploaded.url, resumeName: uploaded.name });
    return uploaded;
  }

  async uploadPortfolioDoc(file, onProgress) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to upload a portfolio document.');
    return uploadPortfolioDocument(uid, file, onProgress);
  }

  // Employer Actions
  async updateCompanyProfile(companyData) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in as an employer.');

    this.state.employerProfile = {
      ...this.state.employerProfile,
      ...companyData
    };
    this.notify();

    await updateEmployerProfile(uid, companyData);
  }

  async postJob(newJobData) {
    const uid = this.getUid();
    if (!uid || this.state.role !== 'employer') {
      throw new Error('Only logged-in employers can post jobs.');
    }

    const emp = this.state.employerProfile || {};
    const companyName = newJobData.company || emp.companyName || 'Campus Studio';

    const jobPayload = {
      title: newJobData.title,
      company: companyName,
      companyLogoText: companyName.substring(0, 2).toUpperCase(),
      companyLogoBg: '#F0EBFA',
      companyLogoColor: '#6F5AA8',
      verified: true,
      location: newJobData.location || 'Remote, India',
      workType: newJobData.workType || 'Part-time',
      remoteType: newJobData.remoteType || 'Remote',
      category: newJobData.category || 'Design',
      payMin: parseInt(newJobData.payMin, 10) || 5000,
      payMax: parseInt(newJobData.payMax, 10) || 10000,
      payPeriod: newJobData.payPeriod || 'month',
      timeCommitment: newJobData.timeCommitment || '10 hrs / week',
      experience: newJobData.experience || 'No Experience Needed',
      postedDaysAgo: 0,
      deadlineDays: 14,
      skillsRequired: newJobData.skills || ['Communication', 'Creative'],
      matchReason: 'Recently posted student opportunity',
      description: newJobData.description || '',
      responsibilities: newJobData.responsibilities || [
        'Complete assigned project deliverables',
        'Participate in weekly async syncs'
      ],
      requirements: newJobData.requirements || [
        'Passionate and proactive student',
        'Strong desire to learn and contribute'
      ],
      benefits: ['Flexible schedule', 'Experience Certificate', 'Mentorship'],
      employer: {
        name: emp.contactName || this.state.user.name || 'Hiring Manager',
        title: emp.title || 'Hiring Lead',
        companyRating: 5.0,
        hiredCount: 1,
        responseRate: 'Fast'
      }
    };

    const created = await createJobListing(uid, jobPayload);
    if (this.state.jobsSource === 'starter') {
      this.state.jobs = [created, ...this.state.jobs];
    } else {
      this.state.jobs.unshift(created);
    }
    this.notify();
    return created;
  }

  async editJob(jobId, updates) {
    const uid = this.getUid();
    if (!uid || this.state.role !== 'employer') {
      throw new Error('Only logged-in employers can edit their job listings.');
    }

    await updateJobListing(jobId, updates);
    this.state.jobs = this.state.jobs.map(j => (j.id === jobId ? { ...j, ...updates } : j));
    this.notify();
  }

  async removeJob(jobId) {
    const uid = this.getUid();
    if (!uid || this.state.role !== 'employer') {
      throw new Error('Only logged-in employers can delete their job listings.');
    }

    await deleteJobListing(jobId);
    this.state.jobs = this.state.jobs.filter(j => j.id !== jobId);
    this.notify();
  }

  async seedSampleJobsForEmployer() {
    const uid = this.getUid();
    if (!uid || this.state.role !== 'employer') {
      throw new Error('Please log in as an employer first.');
    }

    const created = [];
    for (const sample of initialJobs.slice(0, 4)) {
      const { id: _ignoreId, ...rest } = sample;
      const doc = await createJobListing(uid, rest);
      created.push(doc);
    }
    await this.refreshPublicJobs();
    return created;
  }

  async updateApplicationStatus(appId, newStatus) {
    await updateApplicationStatusInDb(appId, newStatus);
    const app = this.state.applications.find(a => a.id === appId);
    if (app) {
      app.status = newStatus;
      app.lastUpdate = 'Updated just now';
      this.notify();
    }
  }

  async fetchApplicantProfile(studentId) {
    return getStudentProfile(studentId);
  }

  // Work & Earnings (client state helpers)
  updateMilestone(workId, milestoneId, isDone) {
    const work = this.state.activeWork.find(w => w.id === workId);
    if (work && work.milestones) {
      const ms = work.milestones.find(m => m.id === milestoneId);
      if (ms) {
        ms.done = isDone;
        this.notify();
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
      amount,
      status: 'Processing',
      paymentMethod: payoutDetail
    });

    this.notify();
    return true;
  }

  // Messaging Actions
  async startConversation({ studentId, employerId, studentName, employerName, jobContext }) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to send messages.');
    const convId = await createOrFetchConversation({
      studentId,
      employerId,
      studentName,
      employerName,
      jobContext
    });
    this.state.messages = await fetchConversationsForUser(uid);
    this.notify();
    return convId;
  }

  async sendMessage(conversationId, text) {
    const uid = this.getUid();
    if (!uid) throw new Error('Please log in to send messages.');

    const msg = await sendMessageInDb(conversationId, {
      senderId: uid,
      senderName: this.state.user.name || 'User',
      text
    });

    const conv = this.state.messages.find(c => c.id === conversationId);
    if (conv) {
      conv.messages.push(msg);
      conv.lastTime = msg.time;
      this.notify();
    }
    return true;
  }
}

export const appState = new AppState();
