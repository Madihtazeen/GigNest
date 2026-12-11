// 4-Step Interactive Student Application Flow Modal
import { appState } from '../state.js';
import { showToast } from './toast.js';

export function openApplicationModal(job) {
  if (!appState.isAuthenticated()) {
    if (window.openAuthModal) {
      showToast('Please log in or sign up to apply for gigs', 'info');
      window.openAuthModal('login', () => openApplicationModal(job));
      return;
    }
  }

  const existingModal = document.getElementById('application-modal-root');
  if (existingModal) {
    existingModal.remove();
  }

  const modalRoot = document.createElement('div');
  modalRoot.id = 'application-modal-root';
  modalRoot.className = 'modal-backdrop';

  let currentStep = 1;
  let isSubmitting = false;
  let uploadProgress = null;
  const user = appState.getState().user;
  const initials = (user.name || 'ST')
    .split(' ')
    .filter(Boolean)
    .map(p => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const proposalData = {
    message: `Hi ${job.employer?.name || 'Hiring Team'}, I am very interested in the ${job.title} position! I have practical experience with ${job.skillsRequired.slice(0, 2).join(' & ')} and have flexible availability around my coursework.`,
    portfolioLink: user.portfolioProjects?.[0]?.link || ''
  };

  function renderStepContent() {
    let bodyHtml = '';

    if (currentStep === 1) {
      bodyHtml = `
        <div class="stepper-header">
          <div class="step-indicator active"><span class="step-dot">1</span> Profile Review</div>
          <div class="step-indicator"><span class="step-dot">2</span> Pitch</div>
          <div class="step-indicator"><span class="step-dot">3</span> Links</div>
          <div class="step-indicator"><span class="step-dot">4</span> Submit</div>
        </div>

        <div style="background: var(--brand-soft); padding: 16px; border-radius: var(--radius-md); margin-bottom: 20px;">
          <h4 style="color: var(--brand-deep); margin-bottom: 4px;">Applying for: ${job.title}</h4>
          <p style="font-size: 0.88rem; color: var(--text-secondary);">${job.company} · ${job.remoteType} · ₹${job.payMin.toLocaleString('en-IN')}–₹${job.payMax.toLocaleString('en-IN')} / ${job.payPeriod}</p>
        </div>

        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 20px; padding: 14px; border: 1px solid var(--border-subtle); border-radius: var(--radius-md);">
          <div style="width: 52px; height: 52px; border-radius: 50%; overflow: hidden; background: var(--brand-primary); display: flex; align-items: center; justify-content: center; font-size: 1.2rem; font-weight: 700; color: #fff; flex-shrink: 0;">
            ${user.avatarUrl ? `<img src="${user.avatarUrl}" alt="${user.name}" style="width:100%;height:100%;object-fit:cover;" />` : initials}
          </div>
          <div>
            <h4 style="margin-bottom: 2px;">${user.name}</h4>
            <p style="font-size: 0.85rem; color: var(--text-secondary);">${user.university}</p>
            <span class="badge badge-lavender" style="margin-top: 4px;">${user.availability}</span>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Verified Skill Badges Attached</label>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${(user.verifiedSkills || []).length > 0
              ? user.verifiedSkills.map(s => `<span class="badge badge-verified">${s}</span>`).join('')
              : '<span style="font-size: 0.85rem; color: var(--text-secondary);">Complete free courses in Learn & Skills to attach verified badges.</span>'}
          </div>
        </div>
      `;
    } else if (currentStep === 2) {
      bodyHtml = `
        <div class="stepper-header">
          <div class="step-indicator completed"><span class="step-dot">✓</span> Profile</div>
          <div class="step-indicator active"><span class="step-dot">2</span> Pitch Message</div>
          <div class="step-indicator"><span class="step-dot">3</span> Links</div>
          <div class="step-indicator"><span class="step-dot">4</span> Submit</div>
        </div>

        <div class="form-group">
          <label class="form-label">Why are you a great fit for this student role?</label>
          <textarea id="app-pitch-text" class="form-textarea" rows="4" placeholder="Briefly introduce yourself and mention relevant skills or availability...">${proposalData.message}</textarea>
          <div style="display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap;">
            <button type="button" class="btn btn-ghost btn-sm quick-fill-btn" data-text="I can commit 12 hours/week starting this Monday, with flexible weekend sprint hours.">
              + Fast availability template
            </button>
            <button type="button" class="btn btn-ghost btn-sm quick-fill-btn" data-text="I recently completed the ${job.skillsRequired[0] || 'Design'} training course and am ready to execute immediately.">
              + Skill focus template
            </button>
          </div>
        </div>
      `;
    } else if (currentStep === 3) {
      bodyHtml = `
        <div class="stepper-header">
          <div class="step-indicator completed"><span class="step-dot">✓</span> Profile</div>
          <div class="step-indicator completed"><span class="step-dot">✓</span> Pitch</div>
          <div class="step-indicator active"><span class="step-dot">3</span> Portfolio & Resume</div>
          <div class="step-indicator"><span class="step-dot">4</span> Submit</div>
        </div>

        <div class="form-group">
          <label class="form-label">Primary Portfolio / Work Link</label>
          <input type="url" id="app-portfolio-link" class="form-input" value="${proposalData.portfolioLink}" placeholder="https://behance.net/your-name or Figma link" />
          <p style="font-size: 0.8rem; color: var(--text-light); margin-top: 6px;">Links to Behance, Figma, GitHub, Notion, or Google Drive folder.</p>
        </div>

        <div style="border: 2px dashed var(--brand-primary); border-radius: var(--radius-md); padding: 20px; text-align: center; background: var(--surface-subtle); margin-top: 14px;">
          <div style="font-size: 2rem; margin-bottom: 8px;">📄</div>
          <p style="font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">
            ${appState.getState().user.resumeName || 'No resume uploaded yet'}
          </p>
          <p style="font-size: 0.82rem; color: var(--text-secondary); margin-bottom: 12px;">
            ${appState.getState().user.resumeUrl ? 'Stored securely in Firebase Storage & attached to this application' : 'Optional: upload a PDF/DOCX resume (max 5 MB)'}
          </p>
          <input type="file" id="app-resume-file-input" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" style="display: none;" />
          <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="app-upload-resume-btn" ${uploadProgress !== null ? 'disabled' : ''}>
              ${uploadProgress !== null ? `Uploading ${uploadProgress}%...` : (appState.getState().user.resumeUrl ? 'Replace Resume' : 'Upload Resume (PDF/DOCX)')}
            </button>
            ${appState.getState().user.resumeUrl ? `
              <a href="${appState.getState().user.resumeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Resume ↗</a>
            ` : ''}
          </div>
        </div>
      `;
    } else if (currentStep === 4) {
      bodyHtml = `
        <div class="stepper-header">
          <div class="step-indicator completed"><span class="step-dot">✓</span> Profile</div>
          <div class="step-indicator completed"><span class="step-dot">✓</span> Pitch</div>
          <div class="step-indicator completed"><span class="step-dot">✓</span> Links</div>
          <div class="step-indicator active"><span class="step-dot">4</span> Final Review</div>
        </div>

        <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 18px; margin-bottom: 20px;">
          <h4 style="margin-bottom: 6px;">Application Summary</h4>
          <p style="font-size: 0.88rem; margin-bottom: 10px;"><strong>Role:</strong> ${job.title} at ${job.company}</p>
          <p style="font-size: 0.88rem; margin-bottom: 10px;"><strong>Message:</strong> "${proposalData.message.substring(0, 90)}..."</p>
          <p style="font-size: 0.88rem;"><strong>Work Link:</strong> <a href="${proposalData.portfolioLink}" target="_blank" style="color: var(--brand-deep); font-weight: 600;">${proposalData.portfolioLink}</a></p>
        </div>

        <div style="display: flex; align-items: center; gap: 8px; font-size: 0.85rem; color: var(--text-secondary);">
          <span>🔒</span> By submitting, your verified student profile is sent directly to ${job.company}.
        </div>
      `;
    } else if (currentStep === 5) {
      // Confirmation Step!
      bodyHtml = `
        <div style="text-align: center; padding: 20px 0;">
          <div style="width: 80px; height: 80px; border-radius: 50%; background: #E8F5E9; color: #2E7D32; display: flex; align-items: center; justify-content: center; font-size: 2.8rem; margin: 0 auto 20px auto; animation: scaleUp 0.35s ease;">
            🎉
          </div>
          <h3 style="font-size: 1.6rem; margin-bottom: 8px;">Application Sent!</h3>
          <p style="color: var(--text-secondary); max-width: 440px; margin: 0 auto 24px auto;">
            Your application for <strong>${job.title}</strong> has reached <strong>${job.company}</strong>. The employer typically reviews applications within 24 hours.
          </p>
          <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
            <button id="track-app-btn" class="btn btn-primary">
              Track Application →
            </button>
            <button id="close-modal-success-btn" class="btn btn-secondary">
              Browse More Jobs
            </button>
          </div>
        </div>
      `;
    }

    modalRoot.innerHTML = `
      <div class="modal-container" style="max-width: 540px;">
        <div class="modal-header">
          <h3 class="modal-title">${currentStep === 5 ? 'Success' : 'Apply for Opportunity'}</h3>
          <button class="modal-close-btn" id="modal-close-x" aria-label="Close modal">✕</button>
        </div>
        <div class="modal-body">
          ${bodyHtml}
        </div>
        ${currentStep < 5 ? `
          <div class="modal-footer">
            ${currentStep > 1 ? '<button class="btn btn-ghost" id="step-prev-btn">Back</button>' : ''}
            <button class="btn btn-primary" id="step-next-btn" ${isSubmitting ? 'disabled' : ''}>
              ${isSubmitting ? 'Submitting...' : currentStep === 4 ? 'Submit Application 🎉' : 'Continue →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;

    // Wire events
    const closeBtn = modalRoot.querySelector('#modal-close-x');
    if (closeBtn) closeBtn.onclick = () => modalRoot.remove();

    if (currentStep < 5) {
      const prevBtn = modalRoot.querySelector('#step-prev-btn');
      if (prevBtn) {
        prevBtn.onclick = () => {
          currentStep--;
          renderStepContent();
        };
      }

      const uploadResumeBtn = modalRoot.querySelector('#app-upload-resume-btn');
      const resumeFileInput = modalRoot.querySelector('#app-resume-file-input');
      if (uploadResumeBtn && resumeFileInput) {
        uploadResumeBtn.onclick = () => resumeFileInput.click();
        resumeFileInput.onchange = async () => {
          const file = resumeFileInput.files?.[0];
          if (!file) return;
          try {
            uploadProgress = 0;
            renderStepContent();
            await appState.uploadStudentResume(file, pct => {
              uploadProgress = pct;
              const btn = modalRoot.querySelector('#app-upload-resume-btn');
              if (btn) btn.textContent = `Uploading ${pct}%...`;
            });
            uploadProgress = null;
            showToast('Resume uploaded securely!', 'success');
            renderStepContent();
          } catch (err) {
            uploadProgress = null;
            showToast(err?.message || 'Resume upload failed', 'warning');
            renderStepContent();
          }
        };
      }

      const nextBtn = modalRoot.querySelector('#step-next-btn');
      if (nextBtn) {
        nextBtn.onclick = async () => {
          if (isSubmitting) return;
          if (currentStep === 2) {
            const pitchInput = modalRoot.querySelector('#app-pitch-text');
            if (pitchInput && pitchInput.value.trim()) {
              proposalData.message = pitchInput.value.trim();
            }
          } else if (currentStep === 3) {
            const linkInput = modalRoot.querySelector('#app-portfolio-link');
            if (linkInput) {
              proposalData.portfolioLink = linkInput.value.trim();
            }
          } else if (currentStep === 4) {
            isSubmitting = true;
            renderStepContent();
            try {
              await appState.applyForJob(job.id, proposalData.message, proposalData.portfolioLink);
              showToast(`Application submitted to ${job.company}!`, 'success');
              isSubmitting = false;
              currentStep = 5;
              renderStepContent();
              triggerConfetti();
            } catch (err) {
              isSubmitting = false;
              showToast(err?.message || 'Could not submit application', 'warning');
              renderStepContent();
            }
            return;
          }
          currentStep++;
          renderStepContent();
        };
      }

      // Quick fill buttons
      const quickFills = modalRoot.querySelectorAll('.quick-fill-btn');
      quickFills.forEach(btn => {
        btn.onclick = () => {
          const textarea = modalRoot.querySelector('#app-pitch-text');
          if (textarea) {
            textarea.value = btn.dataset.text;
            proposalData.message = btn.dataset.text;
          }
        };
      });
    } else {
      // Step 5
      const trackBtn = modalRoot.querySelector('#track-app-btn');
      if (trackBtn) {
        trackBtn.onclick = () => {
          modalRoot.remove();
          window.location.hash = '#applications';
        };
      }
      const closeSuccess = modalRoot.querySelector('#close-modal-success-btn');
      if (closeSuccess) {
        closeSuccess.onclick = () => {
          modalRoot.remove();
          window.location.hash = '#jobs';
        };
      }
    }
  }

  renderStepContent();
  document.body.appendChild(modalRoot);
}

// Confetti effect celebration
function triggerConfetti() {
  const count = 35;
  const colors = ['#B9A7E8', '#6F5AA8', '#E8D5C4', '#4CAF50', '#FFD54F'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.zIndex = '3000';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = '-10px';
    el.style.width = (Math.random() * 8 + 6) + 'px';
    el.style.height = (Math.random() * 8 + 6) + 'px';
    el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    el.style.pointerEvents = 'none';
    el.style.animation = `confettiDrop ${Math.random() * 2 + 1.8}s ease-in forwards`;
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 4000);
  }
}

window.openApplicationModal = openApplicationModal;
