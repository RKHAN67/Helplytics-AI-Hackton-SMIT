document.addEventListener('DOMContentLoaded', () => {
  const authForm = document.getElementById('authForm');
  const notificationArea = document.getElementById('notification-area');

  authForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const user = document.getElementById('auth-user').value;
    const role = document.getElementById('auth-role').value;
    const email = document.getElementById('auth-email').value;
    const sessionData = {
      userName: user,
      userRole: role,
      userEmail: email,
      loginTime: new Date().getTime(),
      isLoggedIn: true,
    };
    localStorage.setItem('helphub_session', JSON.stringify(sessionData));

    showToast(`Authentication simulated. 
      Redirecting to dashboard.`);

    const submitBtn = authForm.querySelector('button');
    submitBtn.classList.add('btn-loading');
    submitBtn.innerText = 'Processing...';

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2500);
  });

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    notificationArea.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 500);
    }, 4000);
  }
});
