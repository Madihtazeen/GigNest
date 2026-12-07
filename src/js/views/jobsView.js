// Job Marketplace & Search Page (Two-Column Layout)
import { appState } from '../state.js';
import { renderJobCard } from '../components/jobCard.js';
import { jobCategories } from '../../data/mockJobs.js';

export function renderJobsView() {
  const container = document.createElement('div');
  container.className = 'jobs-marketplace-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '60px';

  // Parse query params from URL hash (e.g. #jobs?category=design&q=canva)
  const hash = window.location.hash;
  const queryString = hash.includes('?') ? hash.split('?')[1] : '';
  const urlParams = new URLSearchParams(queryString);

  const initialFilter = urlParams.get('filter') || '';
  const initialCategory = urlParams.get('category') || '';
  const initialQuery = urlParams.get('q') || '';
  const initialLocation = urlParams.get('loc') || '';

  container.innerHTML = `
    <!-- Top Header -->
    <div style="margin-bottom: 28px;">
      <span class="badge badge-lavender" style="margin-bottom: 8px;">Explore 4,850+ Verified Listings</span>
      <h1 style="font-size: 2.2rem; margin-bottom: 8px;">Find your next opportunity</h1>
      <p style="color: var(--text-secondary); font-size: 1.05rem;">
        Flexible student gigs, part-time internships, and freelance projects tailored for college life.
      </p>
    </div>

    <!-- Search & Sort Bar -->
    <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 12px 18px; margin-bottom: 24px; box-shadow: var(--shadow-sm); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;">
      <div style="display: flex; align-items: center; gap: 10px; flex: 1 1 200px; min-width: 0;">
        <span style="color: var(--text-light); font-size: 1.2rem;">🔍</span>
        <input type="text" id="job-search-input" value="${initialQuery}" placeholder="Search title, skills (e.g. Canva, Python, Tutor)..." style="width: 100%; border: none; outline: none; font-size: 0.95rem; font-weight: 500;" />
      </div>

      <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
        <!-- Mobile Filter Button Trigger -->
        <button class="btn btn-secondary btn-sm filter-mobile-trigger" id="open-filter-mobile-btn" style="display: none;">
          ⚡ Filters
        </button>

        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;">Sort by:</span>
          <select id="job-sort-select" class="form-select" style="padding: 6px 12px; font-size: 0.85rem; border-radius: var(--radius-pill);">
            <option value="recommended">Recommended</option>
            <option value="newest">Newest First</option>
            <option value="highest-pay">Highest Pay</option>
            <option value="deadline">Approaching Deadline</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Active Filter Chips Bar -->
    <div id="active-filter-chips-row" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 20px;"></div>

    <!-- Marketplace 2-Column Grid -->
    <div class="marketplace-layout" style="display: grid; grid-template-columns: 280px 1fr; gap: 32px; align-items: flex-start;">
      <!-- Left: Filter Panel -->
      <aside class="filter-panel-desktop" id="filter-sidebar" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-xs); position: sticky; top: 96px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border-subtle);">
          <h3 style="font-size: 1.15rem;">Filter Opportunities</h3>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button id="clear-all-filters-btn" class="btn btn-ghost btn-sm" style="font-size: 0.8rem; color: var(--brand-deep);">Clear all</button>
            <button id="close-filter-mobile-btn" class="btn btn-secondary btn-sm filter-mobile-trigger" style="display: none;">✕ Done</button>
          </div>
        </div>

        <!-- Category -->
        <div class="filter-section" style="margin-bottom: 20px;">
          <h4 style="font-size: 0.92rem; margin-bottom: 10px; color: var(--text-primary);">Category</h4>
          <div style="display: flex; flex-direction: column; gap: 8px; max-height: 180px; overflow-y: auto; padding-right: 4px;">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="radio" name="filter-cat" value="" checked /> All Categories
            </label>
            ${jobCategories.map(cat => `
              <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
                <input type="radio" name="filter-cat" value="${cat.name.toLowerCase()}" ${initialCategory.toLowerCase() === cat.name.toLowerCase() ? 'checked' : ''} />
                <span>${cat.icon} ${cat.name}</span>
              </label>
            `).join('')}
          </div>
        </div>

        <!-- Work Type -->
        <div class="filter-section" style="margin-bottom: 20px;">
          <h4 style="font-size: 0.92rem; margin-bottom: 10px; color: var(--text-primary);">Work Type</h4>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-worktype" value="Part-time" ${initialFilter === 'Part-time' ? 'checked' : ''} /> Part-time
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-worktype" value="Freelance" ${initialFilter === 'Freelance' ? 'checked' : ''} /> Freelance Gig
            </label>
          </div>
        </div>

        <!-- Remote Option -->
        <div class="filter-section" style="margin-bottom: 20px;">
          <h4 style="font-size: 0.92rem; margin-bottom: 10px; color: var(--text-primary);">Work Location</h4>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-remote" value="Remote" ${initialFilter === 'Remote' || initialLocation.toLowerCase() === 'remote' ? 'checked' : ''} /> 🌐 Remote
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-remote" value="Hybrid" /> 🏢 Hybrid
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-remote" value="On-site" /> 📍 On-site
            </label>
          </div>
        </div>

        <!-- Experience Level -->
        <div class="filter-section" style="margin-bottom: 20px;">
          <h4 style="font-size: 0.92rem; margin-bottom: 10px; color: var(--text-primary);">Student Experience</h4>
          <div style="display: flex; flex-direction: column; gap: 8px;">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-exp" value="No Experience Needed" ${initialFilter === 'No Experience' ? 'checked' : ''} /> No Experience Needed
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 0.88rem; cursor: pointer;">
              <input type="checkbox" class="filter-exp" value="Beginner Friendly" /> Beginner Friendly
            </label>
          </div>
        </div>

        <!-- Skills Multi-Select -->
        <div class="filter-section">
          <h4 style="font-size: 0.92rem; margin-bottom: 10px; color: var(--text-primary);">Key Skills</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            <button type="button" class="badge filter-skill-pill" data-skill="Canva">Canva</button>
            <button type="button" class="badge filter-skill-pill" data-skill="Figma">Figma</button>
            <button type="button" class="badge filter-skill-pill" data-skill="Content Writing">Writing</button>
            <button type="button" class="badge filter-skill-pill" data-skill="Python">Python</button>
            <button type="button" class="badge filter-skill-pill" data-skill="Mathematics">Math</button>
            <button type="button" class="badge filter-skill-pill" data-skill="Video Editing">Video</button>
          </div>
        </div>
      </aside>

      <!-- Right: Jobs Results Feed -->
      <main id="jobs-results-container">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
          <p id="jobs-count-text" style="font-size: 0.95rem; font-weight: 600; color: var(--text-primary);">Showing jobs...</p>
        </div>

        <div id="jobs-cards-list" style="display: flex; flex-direction: column; gap: 20px;">
          <!-- Rendered dynamically -->
        </div>
      </main>
    </div>
  `;

  // Filtering Logic
  const allJobs = appState.getJobs();
  const searchInput = container.querySelector('#job-search-input');
  const sortSelect = container.querySelector('#job-sort-select');
  const jobsList = container.querySelector('#jobs-cards-list');
  const countText = container.querySelector('#jobs-count-text');
  const clearBtn = container.querySelector('#clear-all-filters-btn');

  let selectedSkills = [];

  function applyFiltersAndRender() {
    const query = searchInput.value.toLowerCase().trim();
    const selectedCatRadio = container.querySelector('input[name="filter-cat"]:checked');
    const selectedCat = selectedCatRadio ? selectedCatRadio.value : '';

    const selectedWorkTypes = Array.from(container.querySelectorAll('.filter-worktype:checked')).map(cb => cb.value);
    const selectedRemoteTypes = Array.from(container.querySelectorAll('.filter-remote:checked')).map(cb => cb.value);
    const selectedExperiences = Array.from(container.querySelectorAll('.filter-exp:checked')).map(cb => cb.value);

    let filtered = allJobs.filter(job => {
      // Search keyword match in title, skills, company, description
      if (query) {
        const inTitle = job.title.toLowerCase().includes(query);
        const inCompany = job.company.toLowerCase().includes(query);
        const inSkills = job.skillsRequired.some(s => s.toLowerCase().includes(query));
        const inDesc = job.description.toLowerCase().includes(query);
        if (!inTitle && !inCompany && !inSkills && !inDesc) return false;
      }

      // Category match
      if (selectedCat && job.category.toLowerCase() !== selectedCat) {
        return false;
      }

      // Work type match
      if (selectedWorkTypes.length > 0 && !selectedWorkTypes.includes(job.workType)) {
        return false;
      }

      // Remote type match
      if (selectedRemoteTypes.length > 0 && !selectedRemoteTypes.includes(job.remoteType)) {
        return false;
      }

      // Experience match
      if (selectedExperiences.length > 0 && !selectedExperiences.includes(job.experience)) {
        return false;
      }

      // Skills match
      if (selectedSkills.length > 0) {
        const hasSkill = selectedSkills.some(sk => job.skillsRequired.some(s => s.toLowerCase() === sk.toLowerCase()));
        if (!hasSkill) return false;
      }

      return true;
    });

    // Sorting
    const sortVal = sortSelect.value;
    if (sortVal === 'newest') {
      filtered.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    } else if (sortVal === 'highest-pay') {
      filtered.sort((a, b) => b.payMax - a.payMax);
    } else if (sortVal === 'deadline') {
      filtered.sort((a, b) => a.deadlineDays - b.deadlineDays);
    }

    // Render results
    jobsList.innerHTML = '';
    countText.textContent = `Showing ${filtered.length} student opportunit${filtered.length === 1 ? 'y' : 'ies'}`;

    if (filtered.length === 0) {
      jobsList.innerHTML = `
        <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 48px 24px;">
          <div class="empty-state-icon">🔍</div>
          <h3>No matching opportunities found</h3>
          <p>Try adjusting your search keywords, clear category filters, or explore student skill-building courses.</p>
          <button id="reset-filters-btn" class="btn btn-primary btn-sm">Clear All Filters</button>
        </div>
      `;
      const resetBtn = jobsList.querySelector('#reset-filters-btn');
      if (resetBtn) resetBtn.onclick = resetAllFilters;
    } else {
      filtered.forEach(job => {
        jobsList.appendChild(renderJobCard(job));
      });
    }
  }

  function resetAllFilters() {
    searchInput.value = '';
    const allRadio = container.querySelector('input[name="filter-cat"][value=""]');
    if (allRadio) allRadio.checked = true;

    container.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    selectedSkills = [];
    container.querySelectorAll('.filter-skill-pill').forEach(p => p.classList.remove('badge-lavender'));
    applyFiltersAndRender();
  }

  // Events
  searchInput.addEventListener('input', applyFiltersAndRender);
  sortSelect.addEventListener('change', applyFiltersAndRender);
  clearBtn.addEventListener('click', resetAllFilters);

  container.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', applyFiltersAndRender);
  });

  // Skill pills toggle
  container.querySelectorAll('.filter-skill-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const sk = pill.dataset.skill;
      if (selectedSkills.includes(sk)) {
        selectedSkills = selectedSkills.filter(s => s !== sk);
        pill.classList.remove('badge-lavender');
      } else {
        selectedSkills.push(sk);
        pill.classList.add('badge-lavender');
      }
      applyFiltersAndRender();
    });
  });

  // Mobile Filter Drawer Toggle
  const openMobileFilterBtn = container.querySelector('#open-filter-mobile-btn');
  const closeMobileFilterBtn = container.querySelector('#close-filter-mobile-btn');
  const sidebar = container.querySelector('#filter-sidebar');
  if (openMobileFilterBtn && sidebar) {
    const toggleMobileFilters = (open) => {
      sidebar.classList.toggle('open-mobile', open);
      if (open) {
        sidebar.style.display = 'block';
        sidebar.style.position = 'fixed';
        sidebar.style.inset = '0';
        sidebar.style.zIndex = '1500';
        sidebar.style.overflowY = 'auto';
        sidebar.style.borderRadius = '0';
        document.body.style.overflow = 'hidden';
      } else {
        sidebar.style.display = '';
        sidebar.style.position = 'sticky';
        sidebar.style.inset = '';
        sidebar.style.zIndex = '';
        sidebar.style.borderRadius = 'var(--radius-xl)';
        document.body.style.overflow = '';
      }
    };

    openMobileFilterBtn.onclick = () => toggleMobileFilters(!sidebar.classList.contains('open-mobile'));
    if (closeMobileFilterBtn) {
      closeMobileFilterBtn.onclick = () => toggleMobileFilters(false);
    }
  }

  applyFiltersAndRender();
  return container;
}
