// Student Mini-Portfolio, Firebase Storage Uploads & Profile View
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderProfileView() {
  const container = document.createElement('div');
  container.className = 'profile-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  let avatarProgress = null;
  let resumeProgress = null;

  function renderProfile() {
    const user = appState.getState().user;
    const initials = (user.name || 'ST')
      .split(' ')
      .filter(Boolean)
      .map(p => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const verifiedSkills = user.verifiedSkills || [];
    const portfolioProjects = user.portfolioProjects || [];
    const reviews = user.reviews || [];

    container.innerHTML = `
      <!-- Profile Header Card -->
      <div class="profile-header-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 36px; margin-bottom: 32px; box-shadow: var(--shadow-sm); position: relative;">
        <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 20px;">
          <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 20px;">
            <div style="position: relative; flex-shrink: 0;">
              <div style="width: 84px; height: 84px; border-radius: 50%; overflow: hidden; background: linear-gradient(135deg, var(--brand-primary), var(--brand-deep)); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 800; box-shadow: var(--shadow-md);">
                ${user.avatarUrl
                  ? `<img src="${user.avatarUrl}" alt="${user.name}" style="width:100%;height:100%;object-fit:cover;" />`
                  : initials}
              </div>
              <input type="file" id="avatar-file-input" accept="image/jpeg,image/png,image/webp" style="display: none;" />
              <button type="button" id="upload-avatar-btn" title="Upload profile picture (JPG/PNG/WebP up to 2 MB)" style="position: absolute; bottom: -4px; right: -4px; width: 32px; height: 32px; border-radius: 50%; background: var(--surface-white); border: 1.5px solid var(--brand-deep); color: var(--brand-deep); display: flex; align-items: center; justify-content: center; font-size: 0.85rem; box-shadow: var(--shadow-xs);">
                ${avatarProgress !== null ? `${avatarProgress}%` : '📷'}
              </button>
            </div>
            <div style="min-width: 0;">
              <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 4px;">
                <h1 style="font-size: clamp(1.45rem, 3vw, 1.85rem);">${user.name}</h1>
                <span class="badge badge-verified">✓ Verified Student</span>
              </div>
              <p style="font-size: 1.05rem; font-weight: 600; color: var(--brand-deep); margin-bottom: 2px;">
                ${user.title || 'College Student'}
              </p>
              <p style="font-size: 0.9rem; color: var(--text-secondary);">
                🎓 ${user.university || 'University'} · 📍 ${user.location || 'India'}
              </p>
            </div>
          </div>

          <!-- Edit Profile, Resume & Sign Out Actions -->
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

        <!-- Bio, Availability & Resume Upload -->
        <div class="profile-bio-grid" style="margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--border-subtle); display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
          <div>
            <h4 style="font-size: 0.95rem; margin-bottom: 6px;">About Me</h4>
            <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6; margin-bottom: 16px;">
              ${user.bio || 'Add a short bio to introduce yourself to student-friendly startups and employers.'}
            </p>

            <!-- Resume Upload Box -->
            <div style="background: var(--surface-subtle); border: 1px dashed rgba(111, 90, 168, 0.3); border-radius: var(--radius-md); padding: 14px 16px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
              <div>
                <div style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary);">
                  📄 Resume / CV
                </div>
                <div style="font-size: 0.8rem; color: var(--text-secondary);">
                  ${user.resumeName ? `Uploaded: ${user.resumeName}` : 'Upload PDF, DOC, or DOCX (max 5 MB)'}
                </div>
              </div>
              <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <input type="file" id="resume-file-input" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style="display: none;" />
                <button type="button" class="btn btn-secondary btn-sm" id="upload-resume-btn" ${resumeProgress !== null ? 'disabled' : ''}>
                  ${resumeProgress !== null ? `Uploading ${resumeProgress}%...` : (user.resumeUrl ? 'Replace Resume' : 'Upload Resume')}
                </button>
                ${user.resumeUrl ? `
                  <a href="${user.resumeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                    View Resume ↗
                  </a>
                ` : ''}
              </div>
            </div>
          </div>

          <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 16px;">
            <span style="font-size: 0.82rem; color: var(--text-secondary); font-weight: 600;">Work Availability</span>
            <div style="font-size: 0.92rem; font-weight: 700; color: var(--text-primary); margin: 4px 0;">
              ${user.availability || 'Flexible student hours'}
            </div>
            <span class="badge badge-pay" style="margin-top: 4px;">Rate: ${user.hourlyRate || '₹400 / hr'}</span>
          </div>
        </div>

        <!-- Verified Skill Badges -->
        <div style="margin-top: 24px;">
          <h4 style="font-size: 0.95rem; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;">
            <span>🎖</span> Verified Skill Badges (Earned from Courses &amp; Client Projects)
          </h4>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${verifiedSkills.length > 0
              ? verifiedSkills.map(b => `
                <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700; padding: 6px 14px; font-size: 0.88rem;">${b}</span>
              `).join('')
              : '<span style="font-size: 0.88rem; color: var(--text-secondary);">No badges earned yet. Complete courses in <a href="#learn" style="color: var(--brand-deep); font-weight: 700;">Learn & Skills</a> to unlock verified badges!</span>'}
          </div>
        </div>
      </div>

      <!-- Portfolio Section -->
      <div style="margin-bottom: 40px;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 20px;">
          <div>
            <h2 style="font-size: 1.6rem;">Student Portfolio &amp; Proof of Work</h2>
            <p style="color: var(--text-secondary); font-size: 0.95rem;">Real projects and uploaded documents showcasing practical skills.</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="add-project-btn-2">
            + Add Project
          </button>
        </div>

        ${portfolioProjects.length === 0 ? `
          <div class="empty-state" style="background: var(--surface-white); border-radius: var(--radius-xl); border: 1px solid var(--border-subtle); padding: 40px 20px;">
            <div class="empty-state-icon">📁</div>
            <h3>No portfolio projects yet</h3>
            <p>Add a project link or upload a PDF/image deliverable so employers can verify your skills.</p>
            <button type="button" class="btn btn-primary btn-sm" id="empty-add-project-btn">+ Add First Portfolio Piece</button>
          </div>
        ` : `
          <div class="card-grid" style="grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr));">
            ${portfolioProjects.map(proj => `
              <div class="job-card" style="margin: 0; padding: 22px;">
                <div style="height: 110px; border-radius: var(--radius-md); background: ${proj.coverColor || '#F0EBFA'}; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin-bottom: 16px;">
                  ${proj.coverEmoji || '🎨'}
                </div>

                <span class="badge badge-lavender" style="margin-bottom: 8px;">${proj.category}</span>
                <h3 style="font-size: 1.15rem; margin-bottom: 8px;">${proj.title}</h3>
                <p style="font-size: 0.88rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 16px;">
                  ${proj.description}
                </p>

                <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px;">
                  ${(proj.skills || []).map(s => `<span class="skill-tag match">${s}</span>`).join('')}
                </div>

                <div class="job-card-footer" style="padding-top: 12px; gap: 10px;">
                  ${proj.link ? `
                    <a href="${proj.link}" target="_blank" rel="noopener noreferrer" style="color: var(--brand-deep); font-weight: 700; font-size: 0.86rem; display: flex; align-items: center; gap: 4px;">
                      Live Link ↗
                    </a>
                  ` : ''}
                  ${proj.documentUrl ? `
                    <a href="${proj.documentUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--success); font-weight: 700; font-size: 0.86rem; display: flex; align-items: center; gap: 4px;">
                      📄 View Document ↗
                    </a>
                  ` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <!-- Employer Reviews Section -->
      <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 32px; box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
          <div>
            <h3 style="font-size: 1.3rem;">Employer Reviews &amp; Ratings</h3>
            <p style="font-size: 0.88rem; color: var(--text-secondary);">Feedback from verified gig employers on GigNest.</p>
          </div>
          <div style="display: flex; align-items: center; gap: 6px; font-size: 1.15rem; font-weight: 800; color: var(--brand-deep);">
            <span>★ ${reviews.length > 0 ? '4.9' : 'New'}</span>
            <span style="font-size: 0.85rem; font-weight: 500; color: var(--text-secondary);">(${reviews.length} reviews)</span>
          </div>
        </div>

        ${reviews.length === 0 ? `
          <p style="font-size: 0.9rem; color: var(--text-secondary);">Complete your first paid gig to receive verified employer reviews.</p>
        ` : `
          <div style="display: flex; flex-direction: column; gap: 16px;">
            ${reviews.map(rev => `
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
        `}
      </div>
    `;

    // Upload Avatar
    const avatarBtn = container.querySelector('#upload-avatar-btn');
    const avatarInput = container.querySelector('#avatar-file-input');
    if (avatarBtn && avatarInput) {
      avatarBtn.onclick = () => avatarInput.click();
      avatarInput.onchange = async () => {
        const file = avatarInput.files?.[0];
        if (!file) return;
        try {
          avatarProgress = 0;
          renderProfile();
          await appState.uploadStudentAvatar(file, pct => {
            avatarProgress = pct;
            const btn = container.querySelector('#upload-avatar-btn');
            if (btn) btn.textContent = `${pct}%`;
          });
          avatarProgress = null;
          showToast('Profile picture updated!', 'success');
          renderProfile();
        } catch (err) {
          avatarProgress = null;
          showToast(err?.message || 'Avatar upload failed', 'warning');
          renderProfile();
        }
      };
    }

    // Upload Resume
    const resumeBtn = container.querySelector('#upload-resume-btn');
    const resumeInput = container.querySelector('#resume-file-input');
    if (resumeBtn && resumeInput) {
      resumeBtn.onclick = () => resumeInput.click();
      resumeInput.onchange = async () => {
        const file = resumeInput.files?.[0];
        if (!file) return;
        try {
          resumeProgress = 0;
          renderProfile();
          await appState.uploadStudentResume(file, pct => {
            resumeProgress = pct;
            const btn = container.querySelector('#upload-resume-btn');
            if (btn) btn.textContent = `Uploading ${pct}%...`;
          });
          resumeProgress = null;
          showToast('Resume uploaded to Firebase Storage!', 'success');
          renderProfile();
        } catch (err) {
          resumeProgress = null;
          showToast(err?.message || 'Resume upload failed', 'warning');
          renderProfile();
        }
      };
    }

    // Edit Profile
    const editBtn = container.querySelector('#edit-profile-btn');
    if (editBtn) {
      editBtn.onclick = () => openEditProfileModal(user);
    }

    // Add Project
    [
      container.querySelector('#add-project-btn'),
      container.querySelector('#add-project-btn-2'),
      container.querySelector('#empty-add-project-btn')
    ].forEach(btn => {
      if (btn) btn.onclick = openAddProjectModal;
    });

    const signoutBtn = container.querySelector('#profile-signout-btn');
    if (signoutBtn) {
      signoutBtn.onclick = async () => {
        try {
          await appState.signOut();
          showToast('Signed out of GigNest', 'info');
        } catch (err) {
          showToast(err?.message || 'Sign out failed', 'warning');
        }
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
            <input type="text" id="edit-name" class="form-input" value="${user.name || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">Headline / Focus</label>
            <input type="text" id="edit-title" class="form-input" value="${user.title || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">College / University</label>
            <input type="text" id="edit-uni" class="form-input" value="${user.university || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">Location</label>
            <input type="text" id="edit-location" class="form-input" value="${user.location || ''}" />
          </div>
          <div class="form-group">
            <label class="form-label">Bio</label>
            <textarea id="edit-bio" class="form-textarea" rows="3">${user.bio || ''}</textarea>
          </div>
          <div class="form-grid-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div class="form-group">
              <label class="form-label">Availability</label>
              <input type="text" id="edit-avail" class="form-input" value="${user.availability || ''}" />
            </div>
            <div class="form-group">
              <label class="form-label">Hourly Rate</label>
              <input type="text" id="edit-rate" class="form-input" value="${user.hourlyRate || ''}" />
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" id="save-profile-btn">Save Changes</button>
        </div>
      </div>
    `;

    modal.querySelector('#edit-close').onclick = () => modal.remove();
    modal.querySelector('#save-profile-btn').onclick = async () => {
      const saveBtn = modal.querySelector('#save-profile-btn');
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving...';
      try {
        await appState.updateProfile({
          name: modal.querySelector('#edit-name').value.trim(),
          title: modal.querySelector('#edit-title').value.trim(),
          university: modal.querySelector('#edit-uni').value.trim(),
          location: modal.querySelector('#edit-location').value.trim(),
          bio: modal.querySelector('#edit-bio').value.trim(),
          availability: modal.querySelector('#edit-avail').value.trim(),
          hourlyRate: modal.querySelector('#edit-rate').value.trim()
        });
        showToast('Profile saved to Cloud Firestore!', 'success');
        modal.remove();
        renderProfile();
      } catch (err) {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Save Changes';
        showToast(err?.message || 'Failed to update profile', 'warning');
      }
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
            <label class="form-label">Live Link (Behance, Figma, GitHub, Notion)</label>
            <input type="url" id="new-proj-link" class="form-input" placeholder="https://..." />
          </div>
          <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label">Attach Portfolio Document (Optional PDF / Image up to 5 MB)</label>
            <input type="file" id="new-proj-file" class="form-input" accept=".pdf,image/jpeg,image/png,image/webp" />
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" id="save-new-proj-btn">Add to Portfolio 🚀</button>
        </div>
      </div>
    `;

    modal.querySelector('#proj-close').onclick = () => modal.remove();
    modal.querySelector('#save-new-proj-btn').onclick = async () => {
      const title = modal.querySelector('#new-proj-title').value.trim();
      const desc = modal.querySelector('#new-proj-desc').value.trim();
      if (!title) {
        showToast('Please enter a project title', 'warning');
        return;
      }

      const saveBtn = modal.querySelector('#save-new-proj-btn');
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving...';

      try {
        let documentUrl = '';
        let documentName = '';
        const file = modal.querySelector('#new-proj-file').files?.[0];
        if (file) {
          const uploaded = await appState.uploadPortfolioDoc(file, pct => {
            saveBtn.textContent = `Uploading ${pct}%...`;
          });
          documentUrl = uploaded.url;
          documentName = uploaded.name;
        }

        const skills = modal.querySelector('#new-proj-skills').value.split(',').map(s => s.trim()).filter(Boolean);
        await appState.addPortfolioProject({
          title,
          category: modal.querySelector('#new-proj-category').value,
          description: desc || 'Portfolio piece curated by student.',
          skills: skills.length ? skills : ['Creative Design'],
          link: modal.querySelector('#new-proj-link').value.trim(),
          documentUrl,
          documentName
        });

        showToast(`Added "${title}" to your portfolio!`, 'success');
        modal.remove();
        renderProfile();
      } catch (err) {
        saveBtn.disabled = false;
        saveBtn.textContent = 'Add to Portfolio 🚀';
        showToast(err?.message || 'Could not add portfolio project', 'warning');
      }
    };

    document.body.appendChild(modal);
  }

  renderProfile();
  return container;
}
