// Reusable Course Card Component with Direct Clickable Source Links
export function renderCourseCard(course) {
  const card = document.createElement('div');
  card.className = 'course-card';

  const progress = course.defaultProgress || 0;
  const isStarted = progress > 0;
  const isCompleted = progress >= 100;
  const videoTutorials = course.videoTutorials || [];
  const freeResources = course.freeResources || [];
  const directLinks = [
    ...videoTutorials.slice(0, 2).map(v => ({
      title: v.title,
      subtitle: `${v.channel} · ${v.type}`,
      url: v.url,
      kind: 'youtube'
    })),
    ...freeResources.slice(0, 2).map(r => ({
      title: r.title,
      subtitle: `${r.provider} · ${r.type}`,
      url: r.url,
      kind: 'resource'
    }))
  ];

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

        ${(videoTutorials.length > 0 || freeResources.length > 0) ? `
          <div class="course-sources-box">
            <div class="course-sources-header">
              <span>Learning Material &amp; Sources</span>
              <div style="display: flex; gap: 6px; flex-wrap: wrap;">
                ${videoTutorials.length > 0 ? `
                  <button type="button" class="course-source-pill youtube-pill open-course-section-btn" data-section="youtube" title="View all YouTube videos & playlists">
                    📺 ${videoTutorials.length} YouTube
                  </button>
                ` : ''}
                ${freeResources.length > 0 ? `
                  <button type="button" class="course-source-pill resource-pill open-course-section-btn" data-section="resources" title="View all free resources">
                    📚 ${freeResources.length} Free
                  </button>
                ` : ''}
              </div>
            </div>

            <div class="course-direct-links">
              ${directLinks.map(item => `
                <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="course-source-link ${item.kind === 'youtube' ? 'is-youtube' : 'is-resource'}">
                  <span class="course-source-icon">${item.kind === 'youtube' ? '▶' : '📖'}</span>
                  <span class="course-source-text">
                    <span class="course-source-title">${item.title}</span>
                    <span class="course-source-sub">${item.subtitle}</span>
                  </span>
                  <span class="course-source-arrow">↗</span>
                </a>
              `).join('')}
            </div>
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
          ${isCompleted ? 'Review All Materials' : isStarted ? 'All Videos & Lessons →' : 'Start Course & All Sources →'}
        </button>
      </div>
    </div>
  `;

  card.querySelector('.start-course-btn').addEventListener('click', () => {
    if (window.openCourseModal) {
      window.openCourseModal(course);
    }
  });

  card.querySelectorAll('.open-course-section-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.openCourseModal) {
        window.openCourseModal(course, btn.dataset.section);
      }
    });
  });

  return card;
}
