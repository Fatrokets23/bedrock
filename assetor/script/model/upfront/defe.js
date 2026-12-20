// RAILEDS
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

// PREVIEW

(() => {
  function syncPlayerState(player) {
    const video = player.querySelector(".media");
    const frame = player.querySelector(".frame");
    const center = player.querySelector(".center-play");
    const toggleBtn = player.querySelector('[data-action="toggle"]');
    if (!video || !frame) return;

    const playing = !video.paused && !video.ended;
    frame.classList.toggle("is-playing", playing);

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(playing));
      toggleBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
      const icon = toggleBtn.querySelector("i");
      if (icon) icon.className = playing ? "ph ph-pause-circle" : "ph ph-play-circle";
    }

    if (center) {
      const icon = center.querySelector("i");
      if (icon) icon.className = playing ? "ph ph-pause-circle" : "ph ph-play-circle";
    }
  }

  function bindPlayer(player) {
    if (player.dataset.bound === "1") return;
    player.dataset.bound = "1";

    const video = player.querySelector(".media");
    const frame = player.querySelector(".frame");
    if (!video || !frame) return;

    player.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-action]");
      if (!btn) return;

      const action = btn.dataset.action;
      if (action === "toggle") {
        if (video.paused) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      } else if (action === "fullscreen") {
        const target = frame;
        if (document.fullscreenElement === target) {
          document.exitFullscreen?.().catch(() => {});
        } else {
          target.requestFullscreen?.().catch(() => {});
        }
      }
    });

    ["play", "pause", "ended"].forEach((ev) => {
      video.addEventListener(ev, () => syncPlayerState(player));
    });

    syncPlayerState(player);
  }

  function initPlayers() {
    document.querySelectorAll(".rices").forEach(bindPlayer);
  }

  document.addEventListener("DOMContentLoaded", initPlayers);
  document.addEventListener("htmx:afterSwap", initPlayers);
  document.addEventListener("htmx:afterSettle", initPlayers);
  initPlayers();
})();