import { mountDeepSea } from '../deep-sea/deep-sea.mjs';
const ko = document.documentElement.lang === 'ko';
const dialog = document.getElementById('details');
let lastFocus;
for (const card of document.querySelectorAll('[data-project]')) {
  card.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog?.showModal) return;
    event.preventDefault();
    lastFocus = card;
    const p = card.dataset;
    document.getElementById('modal-type').textContent = p.kind;
    document.getElementById('modal-title').textContent = p.title;
    const image = document.getElementById('modal-image');
    image.src = p.image;
    image.alt = p.title;
    document.getElementById('modal-desc').textContent = p.full;
    const project = document.getElementById('modal-project');
    project.href = card.href;
    project.removeAttribute('target');
    const repo = document.getElementById('modal-repo');
    repo.hidden = !p.repo;
    if (p.repo) repo.href = 'https://github.com/MarcoYou/' + p.repo;
    else repo.removeAttribute('href');
    dialog.showModal();
  });
}
document.getElementById('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => lastFocus?.focus());
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !reduced.matches) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); } });
  }, {threshold:.08});
  document.querySelectorAll('.reveal').forEach(el => { el.classList.add('ready'); io.observe(el); });
  setTimeout(() => document.querySelectorAll('.reveal.ready:not(.in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }), 700);
}
let deepSea;
const motion = document.getElementById('motion');
let paused = reduced.matches;
function syncMotion() {
  motion.setAttribute('aria-pressed', String(paused));
  motion.textContent = paused ? (ko ? '모션 켜기' : 'Resume motion') : (ko ? '모션 끄기' : 'Pause motion');
  motion.disabled = reduced.matches;
  if (paused) { deepSea?.destroy(); deepSea = undefined; }
  else if (!deepSea) deepSea = mountDeepSea({
    targetSelector: '.project,.nav a[href^="#"],.intro-links a[href^="#"]',
    deferSelector: '.project',
    ariaLabel: ko ? '숫자 바다 이펙트 실행' : 'Trigger Deep Sea effect'
  });
}
motion.addEventListener('click', () => { paused = !paused; syncMotion(); });
reduced.addEventListener('change', () => { paused = reduced.matches; syncMotion(); });
syncMotion();
