// Scroll drives the diorama's own timeline: t runs from just before the scanner
// engages (room normal) to the moment the whole room is twin with its data tags.
// The scene is a pure function of t, so scrolling back and forth is exact.
(function () {
  const T0 = 3.3; // room normal, scanner about to engage
  const T1 = 6.45; // scan complete, every tag open
  const section = document.getElementById('scrolly');
  const label = document.getElementById('scan-label');
  const bar = document.getElementById('scan-bar');
  const d = window.__diorama;

  if (!d || typeof d.freeze !== 'function') {
    // No WebGL: show the rendered loop instead.
    document.documentElement.classList.add('no-webgl');
    document.getElementById('stage').hidden = true;
    const v = document.getElementById('fallback');
    v.hidden = false;
    v.play().catch(() => {});
    return;
  }

  let pending = false;
  let last = -1;
  function progress() {
    const r = section.getBoundingClientRect();
    const span = section.offsetHeight - window.innerHeight;
    return Math.min(1, Math.max(0, -r.top / Math.max(1, span)));
  }
  function render() {
    pending = false;
    const p = progress();
    if (Math.abs(p - last) < 0.0015) return;
    last = p;
    d.freeze(T0 + (T1 - T0) * p);
    bar.style.width = `${Math.round(p * 100)}%`;
    label.textContent = p < 0.02 ? 'Scroll to scan the room' : p < 0.98 ? `Scanning · ${Math.round(p * 100)}%` : 'Digital twin ready';
  }
  function request() {
    if (!pending) { pending = true; requestAnimationFrame(render); }
  }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', () => { last = -1; request(); });
  render();
})();
