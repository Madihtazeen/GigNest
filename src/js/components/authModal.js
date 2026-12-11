// Firebase Authentication Modal (Log In, Sign Up, Forgot Password)
import { appState } from '../state.js';
import { mapAuthError } from '../services/authService.js';
import { showToast } from './toast.js';

export function openAuthModal(initialMode = 'login', onSuccess = null, preferredRole = 'student') {
  const existing = document.getElementById('auth-modal-root');
  if (existing) existing.remove();

  const modalRoot = document.createElement('div');
  modalRoot.id = 'auth-modal-root';
  modalRoot.className = 'modal-backdrop';

  let mode = initialMode === 'signup' ? 'signup' : initialMode === 'forgot' ? 'forgot' : 'login';
  let selectedRole = preferredRole === 'employer' ? 'employer' : 'student';
  let errorMsg = '';
  let infoMsg = '';
  let showPassword = false;
  let isSubmitting = false;

  function render() {
    const isLogin = mode === 'login';
    const isSignup = mode === 'signup';
    const isForgot = mode === 'forgot';

    modalRoot.innerHTML = `
      <div class="modal-container" style="max-width: 460px;">
        <div class="modal-header">
          <div>
            <span class="badge badge-lavender" style="margin-bottom: 4px;">GigNest Account</span>
            <h3 class="modal-title">
              ${isLogin ? 'Welcome back!' : isSignup ? 'Create your free account' : 'Reset your password'}
            </h3>
          </div>
          <button type="button" class="modal-close-btn" id="auth-close-btn" aria-label="Close modal">✕</button>
        </div>

        <form id="auth-form" novalidate>
          <div class="modal-body">
            ${!isForgot ? `
              <div class="auth-mode-tabs">
                <button type="button" class="auth-mode-tab ${isLogin ? 'active' : ''}" data-mode="login">Log In</button>
                <button type="button" class="auth-mode-tab ${isSignup ? 'active' : ''}" data-mode="signup">Sign Up</button>
              </div>
            ` : ''}

            ${errorMsg ? `
              <div style="background: var(--danger-bg); color: var(--danger); padding: 10px 14px; border-radius: var(--radius-md); font-size: 0.85rem; font-weight: 600; margin-bottom: 16px;">
                ⚠️ ${errorMsg}
              </div>
            ` : ''}

            ${infoMsg ? `
              <div style="background: var(--success-bg); color: var(--success); padding: 10px 14px; border-radius: var(--radius-md); font-size: 0.85rem; font-weight: 600; margin-bottom: 16px;">
                ✓ ${infoMsg}
              </div>
            ` : ''}

            ${isSignup ? `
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

            ${!isForgot ? `
              <div class="form-group" style="margin-bottom: 10px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                  <label class="form-label" for="auth-password" style="margin-bottom: 0;">Password</label>
                  ${isLogin ? `
                    <button type="button" class="auth-switch-inline" data-mode="forgot" style="font-size: 0.8rem; font-weight: 600; color: var(--brand-deep);">
                      Forgot password?
                    </button>
                  ` : ''}
                </div>
                <div style="position: relative;">
                  <input type="${showPassword ? 'text' : 'password'}" id="auth-password" class="form-input" placeholder="${isLogin ? 'Enter your password' : 'Minimum 6 characters'}" style="padding-right: 64px;" required />
                  <button type="button" id="toggle-password-btn" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 0.78rem; font-weight: 700; color: var(--brand-deep);">
                    ${showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
            ` : `
              <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 8px;">
                Enter the email address for your GigNest account and we will send you a Firebase password reset link.
              </p>
            `}
          </div>

          <div class="modal-footer" style="flex-direction: column; align-items: stretch; gap: 10px;">
            <button type="submit" class="btn btn-primary" style="width: 100%;" ${isSubmitting ? 'disabled' : ''}>
              ${isSubmitting
                ? 'Please wait...'
                : isLogin
                  ? 'Log In to GigNest →'
                  : isSignup
                    ? 'Create Free Account 🚀'
                    : 'Send Password Reset Email →'}
            </button>
            <div style="text-align: center; font-size: 0.84rem; color: var(--text-secondary);">
              ${isLogin
                ? `New to GigNest? <button type="button" class="auth-switch-inline" data-mode="signup" style="color: var(--brand-deep); font-weight: 700;">Sign Up free</button>`
                : isSignup
                  ? `Already have an account? <button type="button" class="auth-switch-inline" data-mode="login" style="color: var(--brand-deep); font-weight: 700;">Log In</button>`
                  : `<button type="button" class="auth-switch-inline" data-mode="login" style="color: var(--brand-deep); font-weight: 700;">← Back to Log In</button>`}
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
        infoMsg = '';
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

    modalRoot.querySelector('#auth-form').onsubmit = async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const email = modalRoot.querySelector('#auth-email').value.trim();
      const password = modalRoot.querySelector('#auth-password')?.value || '';
      const name = modalRoot.querySelector('#auth-name')?.value?.trim() || '';
      const org = modalRoot.querySelector('#auth-org')?.value?.trim() || '';

      if (!email || !email.includes('@')) {
        errorMsg = 'Please enter a valid email address.';
        render();
        return;
      }

      if (isForgot) {
        isSubmitting = true;
        errorMsg = '';
        infoMsg = '';
        render();
        try {
          await appState.resetPassword(email);
          infoMsg = 'Password reset link sent! Check your inbox (and spam folder).';
          showToast('Password reset email sent!', 'success');
        } catch (err) {
          errorMsg = mapAuthError(err);
        } finally {
          isSubmitting = false;
          render();
          if (modalRoot.querySelector('#auth-email')) modalRoot.querySelector('#auth-email').value = email;
        }
        return;
      }

      if (!password || password.length < 6) {
        errorMsg = 'Password must be at least 6 characters.';
        render();
        return;
      }

      if (isSignup && !name) {
        errorMsg = 'Please enter your full name.';
        render();
        return;
      }

      isSubmitting = true;
      errorMsg = '';
      render();

      try {
        if (isLogin) {
          const res = await appState.login(email, password);
          showToast('Signed in successfully!', 'success');
          modalRoot.remove();
          if (onSuccess) {
            onSuccess(res);
          } else if (res.role === 'employer') {
            window.location.hash = '#employer';
          } else {
            window.dispatchEvent(new Event('hashchange'));
          }
        } else {
          const res = await appState.signup({
            name,
            email,
            password,
            role: selectedRole,
            organization: org
          });
          showToast(`🎉 Welcome to GigNest, ${name.split(' ')[0]}!`, 'success');
          modalRoot.remove();
          if (onSuccess) {
            onSuccess(res);
          } else if (res.role === 'employer') {
            window.location.hash = '#employer';
          } else {
            window.location.hash = '#dashboard';
          }
        }
      } catch (err) {
        errorMsg = mapAuthError(err);
        isSubmitting = false;
        render();
        if (modalRoot.querySelector('#auth-email')) modalRoot.querySelector('#auth-email').value = email;
        if (modalRoot.querySelector('#auth-name')) modalRoot.querySelector('#auth-name').value = name;
        if (modalRoot.querySelector('#auth-org')) modalRoot.querySelector('#auth-org').value = org;
      }
    };
  }

  render();
  document.body.appendChild(modalRoot);
}

window.openAuthModal = openAuthModal;
