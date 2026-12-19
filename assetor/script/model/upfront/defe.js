(() => {
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateRailSection(section) {
    const fills = Array.from(section.querySelectorAll(".line .fill"));
    const rows = Array.from(section.querySelectorAll(".row"));
    if (!fills.length && !rows.length) return;

    const reduced = prefersReducedMotion();
    const viewportAnchor = window.innerHeight * 0.55;

    fills.forEach((fill) => {
      if (reduced) {
        fill.style.transform = "scaleY(1)";
        return;
      }

      const track = fill.parentElement;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const total = rect.height || 1;
      const progress = Math.max(0, Math.min(1, (viewportAnchor - rect.top) / total));

      fill.style.transform = `scaleY(${progress.toFixed(4)})`;
    });

    rows.forEach((row) => {
      const ring = row.querySelector(".ring");
      if (!ring) return;

      const rect = ring.getBoundingClientRect();
      const isActive = reduced || rect.top <= viewportAnchor;
      ring.classList.toggle("is-active", isActive);
    });
  }

  let rafId = null;

  function scheduleUpdate() {
    if (rafId !== null) return;
    rafId = window.requestAnimationFrame(() => {
      rafId = null;
      document.querySelectorAll(".raileds").forEach(updateRailSection);
    });
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  document.addEventListener("DOMContentLoaded", scheduleUpdate);
  document.addEventListener("htmx:afterSwap", scheduleUpdate);
  document.addEventListener("htmx:afterSettle", scheduleUpdate);

  scheduleUpdate();
})();