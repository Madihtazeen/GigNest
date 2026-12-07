// Student Mini-Portfolio & Professional Profile View
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderProfileView() {
  const container = document.createElement('div');
  container.className = 'profile-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  function renderProfile() {
    const isAuthenticated = appState.isAuthenticated();
    if (!isAuthenticated) {
      container.innerHTML = `
        <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 48px 24px; max-width: 520px; box-shadow: var(--shadow-sm);">
          <div class="empty-state-icon">🔐</div>
          <h2 style="font-size: 1.5rem; margin-bottom: 8px;">Sign in to view your profile</h2>
          <p style="color: var(--text-secondary); margin-bottom: 24px;">
            Log in or create a free GigNest account to manage your student portfolio, verified skill badges, and applications.
          </p>
          <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
            <button type="button" class="btn btn-outline" id="profile-login-btn">Log In</button>
            <button type="button" class="btn btn-primary" id="profile-signup-btn">Sign Up Free 🚀</button>
          </div>
        </div>
      `;
      container.querySelector('#profile-login-btn').onclick = () => {
        if (window.openAuthModal) window.openAuthModal('login');
      };
      container.querySelector('#profile-signup-btn').onclick = () => {
        if (window.openAuthModal) window.openAuthModal('signup');
      };
      return;
    }

    const user = appState.getState().user;
    const initials = (user.name || 'PS')
      .split(' ')
      .filter(Boolean)
      .map(p => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    container.innerHTML = `
      <!-- Profile Header Card -->
      <div class="profile-header-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 36px; margin-bottom: 32px; box-shadow: var(--shadow-sm); position: relative;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 20px;">
          <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 20px;">
            <div style="width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-primary), var(--brand-deep)); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 800; box-shadow: var(--shadow-md); flex-shrink: 0;">
              ${initials}
            </div>
            <div style="min-width: 0;">
              <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 4px;">
                <h1 style="font-size: clamp(1.45rem, 3vw, 1.85rem);">${user.name}</h1>
                <span class="badge badge-verified">✓ Verified Student</span>
              </div>
              <p style="font-size: 1.05rem; font-weight: 600; color: var(--brand-deep); margin-bottom: 2px;">
                ${user.title}
              </p>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">
                🎓 ${user.university} · 📍 ${user.location}
              </p>
            </div>
          </div>

          <!-- Edit Profile & Sign Out Actions -->
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn btn-secondary btn-sm" id="edit-profile-btn">
              ✏️ Edit Profile
            </button>
            <button class="btn btn-primary btn-sm" id="add-project-btn">
              + Add Portfolio Piece
            </button>
            <button class="btn btn-outline btn-sm" id="profile-signout-btn" style="border-color: var(--danger); color: var(--danger);">
              🚪 Sign Out
            </button>
          </div>
        </div>

        <!-- Bio & Availability -->
        <div class="profile-bio-grid" style="margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border-subtle); display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
          <div>
            <h4 style="font-size: 0.95rem; margin-bottom: 6px;">About Me</h4>
            <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">
              ${user.bio}
            </p>
          </div>

          <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 16px;">
            <span style="font-size: 0.82rem; color: var(--text-secondary); font-weight: 600;">Work Availability</span>
            <div style="font-size: 0.92rem; font-weight: 700; color: var(--text-primary); margin: 4px 0;">
              ${user.availability}
            </div>
            <span class="badge badge-pay" style="margin-top: 4px;">Rate: ${user.hourlyRate}</span>
          </div>
        </div>

        <!-- Verified Skill Badges -->
        <div style="margin-top: 24px;">
          <h4 style="font-size: 0.95rem; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;">
            <span>🎖</span> Verified Skill Badges (Earned from Courses & Client Projects)
          </h4>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${user.verifiedSkills.map(b => `
              <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700; padding: 6px 14px; font-size: 0.88rem;">${b}</span>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Portfolio Section -->
      <div style="margin-bottom: 40px;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
          <div>
            <h2 style="font-size: 1.6rem;">Student Portfolio & Proof of Work</h2>
            <p style="color: var(--text-secondary); font-size: 0.95rem;">Real projects showcasing practical design, content, and productivity skills.</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="add-project-btn-2">
            + Add Project
          </button>
        </div>

        <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));">
          ${user.portfolioProjects.map(proj => `
            <div class="job-card" style="margin: 0; padding: 22px;">
              <div style="height: 120px; border-radius: var(--radius-md); background: ${proj.coverColor || '#F0EBFA'}; display: flex; align-items: center; justify-content: center; font-size: 3.2rem; margin-bottom: 16px;">
                ${proj.coverEmoji || '🎨'}
              </div>

              <span class="badge badge-lavender" style="margin-bottom: 8px;">${proj.category}</span>
              <h3 style="font-size: 1.15rem; margin-bottom: 8px;">${proj.title}</h3>
              <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 16px;">
                ${proj.description}
              </p>

              <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px;">
                ${proj.skills.map(s => `<span class="skill-tag match">${s}</span>`).join('')}
              </div>

              <div class="job-card-footer" style="padding-top: 12px;">
                <a href="${proj.link}" target="_blank" style="color: var(--brand-deep); font-weight: 700; font-size: 0.88rem; display: flex; align-items: center; gap: 4px;">
                  View Live Project ↗
                </a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Employer Reviews Section -->
      <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 32px; box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
          <div>
            <h3 style="font-size: 1.3rem;">Employer Reviews & Ratings</h3>
            <p style="font-size: 0.88rem; color: var(--text-secondary);">Feedback from verified gig employers on GigNest.</p>
          </div>
          <div style="display: flex; align-items: center; gap: 6px; font-size: 1.25rem; font-weight: 800; color: var(--brand-deep);">
            <span>★ 4.9</span>
            <span style="font-size: 0.85rem; font-weight: 500; color: var(--text-secondary);">(12 reviews)</span>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
          ${user.reviews.map(rev => `
            <div style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 16px;">
              <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                <strong>${rev.author} · ${rev.company}</strong>
                <span style="font-size: 0.82rem; color: var(--text-light);">${rev.date}</span>
              </div>
              <div style="color: #F59E0B; margin-bottom: 4px;">★★★★★</div>
              <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">"${rev.comment}"</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Modal: Edit Profile
    const editBtn = container.querySelector('#edit-profile-btn');
    if (editBtn) {
      editBtn.onclick = () => {
        openEditProfileModal(user);
      };
    }

    // Modal: Add Project
    const addProjBtns = [container.querySelector('#add-project-btn'), container.querySelector('#add-project-btn-2')];
    addProjBtns.forEach(btn => {
      if (btn) btn.onclick = openAddProjectModal;
    });

    const signoutBtn = container.querySelector('#profile-signout-btn');
    if (signoutBtn) {
      signoutBtn.onclick = () => {
        appState.signOut();
        showToast('Signed out of GigNest', 'info');
        renderProfile();
      };
    }
  }

  function openEditProfileModal(user) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 520px;">
        <div class="modal-header">
          <h3 class="modal-title">Edit Profile</h3>
          <button class="modal-close-btn" id="edit-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Full Name</label>
            <input type="text" id="edit-name" class="form-input" value="${user.name}" />
          </div>
          <div class="form-group">
            <label class="form-label">Headline / Focus</label>
            <input type="text" id="edit-title" class="form-input" value="${user.title}" />
          </div>
          <div class="form-group">
            <label class="form-label">College / University</label>
            <input type="text" id="edit-uni" class="form-input" value="${user.university}" />
          </div>
          <div class="form-group">
            <label class="form-label">Bio</label>
            <textarea id="edit-bio" class="form-textarea" rows="3">${user.bio}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Availability</label>
            <input type="text" id="edit-avail" class="form-input" value="${user.availability}" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" id="save-profile-btn">Save Changes</button>
        </div>
      </div>
    `;

    modal.querySelector('#edit-close').onclick = () => modal.remove();
    modal.querySelector('#save-profile-btn').onclick = () => {
      appState.updateProfile({
        name: modal.querySelector('#edit-name').value,
        title: modal.querySelector('#edit-title').value,
        university: modal.querySelector('#edit-uni').value,
        bio: modal.querySelector('#edit-bio').value,
        availability: modal.querySelector('#edit-avail').value
      });
      showToast('Profile updated successfully!', 'success');
      modal.remove();
      renderProfile();
    };
    document.body.appendChild(modal);
  }

  function openAddProjectModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 520px;">
        <div class="modal-header">
          <h3 class="modal-title">Add Portfolio Project</h3>
          <button class="modal-close-btn" id="proj-close">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Project Title</label>
            <input type="text" id="new-proj-title" class="form-input" placeholder="e.g. Canva Fest Posters, Mobile UI Concept" />
          </div>
          <div class="form-group">
            <label class="form-label">Category</label>
            <select id="new-proj-category" class="form-select">
              <option value="Design">Design</option>
              <option value="Writing">Writing</option>
              <option value="Development">Development</option>
              <option value="Social Media">Social Media</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <textarea id="new-proj-desc" class="form-textarea" rows="3" placeholder="What problem did you solve? What did you build?"></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Skills Used (Comma-separated)</label>
            <input type="text" id="new-proj-skills" class="form-input" placeholder="Canva, Instagram, Branding" />
          </div>
          <div class="form-group">
            <label class="form-label">Link (Behance, Figma, GitHub, Notion)</label>
            <input type="url" id="new-proj-link" class="form-input" placeholder="https://..." value="https://behance.net" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" id="save-new-proj-btn">Add to Portfolio 🚀</button>
        </div>
      </div>
    `;

    modal.querySelector('#proj-close').onclick = () => modal.remove();
    modal.querySelector('#save-new-proj-btn').onclick = () => {
      const title = modal.querySelector('#new-proj-title').value.trim();
      const desc = modal.querySelector('#new-proj-desc').value.trim();
      if (!title) {
        showToast('Please enter a project title', 'warning');
        return;
      }

      const skills = modal.querySelector('#new-proj-skills').value.split(',').map(s => s.trim()).filter(Boolean);

      appState.addPortfolioProject({
        title,
        category: modal.querySelector('#new-proj-category').value,
        description: desc || 'Portfolio piece curated by student.',
        skills: skills.length ? skills : ['Creative Design'],
        link: modal.querySelector('#new-proj-link').value
      });

      showToast(`Added "${title}" to your portfolio!`, 'success');
      modal.remove();
      renderProfile();
    };

    document.body.appendChild(modal);
  }

  renderProfile();
  return container;
}
