// cursor glow orb
const glow = document.getElementById('cursorGlow');
let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
(function loop() {
  gx += (tx - gx) * 0.18; gy += (ty - gy) * 0.18;
  glow.style.left = gx + 'px'; glow.style.top = gy + 'px';
  requestAnimationFrame(loop);
})();

// scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// journey tabs
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('is-active'));
  tab.classList.add('is-active');
  document.querySelectorAll('.timeline').forEach(tl => tl.classList.remove('is-active'));
  const pane = document.getElementById('tab-' + tab.dataset.tab);
  pane.classList.add('is-active');
  pane.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
}));

// copy email
const copyBtn = document.getElementById('copyEmail');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    const old = copyBtn.textContent;
    copyBtn.textContent = 'Copied ✓';
    setTimeout(() => copyBtn.textContent = old, 1800);
  } catch {
    location.href = 'mailto:' + copyBtn.dataset.email;
  }
});

// mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open'); links.classList.remove('open');
}));
