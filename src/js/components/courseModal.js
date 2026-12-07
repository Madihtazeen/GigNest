// Interactive Course Viewer, YouTube & Free Learning Resources Modal
import { appState } from '../state.js';
import { showToast } from './toast.js';

export function openCourseModal(course, focusSection = '') {
  const existingModal = document.getElementById('course-modal-root');
  if (existingModal) {
    existingModal.remove();
  }

  const modalRoot = document.createElement('div');
  modalRoot.id = 'course-modal-root';
  modalRoot.className = 'modal-backdrop';

  let currentModuleIndex = 0;

  function renderModal() {
    const liveCourse = appState.getCourseById(course.id) || course;
    const modules = liveCourse.modules || [];
    const videoTutorials = liveCourse.videoTutorials || [];
    const freeResources = liveCourse.freeResources || [];
    const activeModule = modules[currentModuleIndex] || {};
    const isCompleted = (liveCourse.defaultProgress || 0) >= 100;
    const activeVideoUrl = activeModule.videoUrl || videoTutorials[0]?.url || 'https://www.youtube.com';

    modalRoot.innerHTML = `
      <div class="modal-container" style="max-width: 720px;">
        <div class="modal-header">
          <div>
            <span class="badge badge-lavender" style="margin-bottom: 4px;">${liveCourse.level} · ${liveCourse.duration} · ${liveCourse.defaultProgress || 0}% Complete</span>
            <h3 class="modal-title">${liveCourse.title}</h3>
          </div>
          <button class="modal-close-btn" id="course-close-btn" aria-label="Close modal">✕</button>
        </div>

        <div class="modal-body">
          <!-- Interactive Lesson & YouTube Launcher -->
          <div style="background: linear-gradient(135deg, #29252F 0%, #433955 100%); border-radius: var(--radius-lg); padding: 24px 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #fff; margin-bottom: 24px; position: relative; overflow: hidden; box-shadow: var(--shadow-md);">
            <span class="badge" style="background: rgba(255,255,255,0.14); color: #F0EBFA; margin-bottom: 12px;">
              Lesson ${currentModuleIndex + 1} of ${modules.length || 1} · ${activeModule.duration || '20 mins'}
            </span>
            <a href="${activeVideoUrl}" target="_blank" rel="noopener noreferrer" id="play-video-btn" style="width: 58px; height: 58px; border-radius: 50%; background: #FF0000; color: #fff; display: flex; align-items: center; justify-content: center; text-decoration: none; box-shadow: 0 6px 20px rgba(255, 0, 0, 0.35); transition: transform var(--transition-fast);" title="Watch lesson tutorial on YouTube">
              <span style="font-size: 1.5rem; margin-left: 4px;">▶</span>
            </a>
            <p style="margin-top: 14px; font-weight: 700; font-size: 1rem; color: #fff;">${activeModule.title || 'Practical Student Lesson'}</p>
            ${activeModule.notes ? `
              <p style="font-size: 0.85rem; color: #E2DCEB; max-width: 520px; margin: 6px auto 14px auto; line-height: 1.5;">
                ${activeModule.notes}
              </p>
            ` : ''}
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 4px;">
              <a href="${activeVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="background: #FF0000; box-shadow: none;">
                Watch Lesson on YouTube ↗
              </a>
              ${activeModule.id ? `
                <button type="button" class="btn btn-secondary btn-sm" id="toggle-active-module-btn" style="background: rgba(255,255,255,0.16); color: #fff;">
                  ${activeModule.completed ? '✓ Marked Done' : 'Mark Lesson Complete'}
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Description & Unlocked Skill Badge -->
          <div style="background: var(--surface-subtle); padding: 16px 18px; border-radius: var(--radius-md); margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
            <div>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 4px;">Skill Badge Awarded Upon Completion:</p>
              <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 8px;">
                <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 800; font-size: 0.92rem;">
                  🎖 ${liveCourse.badgeUnlocked}
                </span>
                <span style="font-size: 0.82rem; color: var(--text-secondary);">(Verifiable on your student profile)</span>
              </div>
            </div>
            ${isCompleted ? '<span class="badge badge-success" style="font-size: 0.85rem;">✓ Unlocked</span>' : ''}
          </div>

          <!-- Course Modules Syllabus -->
          <h4 style="margin-bottom: 12px; font-size: 1.05rem;">Curriculum Lessons (Click to switch)</h4>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 26px;">
            ${modules.map((m, idx) => `
              <div class="module-item" data-index="${idx}" style="display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 12px 14px; border: 1px solid ${idx === currentModuleIndex ? 'var(--brand-deep)' : 'var(--border-subtle)'}; background: ${idx === currentModuleIndex ? 'var(--brand-soft)' : 'var(--surface-white)'}; border-radius: var(--radius-md); cursor: pointer; transition: all var(--transition-fast);">
                <div style="display: flex; align-items: center; gap: 10px; min-width: 0;">
                  <button type="button" class="module-check-btn" data-module-id="${m.id}" title="Toggle completion" style="width: 24px; height: 24px; border-radius: 50%; flex-shrink: 0; background: ${m.completed ? 'var(--success)' : 'rgba(111,90,168,0.15)'}; color: ${m.completed ? '#fff' : 'var(--brand-deep)'}; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700;">
                    ${m.completed ? '✓' : idx + 1}
                  </button>
                  <span style="font-size: 0.9rem; font-weight: ${idx === currentModuleIndex ? '700' : '500'}; color: var(--text-primary);">${m.title}</span>
                </div>
                <span style="font-size: 0.8rem; color: var(--text-secondary); white-space: nowrap; flex-shrink: 0;">${m.duration}</span>
              </div>
            `).join('')}
          </div>

          <!-- YouTube Videos & Playlists Section -->
          ${videoTutorials.length > 0 ? `
            <div id="course-youtube-section" style="margin-bottom: 26px;">
              <h4 style="margin-bottom: 12px; font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
                <span>📺</span> Free YouTube Videos &amp; Playlists
              </h4>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                ${videoTutorials.map(vid => `
                  <a href="${vid.url}" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); background: #FFFCFA; text-decoration: none; transition: border-color var(--transition-fast), background var(--transition-fast);">
                    <div style="display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1;">
                      <span style="width: 36px; height: 36px; border-radius: var(--radius-sm); background: #FFEBEE; color: #D32F2F; display: flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0;">▶</span>
                      <div style="min-width: 0;">
                        <div style="font-size: 0.92rem; font-weight: 700; color: var(--text-primary);">${vid.title}</div>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">${vid.channel} · ${vid.duration}</div>
                      </div>
                    </div>
                    <span class="badge" style="background: #FFEBEE; color: #C62828; font-weight: 700;">${vid.type} ↗</span>
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Free Learning Resources & Platforms Section -->
          ${freeResources.length > 0 ? `
            <div id="course-resources-section" style="margin-bottom: 24px;">
              <h4 style="margin-bottom: 12px; font-size: 1.05rem; display: flex; align-items: center; gap: 8px;">
                <span>📚</span> Other Free Learning Resources &amp; Tools
              </h4>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 12px;">
                ${freeResources.map(res => `
                  <a href="${res.url}" target="_blank" rel="noopener noreferrer" style="display: flex; flex-direction: column; justify-content: space-between; padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); background: var(--surface-white); text-decoration: none;">
                    <div>
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
                        <span style="font-size: 0.78rem; font-weight: 700; color: var(--brand-deep);">${res.provider}</span>
                        <span class="badge badge-nude" style="font-size: 0.72rem;">${res.type}</span>
                      </div>
                      <div style="font-size: 0.92rem; font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">${res.title}</div>
                      <p style="font-size: 0.82rem; color: var(--text-secondary); line-height: 1.45; margin-bottom: 10px;">${res.description}</p>
                    </div>
                    <span style="font-size: 0.82rem; font-weight: 700; color: var(--brand-deep);">Open Free Resource ↗</span>
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Quick Practice Exercise Check -->
          <div style="border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 18px; background: #FFFCFA;">
            <h5 style="margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
              <span>💡</span> Hands-On Practice Checklist
            </h5>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 12px;">
              Watch the free tutorials above, complete the practice deliverable, and mark done to earn your verified badge.
            </p>
            <label style="display: flex; align-items: center; gap: 10px; font-size: 0.9rem; cursor: pointer; user-select: none;">
              <input type="checkbox" id="practice-check" ${isCompleted ? 'checked disabled' : ''} style="width: 18px; height: 18px; accent-color: var(--brand-deep); flex-shrink: 0;" />
              <span>I have completed the lessons and built my practice deliverable.</span>
            </label>
          </div>
        </div>

        <div class="modal-footer" style="justify-content: space-between;">
          <button class="btn btn-ghost" id="browse-matching-jobs-btn">
            View Jobs for ${liveCourse.badgeUnlocked?.replace(' ✓', '')} →
          </button>
          <button class="btn btn-primary" id="complete-course-btn" ${isCompleted ? 'disabled' : ''}>
            ${isCompleted ? '✓ Course Completed & Badge Earned' : 'Complete & Unlock Skill Badge 🎉'}
          </button>
        </div>
      </div>
    `;

    // Events
    modalRoot.querySelector('#course-close-btn').onclick = () => modalRoot.remove();

    modalRoot.querySelectorAll('.module-item').forEach(item => {
      item.onclick = (e) => {
        if (e.target.closest('.module-check-btn')) return;
        currentModuleIndex = parseInt(item.dataset.index, 10);
        renderModal();
      };
    });

    modalRoot.querySelectorAll('.module-check-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        appState.toggleCourseModule(liveCourse.id, btn.dataset.moduleId);
        renderModal();
      };
    });

    const toggleActiveBtn = modalRoot.querySelector('#toggle-active-module-btn');
    if (toggleActiveBtn && activeModule.id) {
      toggleActiveBtn.onclick = () => {
        const updated = appState.toggleCourseModule(liveCourse.id, activeModule.id);
        if (updated && activeModule.completed === false) {
          showToast('Lesson marked complete!', 'success');
        }
        renderModal();
      };
    }

    const completeBtn = modalRoot.querySelector('#complete-course-btn');
    if (completeBtn && !isCompleted) {
      completeBtn.onclick = () => {
        appState.completeCourse(liveCourse.id);
        showToast(`🎉 Congrats! You earned the "${liveCourse.badgeUnlocked}" badge!`, 'success');
        modalRoot.remove();
      };
    }

    const browseJobsBtn = modalRoot.querySelector('#browse-matching-jobs-btn');
    if (browseJobsBtn) {
      browseJobsBtn.onclick = () => {
        modalRoot.remove();
        window.location.hash = `#jobs?category=${encodeURIComponent(liveCourse.category.toLowerCase())}`;
      };
    }
  }

  renderModal();
  document.body.appendChild(modalRoot);

  if (focusSection === 'youtube') {
    const ytSec = modalRoot.querySelector('#course-youtube-section');
    if (ytSec) ytSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (focusSection === 'resources') {
    const resSec = modalRoot.querySelector('#course-resources-section');
    if (resSec) resSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

window.openCourseModal = openCourseModal;
