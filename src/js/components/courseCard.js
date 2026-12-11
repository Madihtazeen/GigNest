// Reusable Compact Course Card Component (navigates to Course Details)
export function renderCourseCard(course) {
  const card = document.createElement('div');
  card.className = 'course-card';

  const progress = course.defaultProgress || 0;
  const isStarted = progress > 0;
  const isCompleted = progress >= 100;
  const lessonCount = (course.modules || []).length;
  const videoCount = (course.videoTutorials || []).length;

  card.innerHTML = `
    <div class="course-banner" style="background: ${course.bgGradient || 'var(--brand-soft)'}; cursor: pointer;">
      <div class="course-banner-icon">${course.icon}</div>
      <div style="position: absolute; top: 12px; right: 12px;">
        <span class="badge badge-lavender" style="background: rgba(139, 18, 18, 0.85); font-weight: 700;">★ ${course.rating}</span>
      </div>
    </div>

    <div class="course-body">
      <div>
        <div class="course-meta-tags">
          <span class="badge badge-nude">${course.level}</span>
          <span class="badge badge-lavender">⏱ ${course.duration}</span>
          ${course.badgeUnlocked ? `<span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">🎖 ${course.badgeUnlocked}</span>` : ''}
        </div>

        <h3 class="course-title course-title-link" style="cursor: pointer;">${course.title}</h3>
        <p class="course-description">${course.description}</p>
      </div>

      <div>
        <div style="display: flex; align-items: center; gap: 10px; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 12px;">
          <span>📖 ${lessonCount} Lessons</span>
          <span>•</span>
          <span>📺 ${videoCount} Videos &amp; Sources</span>
        </div>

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

        <a href="#course/${course.id}" class="btn ${isCompleted ? 'btn-secondary' : isStarted ? 'btn-primary' : 'btn-outline'} btn-sm start-course-btn" style="width: 100%;">
          ${isCompleted ? 'Review Course Details →' : 'All Videos & Lessons →'}
        </a>
      </div>
    </div>
  `;

  const goToCourseDetails = () => {
    window.location.hash = `#course/${course.id}`;
  };

  card.querySelector('.course-banner').addEventListener('click', goToCourseDetails);
  card.querySelector('.course-title-link').addEventListener('click', goToCourseDetails);

  return card;
}
