// Basic interactivity: theme toggle, copy email, nav toggle, year
document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('theme-toggle');
  const copyBtn = document.getElementById('copy-email-btn');
  const emailLink = document.getElementById('email-link');
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  const yearSpan = document.getElementById('year');

  yearSpan.textContent = new Date().getFullYear();

  // Theme toggle (persist in localStorage)
  const currentTheme = localStorage.getItem('theme') || 'light';
  if (currentTheme === 'dark') document.documentElement.classList.add('dark');
  themeBtn.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
  themeBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? '☀️' : '🌙';
  });

  // Copy email to clipboard
  copyBtn.addEventListener('click', async () => {
    const email = emailLink.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied!';
      setTimeout(() => (copyBtn.textContent = 'Copy Email'), 1500);
    } catch (e) {
      // fallback
      window.prompt('Copy email:', email);
    }
  });

  // Mobile nav toggle
  navToggle.addEventListener('click', () => {
    if (navList.style.display === 'flex' || navList.style.display === 'block') {
      navList.style.display = 'none';
    } else {
      navList.style.display = window.innerWidth < 880 ? 'block' : 'flex';
    }
  });

  // Smooth scroll for links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.innerWidth < 880) navList.style.display = 'none';
      }
    });
  });
});