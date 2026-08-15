
const toggles = document.querySelectorAll('.case-toggle');

toggles.forEach(toggle => {
  toggle.addEventListener('click', () => {
    const body = toggle.nextElementSibling;
    const plus = toggle.querySelector('.case-plus');
    const isOpen = body.classList.contains('open');

    body.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(!isOpen));
    plus.textContent = isOpen ? '+' : '−';
  });
});

window.addEventListener('scroll', () => {
  const doc = document.documentElement;
  const scrolled = doc.scrollTop;
  const height = doc.scrollHeight - doc.clientHeight;
  const pct = height > 0 ? (scrolled / height) * 100 : 0;
  document.getElementById('progressBar').style.width = pct + '%';
});
