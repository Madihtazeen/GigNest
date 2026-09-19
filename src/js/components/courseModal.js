// Interactive Course Viewer & Skill Badge Earner Modal
import { appState } from '../state.js';
import { showToast } from './toast.js';

export function openCourseModal(course) {
  const existingModal = document.getElementById('course-modal-root');
  if (existingModal) {
    existingModal.remove();
  }

  const modalRoot = document.createElement('div');
  modalRoot.id = 'course-modal-root';
  modalRoot.className = 'modal-backdrop';

  let currentModuleIndex = 0;
  const modules = course.modules || [];
  const isCompleted = (course.defaultProgress || 0) >= 100;

  function renderModal() {
    modalRoot.innerHTML = `
      <div class="modal-container" style="max-width: 680px;">
        <div class="modal-header">
          <div>
            <span class="badge badge-lavender" style="margin-bottom: 4px;">${course.level} · ${course.duration}</span>
            <h3 class="modal-title">${course.title}</h3>
          </div>
          <button class="modal-close-btn" id="course-close-btn" aria-label="Close modal">✕</button>
        </div>

        <div class="modal-body">
          <!-- Video Mock Player -->
          <div style="background: linear-gradient(135deg, #29252F 0%, #403949 100%); border-radius: var(--radius-lg); height: 220px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #fff; margin-bottom: 24px; position: relative; overflow: hidden; box-shadow: var(--shadow-md);">
            <div style="width: 58px; height: 58px; border-radius: 50%; background: var(--brand-primary); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform var(--transition-fast);" id="play-video-btn">
              <span style="font-size: 1.6rem; margin-left: 4px;">▶</span>
            </div>
            <p style="margin-top: 14px; font-weight: 600; font-size: 0.95rem;">Module: ${modules[currentModuleIndex]?.title || 'Practical Student Lesson'}</p>
            <span style="font-size: 0.8rem; color: #D8D2DE;">HD Interactive Student Workshop · Duration: ${modules[currentModuleIndex]?.duration || '20 mins'}</span>
          </div>

          <!-- Description & Unlocked Skill Badge -->
          <div style="background: var(--surface-subtle); padding: 16px 20px; border-radius: var(--radius-md); margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between;">
            <div>
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 2px;">Skill Badge Awarded Upon Completion:</p>
              <div style="display: flex; align-items: center; gap: 8px;">
                <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 800; font-size: 0.95rem;">
                  🎖 ${course.badgeUnlocked}
                </span>
                <span style="font-size: 0.82rem; color: var(--text-secondary);">(Verifiable on your student profile)</span>
              </div>
            </div>
            ${isCompleted ? '<span class="badge badge-success" style="font-size: 0.85rem;">✓ Unlocked</span>' : ''}
          </div>

          <!-- Course Modules Syllabus -->
          <h4 style="margin-bottom: 12px; font-size: 1.05rem;">Curriculum Lessons</h4>
          <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px;">
            ${modules.map((m, idx) => `
              <div class="module-item" data-index="${idx}" style="display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border: 1px solid ${idx === currentModuleIndex ? 'var(--brand-deep)' : 'var(--border-subtle)'}; background: ${idx === currentModuleIndex ? 'var(--brand-soft)' : 'var(--surface-white)'}; border-radius: var(--radius-md); cursor: pointer; transition: all var(--transition-fast);">
                <div style="display: flex; align-items: center; gap: 12px;">
                  <span style="width: 24px; height: 24px; border-radius: 50%; background: ${m.completed ? 'var(--success)' : 'rgba(111,90,168,0.15)'}; color: ${m.completed ? '#fff' : 'var(--brand-deep)'}; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700;">
                    ${m.completed ? '✓' : idx + 1}
                  </span>
                  <span style="font-size: 0.92rem; font-weight: ${idx === currentModuleIndex ? '700' : '500'}; color: var(--text-primary);">${m.title}</span>
                </div>
                <span style="font-size: 0.82rem; color: var(--text-secondary);">${m.duration}</span>
              </div>
            `).join('')}
          </div>

          <!-- Quick Practice Exercise Check -->
          <div style="border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 18px; background: #FFFCFA;">
            <h5 style="margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
              <span>💡</span> Hands-On Practice Checklist
            </h5>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 12px;">
              Complete the interactive exercise in your canvas and mark as done to earn your verified badge.
            </p>
            <label style="display: flex; align-items: center; gap: 10px; font-size: 0.9rem; cursor: pointer; user-select: none;">
              <input type="checkbox" id="practice-check" ${isCompleted ? 'checked disabled' : ''} style="width: 18px; height: 18px; accent-color: var(--brand-deep);" />
              <span>I have designed the assignment and exported my deliverable file.</span>
            </label>
          </div>
        </div>

        <div class="modal-footer" style="justify-content: space-between;">
          <button class="btn btn-ghost" id="browse-matching-jobs-btn">
            View Jobs for ${course.badgeUnlocked?.replace(' ✓', '')} →
          </button>
          <button class="btn btn-primary" id="complete-course-btn" ${isCompleted ? 'disabled' : ''}>
            ${isCompleted ? '✓ Course Completed & Badge Earned' : 'Complete & Unlock Skill Badge 🎉'}
          </button>
        </div>
      </div>
    `;

    // Events
    modalRoot.querySelector('#course-close-btn').onclick = () => modalRoot.remove();

    const moduleItems = modalRoot.querySelectorAll('.module-item');
    moduleItems.forEach(item => {
      item.onclick = () => {
        currentModuleIndex = parseInt(item.dataset.index);
        renderModal();
      };
    });

    const playBtn = modalRoot.querySelector('#play-video-btn');
    if (playBtn) {
      playBtn.onclick = () => {
        showToast('Playing interactive lesson session...', 'info');
      };
    }

    const completeBtn = modalRoot.querySelector('#complete-course-btn');
    if (completeBtn && !isCompleted) {
      completeBtn.onclick = () => {
        appState.completeCourse(course.id);
        showToast(`🎉 Congrats! You earned the "${course.badgeUnlocked}" badge!`, 'success');
        modalRoot.remove();
      };
    }

    const browseJobsBtn = modalRoot.querySelector('#browse-matching-jobs-btn');
    if (browseJobsBtn) {
      browseJobsBtn.onclick = () => {
        modalRoot.remove();
        window.location.hash = `#jobs?category=${course.category.toLowerCase()}`;
      };
    }
  }

  renderModal();
  document.body.appendChild(modalRoot);
}

window.openCourseModal = openCourseModal;
