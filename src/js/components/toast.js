// Toast Notification Component

let toastContainer = null;

export function initToast() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    toastContainer.setAttribute('aria-live', 'polite');
    toastContainer.setAttribute('aria-atomic', 'true');
    document.body.appendChild(toastContainer);
  }
}

export function showToast(message, type = 'info', duration = 3200) {
  initToast();

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;

  const iconMap = {
    success: '🎉',
    info: '✨',
    warning: '⚠️',
    danger: '❌'
  };

  const icon = iconMap[type] || '✨';

  toast.innerHTML = `
    <span style="font-size: 1.2rem; flex-shrink: 0;">${icon}</span>
    <div class="toast-message">${message}</div>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(12px)';
    toast.style.transition = 'all 0.25s ease-out';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 250);
  }, duration);
}
