// Financial Dashboard & SafePay Earnings View
import { appState } from '../state.js';
import { showToast } from '../components/toast.js';

export function renderEarningsView() {
  const container = document.createElement('div');
  container.className = 'earnings-view container animate-fade-in';
  container.style.paddingTop = '32px';
  container.style.paddingBottom = '80px';

  function renderDashboard() {
    const earnings = appState.getState().earnings;

    container.innerHTML = `
      <!-- Header -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px; margin-bottom: 28px;">
        <div>
          <span class="badge badge-pay" style="margin-bottom: 8px;">SafePay Student Escrow</span>
          <h1 style="font-size: 2.1rem; margin-bottom: 4px;">Student Earnings</h1>
          <p style="color: var(--text-secondary); font-size: 1rem;">Track verified client payouts, upcoming milestone disbursements, and withdrawal history.</p>
        </div>
        <button class="btn btn-primary" id="open-withdraw-modal-btn">
          Withdraw Funds to UPI / Bank 💸
        </button>
      </div>

      <!-- Financial Metric Cards -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 36px;">
        <!-- Card 1: Total Earnings -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-sm);">
          <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;">Lifetime Earned</span>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--brand-deep); margin: 6px 0;">
            ₹${earnings.total.toLocaleString('en-IN')}
          </div>
          <span class="badge badge-success" style="font-size: 0.78rem;">✓ 100% On-time Payout</span>
        </div>

        <!-- Card 2: Available Payout -->
        <div style="background: var(--surface-white); border: 1.5px solid rgba(46, 125, 50, 0.3); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-sm);">
          <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;">Available for Payout</span>
          <div style="font-size: 2.2rem; font-weight: 800; color: #1E6B37; margin: 6px 0;">
            ₹${earnings.available.toLocaleString('en-IN')}
          </div>
          <span style="font-size: 0.82rem; color: var(--text-secondary);">Direct 1-click UPI withdrawal</span>
        </div>

        <!-- Card 3: In Escrow -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-sm);">
          <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;">Protected in Escrow</span>
          <div style="font-size: 2.2rem; font-weight: 800; color: #ED6C02; margin: 6px 0;">
            ₹${earnings.pendingEscrow.toLocaleString('en-IN')}
          </div>
          <span style="font-size: 0.82rem; color: var(--text-secondary);">Releases on deliverable signoff</span>
        </div>

        <!-- Card 4: This Month -->
        <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 24px; box-shadow: var(--shadow-sm);">
          <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 600;">Earned This Month</span>
          <div style="font-size: 2.2rem; font-weight: 800; color: var(--text-primary); margin: 6px 0;">
            ₹${earnings.thisMonth.toLocaleString('en-IN')}
          </div>
          <span class="badge badge-lavender" style="font-size: 0.78rem;">+38% vs last month</span>
        </div>
      </div>

      <!-- Transaction History Table -->
      <div style="background: var(--surface-white); border: 1px solid var(--border-subtle); border-radius: var(--radius-xl); padding: 28px; box-shadow: var(--shadow-sm);">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
          <h3 style="font-size: 1.25rem;">Transaction & Payout History</h3>
          <span style="font-size: 0.85rem; color: var(--text-secondary);">Showing recent transactions</span>
        </div>

        <div style="overflow-x: auto;">
          <table style="width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem;">
            <thead>
              <tr style="border-bottom: 1.5px solid var(--border-subtle); color: var(--text-secondary); font-size: 0.85rem;">
                <th style="padding: 12px 16px;">Description / Project</th>
                <th style="padding: 12px 16px;">Client / Partner</th>
                <th style="padding: 12px 16px;">Date</th>
                <th style="padding: 12px 16px;">Payment Mode</th>
                <th style="padding: 12px 16px;">Amount</th>
                <th style="padding: 12px 16px;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${earnings.transactions.map(tx => `
                <tr style="border-bottom: 1px solid var(--border-subtle);">
                  <td style="padding: 16px; font-weight: 600; color: var(--text-primary);">${tx.title}</td>
                  <td style="padding: 16px; color: var(--text-secondary);">${tx.client}</td>
                  <td style="padding: 16px; color: var(--text-secondary); font-size: 0.85rem;">${tx.date}</td>
                  <td style="padding: 16px; color: var(--text-secondary); font-size: 0.85rem;">${tx.paymentMethod}</td>
                  <td style="padding: 16px; font-weight: 700; color: #1E6B37;">₹${tx.amount.toLocaleString('en-IN')}</td>
                  <td style="padding: 16px;">
                    ${tx.status === 'Completed' 
                      ? '<span class="badge badge-success">✓ Completed</span>'
                      : tx.status === 'Processing'
                      ? '<span class="badge badge-warning">⏳ Processing</span>'
                      : '<span class="badge badge-lavender">🔒 In Escrow</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Bind Withdrawal Modal
    const withdrawBtn = container.querySelector('#open-withdraw-modal-btn');
    if (withdrawBtn) {
      withdrawBtn.onclick = () => {
        openWithdrawModal(earnings.available);
      };
    }
  }

  function openWithdrawModal(available) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal-container" style="max-width: 480px;">
        <div class="modal-header">
          <h3 class="modal-title">Withdraw to UPI / Bank</h3>
          <button class="modal-close-btn" id="withdraw-close">✕</button>
        </div>
        <div class="modal-body">
          <div style="background: var(--brand-soft); border-radius: var(--radius-md); padding: 14px; margin-bottom: 20px; font-size: 0.9rem;">
            Available Balance: <strong style="color: var(--brand-deep); font-size: 1.1rem;">₹${available.toLocaleString('en-IN')}</strong>
          </div>

          <div class="form-group">
            <label class="form-label">Withdrawal Amount (₹)</label>
            <input type="number" id="withdraw-amount-input" class="form-input" value="${available}" max="${available}" min="100" />
          </div>

          <div class="form-group">
            <label class="form-label">Select Payout Method</label>
            <select id="payout-type-select" class="form-select">
              <option value="upi">Instant UPI ID</option>
              <option value="bank">IMPS Bank Account</option>
            </select>
          </div>

          <div class="form-group" id="upi-details-group">
            <label class="form-label">UPI ID</label>
            <input type="text" id="upi-id-input" class="form-input" value="priya@okaxis" placeholder="e.g. yourname@oksbi" />
          </div>

          <div style="font-size: 0.8rem; color: var(--text-light);">
            ⚡ Payouts are routed via RBI-authorized partner gateways and credited in 2–5 minutes.
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-primary" id="confirm-withdraw-btn" style="width: 100%;">
            Confirm Transfer 💸
          </button>
        </div>
      </div>
    `;

    modal.querySelector('#withdraw-close').onclick = () => modal.remove();

    modal.querySelector('#confirm-withdraw-btn').onclick = () => {
      const amount = parseInt(modal.querySelector('#withdraw-amount-input').value) || 0;
      const upiId = modal.querySelector('#upi-id-input').value;

      if (amount <= 0 || amount > available) {
        showToast('Please enter a valid withdrawal amount', 'warning');
        return;
      }

      appState.withdrawEarnings(amount, `UPI (${upiId})`);
      showToast(`Transferred ₹${amount.toLocaleString('en-IN')} to ${upiId}!`, 'success');
      modal.remove();
      renderDashboard();
    };

    document.body.appendChild(modal);
  }

  renderDashboard();
  return container;
}
