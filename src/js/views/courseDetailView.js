// Dedicated Course Details View (Syllabus, YouTube Videos, Playlists & Free Resources)
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderCourseDetailView(courseId) {
  const container = document.createElement('div');
  container.className = 'course-detail-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  let currentModuleIndex = 0;

  function renderDetails() {
    const course = appState.getCourseById(courseId) || appState.getCourses()[0];
    if (!course) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📚</div>
          <h3>Course not found</h3>
          <a href="#learn" class="btn btn-primary btn-sm">Back to All Courses</a>
        </div>
      `;
      return;
    }

    const modules = course.modules || [];
    const videoTutorials = course.videoTutorials || [];
    const freeResources = course.freeResources || [];
    const activeModule = modules[currentModuleIndex] || {};
    const progress = course.defaultProgress || 0;
    const isCompleted = progress >= 100;
    const activeVideoUrl = activeModule.videoUrl || videoTutorials[0]?.url || 'https://www.youtube.com';

    container.innerHTML = `
      <!-- Back to courses link -->
      <div style="margin-bottom: 24px;">
        <a href="#learn" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.9rem; font-weight: 600; color: var(--text-secondary);">
          ← Back to all courses
        </a>
      </div>

      <!-- Main 2-Column Responsive Layout -->
      <div class="job-detail-layout" style="display: grid; grid-template-columns: 1fr 340px; gap: 36px; align-items: flex-start;">
        <!-- Left Column: Full Course Details, Syllabus & Learning Material -->
        <div style="min-width: 0;">
          <!-- Course Header Banner -->
          <div class="job-detail-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 32px; margin-bottom: 28px; box-shadow: var(--shadow-sm);">
            <div style="display: flex; align-items: flex-start; flex-wrap: wrap; gap: 20px; margin-bottom: 20px;">
              <div style="width: 72px; height: 72px; border-radius: var(--radius-lg); background: ${course.bgGradient || 'var(--brand-soft)'}; display: flex; align-items: center; justify-content: center; font-size: 2.4rem; flex-shrink: 0;">
                ${course.icon}
              </div>
              <div style="flex: 1; min-width: 220px;">
                <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
                  <span class="badge badge-nude">${course.level}</span>
                  <span class="badge badge-lavender">⏱ ${course.duration}</span>
                  <span class="badge badge-lavender">★ ${course.rating} (${course.reviewCount || 120} reviews)</span>
                  <span class="badge" style="background: #EDE7F6; color: #5E35B1; font-weight: 700;">🎖 ${course.badgeUnlocked}</span>
                </div>
                <h1 style="font-size: clamp(1.55rem, 3vw, 2.1rem); margin-bottom: 10px;">${course.title}</h1>
                <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.6;">
                  ${course.description}
                </p>
              </div>
            </div>

            ${(course.skillsLearned || []).length > 0 ? `
              <div style="display: flex; flex-wrap: wrap; gap: 6px; padding-top: 16px; border-top: 1px solid var(--border-subtle);">
                ${course.skillsLearned.map(sk => `<span class="skill-tag match">✓ ${sk}</span>`).join('')}
              </div>
            ` : ''}
          </div>

          <!-- Active Lesson & YouTube Player Launcher -->
          <div style="background: linear-gradient(135deg, #29252F 0%, #433955 100%); border-radius: var(--radius-xl); padding: 28px 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; color: #fff; margin-bottom: 28px; box-shadow: var(--shadow-md);">
            <span class="badge" style="background: rgba(255,255,255,0.14); color: #F0EBFA; margin-bottom: 12px;">
              Lesson ${currentModuleIndex + 1} of ${modules.length || 1} · ${activeModule.duration || '20 mins'}
            </span>
            <a href="${activeVideoUrl}" target="_blank" rel="noopener noreferrer" style="width: 62px; height: 62px; border-radius: 50%; background: #FF0000; color: #fff; display: flex; align-items: center; justify-content: center; text-decoration: none; box-shadow: 0 6px 20px rgba(255, 0, 0, 0.35);" title="Watch lesson tutorial on YouTube">
              <span style="font-size: 1.6rem; margin-left: 4px;">▶</span>
            </a>
            <h3 style="margin-top: 14px; font-size: 1.2rem; color: #fff;">${activeModule.title || 'Practical Student Lesson'}</h3>
            ${activeModule.notes ? `
              <p style="font-size: 0.9rem; color: #E2DCEB; max-width: 560px; margin: 8px auto 16px auto; line-height: 1.55;">
                ${activeModule.notes}
              </p>
            ` : ''}
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 4px;">
              <a href="${activeVideoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="background: #FF0000; box-shadow: none;">
                Watch Lesson on YouTube ↗
              </a>
              ${activeModule.id ? `
                <button type="button" class="btn btn-secondary btn-sm" id="detail-toggle-active-module" style="background: rgba(255,255,255,0.16); color: #fff;">
                  ${activeModule.completed ? '✓ Marked Complete' : 'Mark Lesson Complete'}
                </button>
              ` : ''}
            </div>
          </div>

          <!-- Course Syllabus / Curriculum Lessons -->
          <div class="job-detail-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px; margin-bottom: 28px; box-shadow: var(--shadow-sm);">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 16px;">
              <h2 style="font-size: 1.3rem;">Course Syllabus &amp; Lessons</h2>
              <span class="badge badge-lavender">${modules.filter(m => m.completed).length} / ${modules.length} Completed</span>
            </div>

            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${modules.map((m, idx) => `
                <div class="course-detail-module" data-index="${idx}" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 14px 16px; border: 1px solid ${idx === currentModuleIndex ? 'var(--brand-deep)' : 'var(--border-subtle)'}; background: ${idx === currentModuleIndex ? 'var(--brand-soft)' : 'var(--surface-white)'}; border-radius: var(--radius-md); cursor: pointer; transition: all var(--transition-fast);">
                  <div style="display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1;">
                    <button type="button" class="detail-module-check" data-module-id="${m.id}" title="Toggle completion" style="width: 26px; height: 26px; border-radius: 50%; flex-shrink: 0; background: ${m.completed ? 'var(--success)' : 'rgba(111,90,168,0.15)'}; color: ${m.completed ? '#fff' : 'var(--brand-deep)'}; display: flex; align-items: center; justify-content: center; font-size: 0.78rem; font-weight: 700;">
                      ${m.completed ? '✓' : idx + 1}
                    </button>
                    <div style="min-width: 0;">
                      <div style="font-size: 0.95rem; font-weight: ${idx === currentModuleIndex ? '700' : '600'}; color: var(--text-primary);">${m.title}</div>
                      ${m.notes ? `<div style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 2px;">${m.notes}</div>` : ''}
                    </div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 10px; flex-shrink: 0;">
                    <span style="font-size: 0.82rem; color: var(--text-secondary);">${m.duration}</span>
                    ${m.videoUrl ? `
                      <a href="${m.videoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm detail-module-video-link" style="padding: 4px 10px; font-size: 0.76rem;">
                        ▶ Watch ↗
                      </a>
                    ` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Free YouTube Videos & Playlists -->
          ${videoTutorials.length > 0 ? `
            <div class="job-detail-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px; margin-bottom: 28px; box-shadow: var(--shadow-sm);">
              <h2 style="font-size: 1.3rem; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span>📺</span> Free YouTube Videos &amp; Playlists
              </h2>
              <div style="display: flex; flex-direction: column; gap: 10px;">
                ${videoTutorials.map(vid => `
                  <a href="${vid.url}" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); background: #FFFCFA; text-decoration: none;">
                    <div style="display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1;">
                      <span style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: #FFEBEE; color: #D32F2F; display: flex; align-items: center; justify-content: center; font-weight: 800; flex-shrink: 0;">▶</span>
                      <div style="min-width: 0;">
                        <div style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary);">${vid.title}</div>
                        <div style="font-size: 0.82rem; color: var(--text-secondary);">${vid.channel} · ${vid.duration}</div>
                      </div>
                    </div>
                    <span class="badge" style="background: #FFEBEE; color: #C62828; font-weight: 700;">${vid.type} ↗</span>
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Other Free Learning Resources -->
          ${freeResources.length > 0 ? `
            <div class="job-detail-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-sm);">
              <h2 style="font-size: 1.3rem; margin-bottom: 14px; display: flex; align-items: center; gap: 8px;">
                <span>📚</span> Free Learning Resources &amp; Guides
              </h2>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 14px;">
                ${freeResources.map(res => `
                  <a href="${res.url}" target="_blank" rel="noopener noreferrer" style="display: flex; flex-direction: column; justify-content: space-between; padding: 16px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); background: var(--surface-subtle); text-decoration: none;">
                    <div>
                      <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px;">
                        <span style="font-size: 0.78rem; font-weight: 700; color: var(--brand-deep);">${res.provider}</span>
                        <span class="badge badge-nude" style="font-size: 0.72rem;">${res.type}</span>
                      </div>
                      <div style="font-size: 0.95rem; font-weight: 700; color: var(--text-primary); margin-bottom: 6px;">${res.title}</div>
                      <p style="font-size: 0.84rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 10px;">${res.description}</p>
                    </div>
                    <span style="font-size: 0.84rem; font-weight: 700; color: var(--brand-deep);">Open Free Resource ↗</span>
                  </a>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>

        <!-- Right Sticky Sidebar: Progress & Badge Actions -->
        <aside class="job-detail-sidebar" style="position: sticky; top: 96px;">
          <div style="background: var(--surface-white); border: 1.5px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 26px; box-shadow: var(--shadow-md);">
            <div style="margin-bottom: 18px;">
              <span style="font-size: 0.84rem; color: var(--text-secondary); font-weight: 600;">Course Progress</span>
              <div style="font-size: 1.8rem; font-weight: 800; color: var(--brand-deep); margin: 4px 0 8px 0;">
                ${progress}% Complete
              </div>
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width: ${progress}%;"></div>
              </div>
            </div>

            <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px; font-size: 0.88rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 8px;">
              <div style="display: flex; justify-content: space-between;">
                <span>Total Lessons:</span>
                <strong style="color: var(--text-primary);">${modules.length} modules</strong>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>YouTube Sources:</span>
                <strong style="color: var(--text-primary);">${videoTutorials.length} playlists/videos</strong>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Free Guides:</span>
                <strong style="color: var(--text-primary);">${freeResources.length} resources</strong>
              </div>
              <div style="display: flex; justify-content: space-between;">
                <span>Badge Unlocked:</span>
                <strong style="color: #5E35B1;">${course.badgeUnlocked}</strong>
              </div>
            </div>

            <button class="btn btn-primary btn-lg" id="detail-complete-course-btn" style="width: 100%; margin-bottom: 12px;" ${isCompleted ? 'disabled' : ''}>
              ${isCompleted ? '✓ Course Completed & Badge Earned' : 'Complete & Unlock Badge 🎉'}
            </button>

            <a href="#jobs?category=${encodeURIComponent(course.category.toLowerCase())}" class="btn btn-outline" style="width: 100%;">
              View Matching Jobs →
            </a>
          </div>
        </aside>
      </div>
    `;

    // Bind module clicks
    container.querySelectorAll('.course-detail-module').forEach(item => {
      item.onclick = (e) => {
        if (e.target.closest('.detail-module-check') || e.target.closest('.detail-module-video-link')) return;
        currentModuleIndex = parseInt(item.dataset.index, 10);
        renderDetails();
      };
    });

    container.querySelectorAll('.detail-module-check').forEach(btn => {
      btn.onclick = async e => {
        e.stopPropagation();
        try {
          await appState.toggleCourseModule(course.id, btn.dataset.moduleId);
          renderDetails();
        } catch (err) {
          showToast(err?.message || 'Failed to save progress', 'warning');
        }
      };
    });

    const toggleActiveBtn = container.querySelector('#detail-toggle-active-module');
    if (toggleActiveBtn && activeModule.id) {
      toggleActiveBtn.onclick = async () => {
        const wasDone = activeModule.completed;
        try {
          await appState.toggleCourseModule(course.id, activeModule.id);
          if (!wasDone) showToast('Lesson marked complete!', 'success');
          renderDetails();
        } catch (err) {
          showToast(err?.message || 'Failed to save progress', 'warning');
        }
      };
    }

    const completeBtn = container.querySelector('#detail-complete-course-btn');
    if (completeBtn && !isCompleted) {
      completeBtn.onclick = async () => {
        try {
          await appState.completeCourse(course.id);
          showToast(`🎉 Congrats! You earned the "${course.badgeUnlocked}" badge!`, 'success');
          renderDetails();
        } catch (err) {
          showToast(err?.message || 'Could not save course completion', 'warning');
        }
      };
    }
  }

  renderDetails();
  return container;
}
