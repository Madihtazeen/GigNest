// Landing Page View for GigNest
import { appState } from '../state.js';
import { jobCategories } from '../../data/mockJobs.js';
import { renderJobCard } from '../components/jobCard.js';
import { renderCourseCard } from '../components/courseCard.js';

export function renderHomeView() {
  const container = document.createElement('div');
  container.className = 'home-view animate-fade-in';

  const jobs = appState.getJobs().slice(0, 6);
  const courses = appState.getCourses().slice(0, 4);

  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-pill animate-fade-in-up">
          <span>✨</span> The #1 Student Earning & Learning Platform
        </div>

        <h1 class="hero-title animate-fade-in-up stagger-1">
          Learn skills. Find opportunities.<br />
          <span class="hero-title-highlight">Start earning.</span>
        </h1>

        <p class="hero-subtitle animate-fade-in-up stagger-2">
          Find flexible part-time jobs, freelance gigs, and learning opportunities designed around student life.
        </p>

        <!-- Large Search Interface -->
        <div class="hero-search-box animate-fade-in-up stagger-3">
          <div class="search-field">
            <span class="search-field-icon">🔍</span>
            <input type="text" id="hero-keyword-input" placeholder="Search jobs, gigs, skills (e.g. Canva, Python, Tutor)..." />
          </div>

          <div class="search-divider"></div>

          <div class="search-field search-field-location">
            <span class="search-field-icon">📍</span>
            <input type="text" id="hero-location-input" placeholder="Location or Remote" value="Remote" />
          </div>

          <button class="btn btn-primary btn-lg" id="hero-search-btn">
            Search Opportunities <span class="arrow-icon">→</span>
          </button>
        </div>

        <!-- Quick Filter Chips -->
        <div class="hero-quick-filters animate-fade-in-up stagger-4">
          <span class="quick-filter-label">Popular filters:</span>
          <button class="filter-chip quick-chip" data-filter="Remote">Remote</button>
          <button class="filter-chip quick-chip" data-filter="Part-time">Part-time</button>
          <button class="filter-chip quick-chip" data-filter="Freelance">Freelance</button>
          <button class="filter-chip quick-chip" data-filter="No Experience">No Experience</button>
          <button class="filter-chip quick-chip" data-filter="Tutoring">Tutoring</button>
        </div>

        <!-- Trust & Social Proof Section -->
        <div class="stats-banner animate-fade-in-up stagger-4">
          <div class="stat-item">
            <div class="stat-number">4,850+</div>
            <div class="stat-label">Student Opportunities</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">32,000+</div>
            <div class="stat-label">Active Students</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">150+</div>
            <div class="stat-label">Practical Skills</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">1,200+</div>
            <div class="stat-label">Verified Employers</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Job Categories Section -->
    <section class="section section-soft-nude" id="categories">
      <div class="container">
        <div class="section-header">
          <span class="section-tag nude">Explore Disciplines</span>
          <h2 class="section-title">Explore by Category</h2>
          <p class="section-subtitle">Find opportunities tailor-made for your talents and college timetable.</p>
        </div>

        <div class="card-grid" id="categories-grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));">
          ${jobCategories.map(cat => `
            <a href="#jobs?category=${encodeURIComponent(cat.name.toLowerCase())}" class="category-card" data-category="${cat.name}">
              <div class="category-icon">${cat.icon}</div>
              <div class="category-info">
                <h4>${cat.name}</h4>
                <p>${cat.count} opportunities</p>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Discover Opportunities Section -->
    <section class="section" id="opportunities">
      <div class="container">
        <div class="section-header" style="text-align: left; display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 36px; max-width: 100%;">
          <div>
            <span class="section-tag">Featured Work</span>
            <h2 class="section-title">Opportunities made for you</h2>
            <p class="section-subtitle">Find work that fits your skills, schedule, and earning goals.</p>
          </div>
          <a href="#jobs" class="btn btn-secondary">
            View All 4,850+ Jobs <span class="arrow-icon">→</span>
          </a>
        </div>

        <div class="card-grid" id="featured-jobs-grid">
          <!-- Job cards populated via JS -->
        </div>
      </div>
    </section>

    <!-- Learn Section: Build Skills That Help You Earn -->
    <section class="section section-soft-lavender" id="learn-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Upskill & Qualify</span>
          <h2 class="section-title">Build skills that help you earn.</h2>
          <p class="section-subtitle">Learn practical, high-demand skills in under 3 hours and unlock real gigs.</p>
        </div>

        <div class="card-grid" id="featured-courses-grid">
          <!-- Course cards populated via JS -->
        </div>

        <!-- KEY FEATURE: Learn -> Earn Connection -->
        <div class="learn-earn-box">
          <div class="learn-earn-content">
            <span class="learn-earn-badge">⚡ The Learn → Earn Bridge</span>
            <h3 style="font-size: 1.7rem; margin-bottom: 12px; color: var(--text-primary);">
              Missing a skill? Build it before you apply.
            </h3>
            <p style="font-size: 1rem; color: var(--text-secondary); line-height: 1.6; margin-bottom: 20px;">
              Don't let missing tools stop you. When a job asks for Canva or SEO and you don't have it yet, GigNest pairs you with a fast, hands-on mini-course. Complete the lesson, earn your badge, and submit your application with total confidence.
            </p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <a href="#learn" class="btn btn-primary">
                Explore Practical Courses →
              </a>
              <a href="#jobs" class="btn btn-secondary">
                See Required Skills
              </a>
            </div>
          </div>

          <div class="learn-earn-preview-card">
            <div style="font-size: 0.82rem; font-weight: 700; color: var(--brand-deep); margin-bottom: 8px;">
              EXAMPLE: SOCIAL MEDIA DESIGNER
            </div>
            <div style="font-size: 0.88rem; margin-bottom: 10px; color: var(--text-primary);">
              Required: <strong>Canva</strong>, <strong>Instagram</strong>, <strong>Branding</strong>
            </div>
            <div style="background: var(--brand-soft); border-radius: var(--radius-md); padding: 12px; margin-bottom: 14px;">
              <div style="font-size: 0.85rem; font-weight: 700; color: var(--brand-deep); margin-bottom: 4px;">
                💡 Missing Canva?
              </div>
              <p style="font-size: 0.8rem; color: var(--text-secondary);">
                Take <strong>Canva for Beginners</strong> (2.5 hrs) to unlock this job and 48 others!
              </p>
            </div>
            <a href="#learn" class="btn btn-primary btn-sm" style="width: 100%;">
              Start Learning Canva →
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- "Find Your Path" Section -->
    <section class="section" id="find-your-path">
      <div class="container">
        <div class="path-cta-banner" style="background: linear-gradient(135deg, var(--accent-nude-soft) 0%, var(--brand-soft) 100%); border-radius: var(--radius-xl); padding: 50px 30px; text-align: center; border: 1px solid var(--border-subtle);">
          <span class="section-tag nude" style="margin-bottom: 16px;">Personalized Discovery</span>
          <h2 style="font-size: 2.2rem; margin-bottom: 14px;">Not sure where to start?</h2>
          <p style="max-width: 580px; margin: 0 auto 30px auto; font-size: 1.1rem; color: var(--text-secondary);">
            Tell us what you're interested in and discover skills, courses, and opportunities that match your goals.
          </p>

          <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin-bottom: 30px;">
            <button class="btn btn-secondary path-selector-btn active" data-path="Creative">🎨 Creative & Design</button>
            <button class="btn btn-secondary path-selector-btn" data-path="Technology">💻 Tech & Code</button>
            <button class="btn btn-secondary path-selector-btn" data-path="Writing">✍️ Writing & Content</button>
            <button class="btn btn-secondary path-selector-btn" data-path="Marketing">📣 Social Media</button>
            <button class="btn btn-secondary path-selector-btn" data-path="Teaching">📚 Tutoring & Teaching</button>
          </div>

          <div id="path-outcome-box" style="background: var(--surface-white); border-radius: var(--radius-lg); padding: 24px; max-width: 620px; margin: 0 auto; box-shadow: var(--shadow-sm); text-align: left;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 10px;">
              <h4 id="path-title" style="color: var(--brand-deep);">Creative & Design Path</h4>
              <span class="badge badge-pay" id="path-earning">Earn ₹8,000–₹18,000 / mo</span>
            </div>
            <p id="path-desc" style="font-size: 0.92rem; color: var(--text-secondary); margin-bottom: 16px;">
              Start with Canva, progress into Figma and brand identity. Land social media creation gigs for campus brands.
            </p>
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
              <span style="font-size: 0.85rem; color: var(--text-secondary);" id="path-courses">Suggested: Canva for Beginners (2.5h)</span>
              <a href="#jobs?category=design" class="btn btn-primary btn-sm" id="path-explore-btn">
                Explore Creative Gigs →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="section section-soft-nude" id="how-it-works">
      <div class="container">
        <div class="section-header">
          <span class="section-tag nude">Simple 4-Step Process</span>
          <h2 class="section-title">How GigNest Works</h2>
          <p class="section-subtitle">From student to earning professional with verified proof of work.</p>
        </div>

        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">01</div>
            <div class="step-icon-box">🎓</div>
            <h3 class="step-title">Create your profile</h3>
            <p class="step-desc">Tell us about your skills, university, and weekly study availability.</p>
          </div>

          <div class="step-card">
            <div class="step-number">02</div>
            <div class="step-icon-box">🔍</div>
            <h3 class="step-title">Discover opportunities</h3>
            <p class="step-desc">Find student-friendly gigs, part-time jobs, and free skill-building courses.</p>
          </div>

          <div class="step-card">
            <div class="step-number">03</div>
            <div class="step-icon-box">🤝</div>
            <h3 class="step-title">Apply & work</h3>
            <p class="step-desc">Connect with verified employers, complete deliverables, and manage tasks.</p>
          </div>

          <div class="step-card">
            <div class="step-number">04</div>
            <div class="step-icon-box">💰</div>
            <h3 class="step-title">Earn & grow</h3>
            <p class="step-desc">Receive safe payments via UPI / Bank transfer and build an enviable portfolio.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Student Community & Launch CTA -->
    <section class="section" style="padding-bottom: 90px;">
      <div class="container">
        <div class="launch-cta-banner" style="background: linear-gradient(135deg, var(--brand-deep) 0%, #4D3B78 100%); border-radius: var(--radius-xl); padding: 60px 40px; text-align: center; color: #fff; box-shadow: var(--shadow-lg);">
          <h2 style="color: #fff; font-size: 2.4rem; margin-bottom: 16px;">
            Ready to kickstart your earning journey?
          </h2>
          <p style="color: #E8DFF5; font-size: 1.15rem; max-width: 600px; margin: 0 auto 32px auto;">
            Join over 32,000 Indian college students discovering flexible gigs and building real-world practical skills.
          </p>
          <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
            <a href="#jobs" class="btn btn-nude btn-lg">
              Find Opportunities Now →
            </a>
            <a href="#learn" class="btn btn-secondary btn-lg" style="background: rgba(255,255,255,0.15); color: #fff; border: 1px solid rgba(255,255,255,0.3);">
              Browse Free Courses
            </a>
          </div>
        </div>
      </div>
    </section>
  `;

  // Populate Jobs
  const jobsGrid = container.querySelector('#featured-jobs-grid');
  jobs.forEach(job => {
    jobsGrid.appendChild(renderJobCard(job));
  });

  // Populate Courses
  const coursesGrid = container.querySelector('#featured-courses-grid');
  courses.forEach(course => {
    coursesGrid.appendChild(renderCourseCard(course));
  });

  // Wire Hero Search
  const searchBtn = container.querySelector('#hero-search-btn');
  const keywordInput = container.querySelector('#hero-keyword-input');
  const locationInput = container.querySelector('#hero-location-input');

  const executeSearch = () => {
    const q = encodeURIComponent(keywordInput.value.trim());
    const loc = encodeURIComponent(locationInput.value.trim());
    window.location.hash = `#jobs?q=${q}&loc=${loc}`;
  };

  searchBtn.addEventListener('click', executeSearch);
  keywordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') executeSearch();
  });

  // Quick chips
  const chips = container.querySelectorAll('.quick-chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      window.location.hash = `#jobs?filter=${encodeURIComponent(filter)}`;
    });
  });

  // Path selector interaction
  const pathData = {
    Creative: {
      title: 'Creative & Design Path',
      earning: 'Earn ₹8,000–₹18,000 / mo',
      desc: 'Start with Canva, progress into Figma and brand identity. Land social media creation gigs for campus brands.',
      courses: 'Suggested: Canva for Beginners (2.5h)',
      link: '#jobs?category=design',
      btn: 'Explore Creative Gigs →'
    },
    Technology: {
      title: 'Tech & Code Path',
      earning: 'Earn ₹600–₹1,200 / hr',
      desc: 'Build web scrapers, automated scripts, and interactive frontend widgets for emerging startups.',
      courses: 'Suggested: Python Web Scraping Essentials (3h)',
      link: '#jobs?category=development',
      btn: 'Explore Tech Gigs →'
    },
    Writing: {
      title: 'Writing & Content Path',
      earning: 'Earn ₹1,500–₹3,500 / article',
      desc: 'Write high-traffic blog posts, newsletters, and Gen-Z marketing copy for fast-growing brands.',
      courses: 'Suggested: Content Writing & SEO (2h)',
      link: '#jobs?category=content%20writing',
      btn: 'Explore Writing Gigs →'
    },
    Marketing: {
      title: 'Social Media & Growth Path',
      earning: 'Earn ₹6,000–₹15,000 / mo',
      desc: 'Master TikTok/Reels algorithms, schedule viral content calendars, and manage Discord/WhatsApp student clubs.',
      courses: 'Suggested: Social Media Marketing (4h)',
      link: '#jobs?category=social%20media',
      btn: 'Explore Social Gigs →'
    },
    Teaching: {
      title: 'Tutoring & Mentorship Path',
      earning: 'Earn ₹400–₹800 / hr',
      desc: 'Help high schoolers master maths, physics, or coding on flexible evening and weekend hours.',
      courses: 'Suggested: Online Teaching Foundations (1.5h)',
      link: '#jobs?category=tutoring',
      btn: 'Explore Tutoring Gigs →'
    }
  };

  const pathBtns = container.querySelectorAll('.path-selector-btn');
  pathBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      pathBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const data = pathData[btn.dataset.path];
      if (data) {
        container.querySelector('#path-title').textContent = data.title;
        container.querySelector('#path-earning').textContent = data.earning;
        container.querySelector('#path-desc').textContent = data.desc;
        container.querySelector('#path-courses').textContent = data.courses;
        const exploreBtn = container.querySelector('#path-explore-btn');
        exploreBtn.textContent = data.btn;
        exploreBtn.href = data.link;
      }
    });
  });

  return container;
}
