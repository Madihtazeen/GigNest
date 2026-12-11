// Detailed Job Opportunity Page with Skill Gap Analyzer (Learn -> Earn Bridge)
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderJobDetailView(jobId) {
  const container = document.createElement('div');
  container.className = 'job-detail-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  const job = appState.getJobById(jobId) || appState.getJobs()[0];
  const user = appState.getState().user;
  const isSaved = appState.isJobSaved(job.id);
  const alreadyApplied = appState.getApplications().some(a => a.jobId === job.id);

  // Skill Gap Analysis: Check which required skills the student already has vs missing
  const userVerifiedSkillsClean = (user.verifiedSkills || []).map(s => s.replace(' ✓', '').toLowerCase());
  
  const matchedSkills = [];
  const missingSkills = [];

  job.skillsRequired.forEach(skill => {
    const hasMatch = userVerifiedSkillsClean.some(us => 
      skill.toLowerCase().includes(us) || us.includes(skill.toLowerCase())
    );
    if (hasMatch) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  // Find recommended course for missing skill if any
  let recommendedCourse = null;
  if (missingSkills.length > 0) {
    const primaryMissing = missingSkills[0].toLowerCase();
    recommendedCourse = appState.getCourses().find(c => 
      c.title.toLowerCase().includes(primaryMissing) ||
      c.skillsLearned.some(s => s.toLowerCase().includes(primaryMissing)) ||
      c.category.toLowerCase() === job.category.toLowerCase()
    );
  }

  const payPeriodLabel = {
    month: 'per month',
    hour: 'per hour',
    project: 'per project',
    day: 'per day'
  }[job.payPeriod] || 'per month';

  container.innerHTML = `
    <!-- Back to jobs link -->
    <div style="margin-bottom: 24px;">
      <a href="#jobs" style="display: inline-flex; align-items: center; gap: 6px; font-size: 0.9rem; font-weight: 600; color: var(--text-secondary);">
        ← Back to all opportunities
      </a>
    </div>

    <!-- Main Layout (Content on left, Sticky Apply on right) -->
    <div class="job-detail-layout" style="display: grid; grid-template-columns: 1fr 340px; gap: 36px; align-items: flex-start;">
      <!-- Left Column: Full Role Details -->
      <div style="min-width: 0;">
        <!-- Header Banner -->
        <div class="job-detail-card" style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 32px; margin-bottom: 28px; box-shadow: var(--shadow-sm);">
          <div class="job-detail-header-row" style="display: flex; align-items: flex-start; gap: 20px; flex-wrap: wrap; margin-bottom: 20px;">
            <div class="company-logo-badge" style="width: 64px; height: 64px; font-size: 1.4rem; background: ${job.companyLogoBg || '#F0EBFA'}; color: ${job.companyLogoColor || '#6F5AA8'};">
              ${job.companyLogoText || job.company.substring(0, 2).toUpperCase()}
            </div>
            <div style="flex: 1; min-width: 200px;">
              <div style="display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 4px;">
                <span style="font-size: 1.05rem; font-weight: 600; color: var(--text-secondary);">${job.company}</span>
                ${job.verified ? '<span class="badge badge-verified">✓ Verified Employer</span>' : ''}
              </div>
              <h1 style="font-size: clamp(1.45rem, 3vw, 2rem); margin-bottom: 8px;">${job.title}</h1>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                <span class="badge badge-lavender">${job.remoteType}</span>
                <span class="badge badge-nude">${job.workType}</span>
                <span class="badge badge-lavender">⏱ ${job.timeCommitment}</span>
                <span class="badge badge-nude">📍 ${job.location}</span>
                <span class="badge" style="background: #E8F5E9; color: #2E7D32;">🌱 ${job.experience}</span>
              </div>
            </div>
          </div>

          <div style="border-top: 1px solid var(--border-subtle); padding-top: 18px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; font-size: 0.88rem; color: var(--text-secondary);">
            <span>Posted ${job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}</span>
            <span>⏳ Application Deadline: <strong>${job.deadlineDays} days remaining</strong></span>
          </div>
        </div>

        <!-- KEY FEATURE: Learn -> Earn Skill Gap Analyzer -->
        <div style="background: linear-gradient(135deg, var(--surface-white) 0%, var(--brand-soft) 100%); border: 1.5px solid rgba(185, 167, 232, 0.4); border-radius: var(--radius-xl); padding: 28px; margin-bottom: 28px; box-shadow: var(--shadow-sm);">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
            <h3 style="font-size: 1.25rem; display: flex; align-items: center; gap: 8px;">
              <span>🎯</span> Student Skill Match Analysis
            </h3>
            <span class="badge badge-lavender" style="font-weight: 700;">
              ${matchedSkills.length} of ${job.skillsRequired.length} Skills Matched
            </span>
          </div>

          <!-- Matched Skills -->
          <div style="margin-bottom: 16px;">
            <p style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px;">
              ✓ Skills you already have from your profile:
            </p>
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
              ${matchedSkills.length > 0 ? matchedSkills.map(s => `
                <span class="badge badge-success" style="font-size: 0.85rem;">✓ ${s}</span>
              `).join('') : '<span style="font-size: 0.85rem; color: var(--text-secondary);">None verified yet</span>'}
            </div>
          </div>

          <!-- Missing Skills Callout & Recommendation -->
          ${missingSkills.length > 0 ? `
            <div style="background: var(--surface-white); border-radius: var(--radius-lg); padding: 20px; border: 1px solid var(--border-subtle); margin-top: 16px;">
              <div style="display: flex; align-items: center; gap: 8px; color: var(--brand-deep); font-weight: 700; margin-bottom: 6px;">
                <span>💡</span> Missing some skills? Build them before applying!
              </div>
              <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 14px;">
                This opportunity requests: <strong>${missingSkills.join(', ')}</strong>. Complete a quick mini-course to unlock immediate qualification!
              </p>

              ${recommendedCourse ? `
                <div style="display: flex; align-items: center; justify-content: space-between; background: var(--brand-soft); padding: 14px 18px; border-radius: var(--radius-md); flex-wrap: gap; gap: 12px;">
                  <div style="display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 1.6rem;">${recommendedCourse.icon}</span>
                    <div>
                      <h4 style="font-size: 0.98rem; margin-bottom: 2px;">${recommendedCourse.title}</h4>
                      <span style="font-size: 0.8rem; color: var(--text-secondary);">${recommendedCourse.level} · ${recommendedCourse.duration} · ★ ${recommendedCourse.rating}</span>
                    </div>
                  </div>
                  <button class="btn btn-primary btn-sm" id="launch-recommended-course-btn">
                    Start Learning (${recommendedCourse.duration}) →
                  </button>
                </div>
              ` : ''}
            </div>
          ` : `
            <div style="background: #E8F5E9; color: #2E7D32; border-radius: var(--radius-md); padding: 12px 16px; font-weight: 600; font-size: 0.9rem;">
              🎉 Excellent match! Your verified skills align 100% with this opportunity's requirements.
            </div>
          `}
        </div>

        <!-- Role Description, Responsibilities, Requirements -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 32px; box-shadow: var(--shadow-sm); margin-bottom: 28px;">
          <h3 style="font-size: 1.25rem; margin-bottom: 14px;">About the Opportunity</h3>
          <p style="font-size: 0.98rem; color: var(--text-secondary); line-height: 1.7; margin-bottom: 28px;">
            ${job.description}
          </p>

          <h3 style="font-size: 1.25rem; margin-bottom: 14px;">Key Responsibilities</h3>
          <ul style="list-style-position: inside; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.8; margin-bottom: 28px;">
            ${(job.responsibilities || []).map(r => `<li>${r}</li>`).join('')}
          </ul>

          <h3 style="font-size: 1.25rem; margin-bottom: 14px;">Student Qualifications & Requirements</h3>
          <ul style="list-style-position: inside; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.8; margin-bottom: 28px;">
            ${(job.requirements || []).map(req => `<li>${req}</li>`).join('')}
          </ul>

          <h3 style="font-size: 1.25rem; margin-bottom: 14px;">Student Perks & Compensation</h3>
          <ul style="list-style-position: inside; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.8;">
            ${(job.benefits || []).map(b => `<li>✨ ${b}</li>`).join('')}
          </ul>
        </div>

        <!-- About Employer -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-sm);">
          <h3 style="font-size: 1.2rem; margin-bottom: 14px;">About ${job.company}</h3>
          <div style="display: flex; align-items: center; gap: 16px;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--brand-soft); display: flex; align-items: center; justify-content: center; font-weight: 700; color: var(--brand-deep);">
              ${(job.employer?.name || 'Hiring Lead').substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h4 style="margin-bottom: 2px;">${job.employer?.name || 'Recruitment Team'}</h4>
              <p style="font-size: 0.85rem; color: var(--text-secondary);">${job.employer?.title || 'Campus Talent Lead'} · ${job.company}</p>
              <div style="display: flex; flex-wrap: wrap; gap: 10px; font-size: 0.82rem; color: var(--text-secondary); margin-top: 4px;">
                <span>★ ${job.employer?.companyRating || 4.9} Employer Rating</span>
                <span>• Hired ${job.employer?.hiredCount || 10}+ students</span>
                <span>• Replies ${job.employer?.responseRate || 'within 2 hours'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Sticky Application Box -->
      <aside class="job-detail-sidebar" style="position: sticky; top: 96px;">
        <div style="background: var(--surface-white); border: 1.5px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-md);">
          <div style="margin-bottom: 20px;">
            <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;">Stipend / Compensation</span>
            <div style="font-size: 1.8rem; font-weight: 800; color: #1E6B37; margin-top: 4px; line-height: 1.2;">
              ₹${job.payMin.toLocaleString('en-IN')} – ₹${job.payMax.toLocaleString('en-IN')}
            </div>
            <span style="font-size: 0.85rem; color: var(--text-secondary);">${payPeriodLabel}</span>
          </div>

          <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px; font-size: 0.88rem; color: var(--text-secondary); display: flex; flex-direction: column; gap: 8px;">
            <div style="display: flex; justify-content: space-between;">
              <span>Hours:</span>
              <strong style="color: var(--text-primary);">${job.timeCommitment}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Location:</span>
              <strong style="color: var(--text-primary);">${job.remoteType}</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span>Payment:</span>
              <strong style="color: var(--text-primary);">SafePay Escrow</strong>
            </div>
          </div>

          <!-- Apply & Save Actions -->
          <button class="btn btn-primary btn-lg" id="detail-apply-btn" style="width: 100%; margin-bottom: 12px;" ${alreadyApplied ? 'disabled' : ''}>
            ${alreadyApplied ? '✓ Application Submitted' : 'Apply Now 🚀'}
          </button>

          <button class="btn btn-outline" id="detail-save-btn" style="width: 100%;">
            ${isSaved ? '♥ Saved to Favorites' : '♡ Save for Later'}
          </button>

          <div style="text-align: center; margin-top: 18px; font-size: 0.82rem; color: var(--text-light);">
            🔒 SafePay Guarantee: Payment protected in escrow
          </div>
        </div>
      </aside>
    </div>
  `;

  // Wire Events
  const applyBtn = container.querySelector('#detail-apply-btn');
  if (applyBtn && !alreadyApplied) {
    applyBtn.onclick = () => {
      if (window.openApplicationModal) {
        window.openApplicationModal(job);
      }
    };
  }

  const saveBtn = container.querySelector('#detail-save-btn');
  if (saveBtn) {
    saveBtn.onclick = async () => {
      if (!appState.isAuthenticated()) {
        showToast('Please log in to save jobs', 'info');
        if (window.openAuthModal) window.openAuthModal('login');
        return;
      }
      try {
        const savedNow = await appState.toggleSaveJob(job.id);
        saveBtn.textContent = savedNow ? '♥ Saved to Favorites' : '♡ Save for Later';
        showToast(savedNow ? 'Added to saved jobs!' : 'Removed from saved jobs', 'info');
      } catch (err) {
        showToast(err?.message || 'Failed to update saved job', 'warning');
      }
    };
  }

  const launchCourseBtn = container.querySelector('#launch-recommended-course-btn');
  if (launchCourseBtn && recommendedCourse) {
    launchCourseBtn.onclick = () => {
      window.location.hash = `#course/${recommendedCourse.id}`;
    };
  }

  return container;
}
