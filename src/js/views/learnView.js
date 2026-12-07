// Learn & Upskill Hub (Practical Student Courses + YouTube Playlists & Free Resources)
import { appState } from '../state.js';
import { renderCourseCard } from '../components/courseCard.js';
import { freeLearningHub } from '../../data/mockCourses.js';

export function renderLearnView() {
  const container = document.createElement('div');
  container.className = 'learn-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  const user = appState.getState().user;
  const courses = appState.getCourses();

  container.innerHTML = `
    <!-- Top Header -->
    <div style="margin-bottom: 32px; text-align: center; max-width: 720px; margin-left: auto; margin-right: auto;">
      <span class="badge badge-lavender" style="margin-bottom: 8px;">Practical Student Academy</span>
      <h1 style="font-size: clamp(1.75rem, 3.8vw, 2.3rem); margin-bottom: 12px;">Build skills that help you earn.</h1>
      <p style="color: var(--text-secondary); font-size: 1.05rem; line-height: 1.6;">
        Learn high-impact skills with curated YouTube playlists and free resources, build portfolio proof of work, and unlock verified badges.
      </p>
    </div>

    <!-- Student Earned Badges Banner -->
    <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 22px 24px; margin-bottom: 32px; box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
      <div>
        <h4 style="font-size: 1.05rem; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;">
          <span>🎖</span> Your Verified Skill Badges
        </h4>
        <p style="font-size: 0.85rem; color: var(--text-secondary);">Badges earned by completing course lessons and practice exercises.</p>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;" id="user-badges-list">
        ${user.verifiedSkills.map(b => `
          <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700; font-size: 0.85rem;">${b}</span>
        `).join('')}
      </div>
    </div>

    <!-- Category Filter Tabs -->
    <div style="display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 32px;">
      <button class="filter-chip active learn-cat-btn" data-cat="all">All Courses</button>
      <button class="filter-chip learn-cat-btn" data-cat="Design">Design &amp; UI/UX</button>
      <button class="filter-chip learn-cat-btn" data-cat="Development">Tech &amp; Coding</button>
      <button class="filter-chip learn-cat-btn" data-cat="Business">Freelancing &amp; Pitching</button>
      <button class="filter-chip learn-cat-btn" data-cat="Marketing">Social Media</button>
      <button class="filter-chip learn-cat-btn" data-cat="Video Editing">Video Editing</button>
      <button class="filter-chip learn-cat-btn" data-cat="Content Writing">Writing &amp; SEO</button>
    </div>

    <!-- Courses Grid -->
    <div class="card-grid" id="courses-catalog-grid" style="margin-bottom: 56px;">
      <!-- Populated dynamically -->
    </div>

    <!-- Curated Free Learning Hub: YouTube Playlists & Free Platforms -->
    <div style="margin-bottom: 48px;">
      <div style="text-align: center; max-width: 660px; margin: 0 auto 28px auto;">
        <span class="badge badge-nude" style="margin-bottom: 8px;">100% Free Student Resources</span>
        <h2 style="font-size: clamp(1.4rem, 3vw, 1.9rem); margin-bottom: 8px;">Curated YouTube Playlists &amp; Free Platforms</h2>
        <p style="color: var(--text-secondary); font-size: 0.96rem;">
          Extra official channels, playlists, and free certification academies trusted by student freelancers.
        </p>
      </div>

      <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));">
        ${freeLearningHub.map(item => `
          <div class="job-card" style="padding: 22px;">
            <div>
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 12px;">
                <div style="display: flex; align-items: center; gap: 10px;">
                  <span style="width: 42px; height: 42px; border-radius: var(--radius-md); background: var(--brand-soft); display: flex; align-items: center; justify-content: center; font-size: 1.35rem; flex-shrink: 0;">
                    ${item.icon}
                  </span>
                  <div>
                    <h4 style="font-size: 1.05rem;">${item.title}</h4>
                    <span style="font-size: 0.78rem; color: var(--text-secondary);">${item.category}</span>
                  </div>
                </div>
                <span class="badge badge-lavender">${item.type}</span>
              </div>
              <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 16px;">
                ${item.description}
              </p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
              <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="flex: 1 1 auto;">
                Open Resource ↗
              </a>
              ${item.secondaryUrl ? `
                <a href="${item.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="flex: 1 1 auto;">
                  📺 ${item.secondaryLabel || 'YouTube'} ↗
                </a>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- How Badges Work Infobox -->
    <div style="background: linear-gradient(135deg, var(--accent-nude-soft) 0%, var(--brand-soft) 100%); border-radius: var(--radius-xl); padding: 30px 24px; border: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px;">
      <div style="max-width: 540px;">
        <span class="badge badge-nude" style="margin-bottom: 8px;">Proof of Work</span>
        <h3 style="font-size: 1.35rem; margin-bottom: 8px;">Why do GigNest Skill Badges matter?</h3>
        <p style="font-size: 0.95rem; color: var(--text-secondary); line-height: 1.6;">
          When an employer posts a job requiring Canva, Figma, Python, or SEO, students with verified badges appear at the top of their applicant queue with a <strong>3.2x higher interview acceptance rate</strong>.
        </p>
      </div>
      <a href="#jobs" class="btn btn-primary">
        Browse Jobs Matching Your Skills →
      </a>
    </div>
  `;

  const catalogGrid = container.querySelector('#courses-catalog-grid');

  function renderCourses(category = 'all') {
    catalogGrid.innerHTML = '';
    const filtered = category === 'all'
      ? courses
      : courses.filter(c => c.category.toLowerCase() === category.toLowerCase());

    filtered.forEach(course => {
      catalogGrid.appendChild(renderCourseCard(course));
    });
  }

  // Category buttons
  const catBtns = container.querySelectorAll('.learn-cat-btn');
  catBtns.forEach(btn => {
    btn.onclick = () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCourses(btn.dataset.cat);
    };
  });

  renderCourses('all');
  return container;
}
