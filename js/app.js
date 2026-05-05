 // Login modal
    const loginBtn = document.getElementById('loginBtn');
    const overlay  = document.getElementById('modalOverlay');
    const closeBtn = document.getElementById('modalClose');

    loginBtn.addEventListener('click', () => overlay.classList.add('active'));
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.classList.remove('active');
    });

    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));

    // Hamburger toggle (mobile)
    const ham = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    ham.addEventListener('click', () => {
      const open = navLinks.style.display === 'flex';
      navLinks.style.cssText = open
        ? ''
        : 'display:flex;flex-direction:column;position:absolute;top:64px;left:0;right:0;background:var(--bg);padding:1rem 5%;border-bottom:1px solid var(--border);gap:1rem;z-index:99;';
    });