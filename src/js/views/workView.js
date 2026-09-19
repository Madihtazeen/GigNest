// Active Work & Tasks Management View
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderWorkView() {
  const container = document.createElement('div');
  container.className = 'work-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  const activeWork = appState.getState().activeWork;

  container.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
      <div>
        <span class="badge badge-lavender" style="margin-bottom: 8px;">Workspace & Tasks</span>
        <h1 style="font-size: 2.1rem; margin-bottom: 4px;">My Active Work</h1>
        <p style="color: var(--text-secondary); font-size: 1rem;">Manage active client contracts, submit project deliverables, and track deadlines.</p>
      </div>
      <a href="#earnings" class="btn btn-secondary btn-sm">
        View Earnings Dashboard →
      </a>
    </div>

    <!-- Active Projects List -->
    <div style="display: flex; flex-direction: column; gap: 24px;">
      ${activeWork.map(work => `
        <div class="job-card" style="margin: 0; border: 1.5px solid var(--border-subtle);">
          <div style="display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 16px;">
            <div>
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 4px;">
                <span class="badge badge-warning">Due: ${work.deadline}</span>
                <span class="badge badge-success">● ${work.status}</span>
              </div>
              <h2 style="font-size: 1.35rem; margin-bottom: 2px;">${work.title}</h2>
              <p style="font-size: 0.88rem; color: var(--text-secondary);">
                Client: <strong>${work.client}</strong> (${work.clientContact}) · Contract Value: <strong style="color: #1E6B37;">${work.pay}</strong>
              </p>
            </div>
            <button class="btn btn-primary btn-sm submit-work-btn" data-work-id="${work.id}" data-work-title="${work.title}">
              Submit Deliverable 🚀
            </button>
          </div>

          <!-- Milestones Checklist -->
          <div style="background: var(--surface-subtle); border-radius: var(--radius-md); padding: 18px; margin-bottom: 16px;">
            <h4 style="font-size: 0.95rem; margin-bottom: 12px; color: var(--text-primary);">Milestone Deliverables</h4>
            <div style="display: flex; flex-direction: column; gap: 10px;">
              ${work.milestones.map(m => `
                <label style="display: flex; align-items: center; gap: 10px; font-size: 0.9rem; cursor: pointer; user-select: none;">
                  <input type="checkbox" class="milestone-toggle" data-work-id="${work.id}" data-ms-id="${m.id}" ${m.done ? 'checked' : ''} style="width: 18px; height: 18px; accent-color: var(--brand-deep);" />
                  <span style="${m.done ? 'text-decoration: line-through; color: var(--text-light);' : 'color: var(--text-primary); font-weight: 500;'}">
                    ${m.title}
                  </span>
                </label>
              `).join('')}
            </div>
          </div>

          <div class="job-card-footer" style="padding-top: 14px;">
            <span style="font-size: 0.84rem; color: var(--text-secondary);">SafePay Escrow Active: Payout released upon client approval</span>
            <a href="#messages" class="btn btn-ghost btn-sm">💬 Chat with ${work.clientContact}</a>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // Milestone toggles
  container.querySelectorAll('.milestone-toggle').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const workId = e.target.dataset.workId;
      const msId = e.target.dataset.msId;
      const isChecked = e.target.checked;
      appState.updateMilestone(workId, msId, isChecked);
      showToast(isChecked ? 'Milestone marked as complete! 🎉' : 'Milestone reopened', 'info');
    });
  });

  // Submit Deliverable Modal Trigger
  container.querySelectorAll('.submit-work-btn').forEach(btn => {
    btn.onclick = () => {
      const title = btn.dataset.workTitle;
      const modal = document.createElement('div');
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-container" style="max-width: 500px;">
          <div class="modal-header">
            <h3 class="modal-title">Submit Deliverables</h3>
            <button class="modal-close-btn" id="deliverable-close">✕</button>
          </div>
          <div class="modal-body">
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 16px;">
              Submitting work for <strong>${title}</strong>. Add link to your files or drive folder.
            </p>
            <div class="form-group">
              <label class="form-label">Deliverables Link (Google Drive, Figma, GitHub)</label>
              <input type="url" id="deliverable-url" class="form-input" placeholder="https://drive.google.com/..." value="https://figma.com/@priya/final-deliverable" />
            </div>
            <div class="form-group">
              <label class="form-label">Note for the Client</label>
              <textarea id="deliverable-note" class="form-textarea" rows="3">Here are the final export files and editable templates as requested. Let me know if you need any adjustments!</textarea>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-primary" id="deliverable-send">Send to Client for Review</button>
          </div>
        </div>
      `;
      modal.querySelector('#deliverable-close').onclick = () => modal.remove();
      modal.querySelector('#deliverable-send').onclick = () => {
        showToast('Deliverables sent to client! Escrow release requested.', 'success');
        modal.remove();
      };
      document.body.appendChild(modal);
    };
  });

  return container;
}
