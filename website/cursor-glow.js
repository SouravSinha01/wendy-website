const glowMotion = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let glow;
let glowFrame = 0;
let cursorX;
let cursorY;

function hideGlow() {
  cancelAnimationFrame(glowFrame);
  glowFrame = 0;
  glow?.classList.remove('is-visible');
}

window.addEventListener('pointermove', event => {
  if (!glowMotion.matches || event.pointerType !== 'mouse') return;
  cursorX = event.clientX;
  cursorY = event.clientY;
  if (glowFrame) return;
  glowFrame = requestAnimationFrame(() => {
    glowFrame = 0;
    if (!glow) {
      glow = document.createElement('div');
      glow.className = 'cursor-glow';
      glow.setAttribute('aria-hidden', 'true');
      document.body.prepend(glow);
    }
    glow.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    glow.classList.add('is-visible');
  });
}, { passive: true });

document.documentElement.addEventListener('pointerleave', hideGlow);
window.addEventListener('blur', hideGlow);
glowMotion.addEventListener('change', hideGlow);
