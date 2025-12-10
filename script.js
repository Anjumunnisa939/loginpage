document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('loginBtn');

  // Proximity pop effect for the login button
  if (loginBtn) {
    // Use CSS variable for smooth transform
    loginBtn.style.setProperty('--btn-scale', '1');

    function updateButtonScale(clientX, clientY) {
      const rect = loginBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      const max = Math.max(window.innerWidth, window.innerHeight) * 0.25; // influence area
      const proximity = Math.max(0, (max - dist) / max); // 0..1
      const scale = 1 + proximity * 0.25; // up to 1.25
      const glow = Math.round(8 + proximity * 24);
      loginBtn.style.transform = `scale(${scale})`;
      loginBtn.style.boxShadow = `0 8px ${glow}px rgba(123,0,255,${0.25 + proximity * 0.4})`;
      loginBtn.style.zIndex = proximity > 0.02 ? 10 : 1;
    }

    let lastMove = 0;
    document.addEventListener('mousemove', (e) => {
      const now = Date.now();
      // throttle to ~60fps
      if (now - lastMove > 8) {
        updateButtonScale(e.clientX, e.clientY);
        lastMove = now;
      }
    });

    // Reset when mouse leaves window
    document.addEventListener('mouseleave', () => {
      loginBtn.style.transform = '';
      loginBtn.style.boxShadow = '';
      loginBtn.style.zIndex = '';
    });

    // Click handler: validate and login
    loginBtn.addEventListener('click', () => {
      login();
    });
  }

  // Login function: store username and redirect
  window.login = function () {
    const uEl = document.getElementById('user');
    const pEl = document.getElementById('pass');
    const u = uEl ? uEl.value.trim() : '';
    const p = pEl ? pEl.value.trim() : '';
    if (!u || !p) {
      alert('Enter username and password!');
      return;
    }
    try {
      localStorage.setItem('username', u);
    } catch (e) {
      console.warn('Could not access localStorage', e);
    }
    const success = document.getElementById('successBox');
    if (success) {
      success.style.display = 'block';
    }
    setTimeout(() => {
      window.location.href = 'home.html';
    }, 900);
  };

  // Home page greeting
  const greetEl = document.getElementById('greeting');
  if (greetEl) {
    let name = '';
    try {
      name = localStorage.getItem('username') || '';
    } catch (e) {
      console.warn('localStorage unavailable', e);
    }
    if (!name) name = 'Friend';
    greetEl.innerText = `Hi, welcome ${name}`;
    // small entrance animation
    greetEl.animate([
      { transform: 'translateY(8px) scale(0.98)', opacity: 0 },
      { transform: 'translateY(0) scale(1)', opacity: 1 }
    ], { duration: 650, easing: 'cubic-bezier(.2,.9,.3,1)' });
  }
});
