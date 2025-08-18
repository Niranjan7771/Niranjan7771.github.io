// Toggle mobile navigation menu
function toggleMenu() {
  const nav = document.querySelector(''nav ul'');
  nav.classList.toggle(''show'');
}

document.addEventListener(''DOMContentLoaded'', () => {
  // Hamburger interactions and accessibility
  const hamburger = document.getElementById(''hamburger'');
  if (hamburger) {
    hamburger.addEventListener(''click'', toggleMenu);
    hamburger.addEventListener(''keydown'', (e) => {
      if (e.key === ''Enter'' || e.key === '' '') {
        e.preventDefault();
        toggleMenu();
      }
    });
  }

  // Smooth scrolling
  document.querySelectorAll(''nav a[href^="#"]'').forEach(link => {
    link.addEventListener(''click'', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute(''href''));
      if (target) {
        target.scrollIntoView({ behavior: ''smooth'', block: ''start'' });
      }
      const nav = document.querySelector(''nav ul'');
      nav.classList.remove(''show'');
    });
  });

  // Reveal-on-scroll animations using IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(''visible'');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(''.reveal'').forEach(el => observer.observe(el));

  // Contact form validation
  const form = document.querySelector(''form'');
  if (form) {
    form.addEventListener(''submit'', function (e) {
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      const errors = [];
      if (!name) errors.push(''Name is required.'');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push(''Valid email is required.'');
      if (!message) errors.push(''Message cannot be empty.'');

      if (errors.length) {
        e.preventDefault();
        alert(errors.join(''\n''));
      }
    });
  }
});
