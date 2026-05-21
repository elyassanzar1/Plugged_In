// ---------- year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- mobile nav ----------
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// ---------- menu category filter ----------
const tabs = document.querySelectorAll('.menu-tab');
const groups = document.querySelectorAll('.menu-group');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('is-active'));
    tab.classList.add('is-active');
    const f = tab.dataset.filter;
    groups.forEach(g => {
      g.style.display = (f === 'all' || g.dataset.cat === f) ? '' : 'none';
    });
  });
});

// ---------- scroll reveal ----------
const revealTargets = document.querySelectorAll(
  '.pop-card, .menu-group, .review, .order-btn, .section-head, .visit-info, .visit-map'
);
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => io.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in'));
}
