// Login & Sign Up Authentication Modal for GigNest
import { appState } from '../state.js';
import { showToast } from './toast.js';

export function openAuthModal(initialMode = 'login', onSuccess = null) {
  const existing = document.getElementById('auth-modal-root');
  if (existing) existing.remove();

  const modalRoot = document.createElement('div');
  modalRoot.id = 'auth-modal-root';
  modalRoot.className = 'modal-backdrop';

  let mode = initialMode === 'signup' ? 'signup' : 'login';
  let selectedRole = 'student';
  let errorMsg = '';
  let showPassword = false;

  function render() {
    const isLogin = mode === 'login';

    modalRoot.innerHTML = `
      <div class="modal-container" style="max-width: 460px;">
        <div class="modal-header">
          <div>
            <span class="badge badge-lavender" style="margin-bottom: 4px;">GigNest Account</span>
            <h3 class="modal-title">${isLogin ? 'Welcome back!' : 'Create your free account'}</h3>
          </div>
          <button type="button" class="modal-close-btn" id="auth-close-btn" aria-label="Close modal">✕</button>
        </div>

        <form id="auth-form" novalidate>
          <div class="modal-body">
            <!-- Mode Switch Tabs -->
            <div class="auth-mode-tabs">
              <button type="button" class="auth-mode-tab ${isLogin ? 'active' : ''}" data-mode="login">Log In</button>
              <button type="button" class="auth-mode-tab ${!isLogin ? 'active' : ''}" data-mode="signup">Sign Up</button>
            </div>

            ${errorMsg ? `
              <div style="background: var(--danger-bg); color: var(--danger); padding: 10px 14px; border-radius: var(--radius-md); font-size: 0.85rem; font-weight: 600; margin-bottom: 16px;">
                ⚠️ ${errorMsg}
              </div>
            ` : ''}

            ${!isLogin ? `
              <div class="form-group">
                <label class="form-label" for="auth-name">Full Name</label>
                <input type="text" id="auth-name" class="form-input" placeholder="e.g. Priya Sharma" required />
              </div>

              <div class="form-group">
                <label class="form-label">I am joining as a</label>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                  <button type="button" class="auth-role-choice ${selectedRole === 'student' ? 'active' : ''}" data-role="student">
                    🎓 Student
                  </button>
                  <button type="button" class="auth-role-choice ${selectedRole === 'employer' ? 'active' : ''}" data-role="employer">
                    💼 Employer
                  </button>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="auth-org">
                  ${selectedRole === 'employer' ? 'Company / Startup Name' : 'College / University'}
                </label>
                <input type="text" id="auth-org" class="form-input" placeholder="${selectedRole === 'employer' ? 'e.g. NextGen Studios' : 'e.g. Delhi University'}" />
              </div>
            ` : ''}

            <div class="form-group">
              <label class="form-label" for="auth-email">Email Address</label>
              <input type="email" id="auth-email" class="form-input" placeholder="you@college.edu" required />
            </div>

            <div class="form-group" style="margin-bottom: 14px;">
              <label class="form-label" for="auth-password">Password</label>
              <div style="position: relative;">
                <input type="${showPassword ? 'text' : 'password'}" id="auth-password" class="form-input" placeholder="${isLogin ? 'Enter your password' : 'Minimum 6 characters'}" style="padding-right: 64px;" required />
                <button type="button" id="toggle-password-btn" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 0.78rem; font-weight: 700; color: var(--brand-deep);">
                  ${showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            ${isLogin ? `
              <div style="background: var(--surface-subtle); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 12px; margin-top: 12px;">
                <div style="font-size: 0.78rem; font-weight: 700; color: var(--text-secondary); margin-bottom: 8px;">
                  Quick Demo Sign-In:
                </div>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-secondary btn-sm" id="demo-student-fill" style="flex: 1 1 auto;">
                    🎓 Student Demo
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" id="demo-employer-fill" style="flex: 1 1 auto;">
                    💼 Employer Demo
                  </button>
                </div>
              </div>
            ` : ''}
          </div>

          <div class="modal-footer" style="flex-direction: column; align-items: stretch; gap: 10px;">
            <button type="submit" class="btn btn-primary" style="width: 100%;">
              ${isLogin ? 'Log In to GigNest →' : 'Create Free Account 🚀'}
            </button>
            <div style="text-align: center; font-size: 0.84rem; color: var(--text-secondary);">
              ${isLogin
                ? `New to GigNest? <button type="button" class="auth-switch-inline" data-mode="signup" style="color: var(--brand-deep); font-weight: 700;">Sign Up free</button>`
                : `Already have an account? <button type="button" class="auth-switch-inline" data-mode="login" style="color: var(--brand-deep); font-weight: 700;">Log In</button>`}
            </div>
          </div>
        </form>
      </div>
    `;

    modalRoot.querySelector('#auth-close-btn').onclick = () => modalRoot.remove();

    modalRoot.querySelectorAll('.auth-mode-tab, .auth-switch-inline').forEach(btn => {
      btn.onclick = () => {
        mode = btn.dataset.mode;
        errorMsg = '';
        render();
      };
    });

    modalRoot.querySelectorAll('.auth-role-choice').forEach(btn => {
      btn.onclick = () => {
        selectedRole = btn.dataset.role;
        render();
      };
    });

    const togglePwdBtn = modalRoot.querySelector('#toggle-password-btn');
    if (togglePwdBtn) {
      togglePwdBtn.onclick = () => {
        const currentEmail = modalRoot.querySelector('#auth-email')?.value || '';
        const currentPwd = modalRoot.querySelector('#auth-password')?.value || '';
        const currentName = modalRoot.querySelector('#auth-name')?.value || '';
        const currentOrg = modalRoot.querySelector('#auth-org')?.value || '';
        showPassword = !showPassword;
        render();
        if (modalRoot.querySelector('#auth-email')) modalRoot.querySelector('#auth-email').value = currentEmail;
        if (modalRoot.querySelector('#auth-password')) modalRoot.querySelector('#auth-password').value = currentPwd;
        if (modalRoot.querySelector('#auth-name')) modalRoot.querySelector('#auth-name').value = currentName;
        if (modalRoot.querySelector('#auth-org')) modalRoot.querySelector('#auth-org').value = currentOrg;
      };
    }

    const demoStudent = modalRoot.querySelector('#demo-student-fill');
    if (demoStudent) {
      demoStudent.onclick = () => {
        const res = appState.login('priya.sharma@du.ac.in', 'password123');
        if (res.ok) {
          showToast(`Welcome back, ${res.account.name.split(' ')[0]}!`, 'success');
          modalRoot.remove();
          if (onSuccess) onSuccess(res.account);
          else window.dispatchEvent(new Event('hashchange'));
        }
      };
    }

    const demoEmployer = modalRoot.querySelector('#demo-employer-fill');
    if (demoEmployer) {
      demoEmployer.onclick = () => {
        const res = appState.login('rohan@zomatolive.in', 'password123');
        if (res.ok) {
          showToast(`Signed in as ${res.account.name} (Employer)`, 'success');
          modalRoot.remove();
          if (onSuccess) onSuccess(res.account);
          else window.location.hash = '#employer';
        }
      };
    }

    modalRoot.querySelector('#auth-form').onsubmit = (e) => {
      e.preventDefault();
      const email = modalRoot.querySelector('#auth-email').value.trim();
      const password = modalRoot.querySelector('#auth-password').value;

      if (!email || !email.includes('@')) {
        errorMsg = 'Please enter a valid email address.';
        render();
        return;
      }

      if (!password || password.length < 6) {
        errorMsg = 'Password must be at least 6 characters.';
        render();
        return;
      }

      if (isLogin) {
        const res = appState.login(email, password);
        if (!res.ok) {
          errorMsg = res.error;
          render();
          return;
        }
        showToast(`Welcome back, ${res.account.name.split(' ')[0]}!`, 'success');
        modalRoot.remove();
        if (onSuccess) {
          onSuccess(res.account);
        } else if (res.account.role === 'employer') {
          window.location.hash = '#employer';
        } else {
          window.dispatchEvent(new Event('hashchange'));
        }
      } else {
        const name = modalRoot.querySelector('#auth-name').value.trim();
        const org = modalRoot.querySelector('#auth-org').value.trim();
        if (!name) {
          errorMsg = 'Please enter your full name.';
          render();
          return;
        }

        const res = appState.signup({
          name,
          email,
          password,
          role: selectedRole,
          organization: org
        });

        if (!res.ok) {
          errorMsg = res.error;
          render();
          return;
        }

        showToast(`🎉 Account created! Welcome to GigNest, ${res.account.name.split(' ')[0]}!`, 'success');
        modalRoot.remove();
        if (onSuccess) {
          onSuccess(res.account);
        } else if (res.account.role === 'employer') {
          window.location.hash = '#employer';
        } else {
          window.location.hash = '#dashboard';
        }
      }
    };
  }

  render();
  document.body.appendChild(modalRoot);
}

window.openAuthModal = openAuthModal;
