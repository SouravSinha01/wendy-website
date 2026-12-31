const tour = document.querySelector('.feature-tour');
const track = tour.querySelector('.tour-track');
const slides = [...track.children];
const picks = [...tour.querySelectorAll('.tour-picks button')];
const [previous, next] = tour.querySelectorAll('[data-step]');
const autoplayButton = tour.querySelector('.tour-autoplay');
const status = tour.querySelector('.tour-status');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let active = -1;
let requested = null;
let autoplay = !reduced.matches;
let visible = false;
let hovered = false;
let timer;

function sync() {
  const index = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / track.clientWidth)));
  if (index === requested) requested = null;
  if (index === active) return;
  active = index;
  picks.forEach((pick, i) => pick.setAttribute('aria-pressed', String(i === index)));
  previous.setAttribute('aria-disabled', String(index === 0));
  next.setAttribute('aria-disabled', String(index === slides.length - 1));
  status.textContent = `${index + 1} of ${slides.length}: ${picks[index].textContent}`;
}

function go(index, instant = false) {
  requested = Math.max(0, Math.min(slides.length - 1, index));
  if (requested === active && Math.abs(track.scrollLeft - requested * track.clientWidth) < 1) {
    requested = null;
    return;
  }
  track.scrollTo({ left: requested * track.clientWidth, behavior: instant || reduced.matches ? 'instant' : 'smooth' });
}

function schedule() {
  clearTimeout(timer);
  const running = autoplay && visible && !document.hidden && !hovered && !tour.matches(':focus-within');
  status.setAttribute('aria-live', running ? 'off' : 'polite');
  if (!running) return;
  timer = setTimeout(() => {
    const wrap = active === slides.length - 1;
    go(wrap ? 0 : active + 1, wrap);
    schedule();
  }, 7000);
}

function updateAutoplay() {
  autoplayButton.textContent = autoplay ? 'Pause autoplay' : 'Start autoplay';
  schedule();
}

picks.forEach((pick, i) => pick.addEventListener('click', () => go(i)));
previous.addEventListener('click', () => go((requested ?? active) - 1));
next.addEventListener('click', () => go((requested ?? active) + 1));
track.addEventListener('scroll', () => { sync(); schedule(); }, { passive: true });
track.addEventListener('pointerdown', () => { requested = null; }, { passive: true });
track.addEventListener('keydown', event => {
  const steps = { ArrowLeft: -1, ArrowRight: 1 };
  if (!(event.key in steps)) return;
  event.preventDefault();
  go((requested ?? active) + steps[event.key]);
});
autoplayButton.addEventListener('click', () => { autoplay = !autoplay; updateAutoplay(); });
tour.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') { hovered = true; schedule(); }
});
tour.addEventListener('pointerleave', () => { hovered = false; schedule(); });
tour.addEventListener('focusin', schedule);
tour.addEventListener('focusout', () => queueMicrotask(schedule));
document.addEventListener('visibilitychange', schedule);
reduced.addEventListener('change', event => {
  if (event.matches) autoplay = false;
  updateAutoplay();
});
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  schedule();
}).observe(track);
sync();
updateAutoplay();
tour.querySelector('.tour-arrows').hidden = tour.querySelector('.tour-picks').hidden = status.hidden = false;
