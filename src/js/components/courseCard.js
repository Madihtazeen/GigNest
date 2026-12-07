// Reusable Course Card Component
import { appState } from '../state.js';

export function renderCourseCard(course) {
  const card = document.createElement('div');
  card.className = 'course-card';

  const progress = course.defaultProgress || 0;
  const isStarted = progress > 0;
  const isCompleted = progress >= 100;
  const videoCount = (course.videoTutorials || []).length;
  const resourceCount = (course.freeResources || []).length;

  card.innerHTML = `
    <div class="course-banner" style="background: ${course.bgGradient || 'var(--brand-soft)'};">
      <div class="course-banner-icon">${course.icon}</div>
      <div style="position: absolute; top: 12px; right: 12px;">
        <span class="badge badge-lavender" style="background: rgba(255,255,255,0.85); font-weight: 700;">★ ${course.rating}</span>
      </div>
    </div>

    <div class="course-body">
      <div>
        <div class="course-meta-tags">
          <span class="badge badge-nude">${course.level}</span>
          <span class="badge badge-lavender">⏱ ${course.duration}</span>
          ${course.badgeUnlocked ? `<span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">🎖 ${course.badgeUnlocked}</span>` : ''}
        </div>

        <h3 class="course-title">${course.title}</h3>
        <p class="course-description">${course.description}</p>

        ${(videoCount > 0 || resourceCount > 0) ? `
          <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px;">
            ${videoCount > 0 ? `<span class="skill-tag match">📺 ${videoCount} YouTube Guides</span>` : ''}
            ${resourceCount > 0 ? `<span class="skill-tag">📚 ${resourceCount} Free Resources</span>` : ''}
          </div>
        ` : ''}
      </div>

      <div>
        ${isStarted ? `
          <div class="progress-container">
            <div class="progress-header">
              <span>${isCompleted ? '✓ Completed' : 'Progress'}</span>
              <span>${progress}%</span>
            </div>
            <div class="progress-bar-bg">
              <div class="progress-bar-fill" style="width: ${progress}%;"></div>
            </div>
          </div>
        ` : ''}

        <button class="btn ${isCompleted ? 'btn-secondary' : isStarted ? 'btn-primary' : 'btn-outline'} btn-sm start-course-btn" style="width: 100%;">
          ${isCompleted ? 'Review Material' : isStarted ? 'Continue Learning →' : 'Start Free Course →'}
        </button>
      </div>
    </div>
  `;

  card.querySelector('.start-course-btn').addEventListener('click', () => {
    if (window.openCourseModal) {
      window.openCourseModal(course);
    }
  });

  return card;
}
