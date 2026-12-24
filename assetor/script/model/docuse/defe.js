const closeDropdowns = (exceptBtn = null) => {
    document.querySelectorAll("[data-drop-toggle]").forEach((btn) => {
        if (btn === exceptBtn) return;
        btn.setAttribute("aria-expanded", "false");
        document.getElementById(btn.dataset.dropToggle)?.classList.add("hidden");
    });
};

document.addEventListener("click", (event) => {
    // 1. Switch Tab Sidebar (Manual | Package)
    const tab = event.target.closest("[data-side-tab]");
    if (tab) {
        document.querySelectorAll("[data-side-tab]").forEach((t) => {
            const active = t === tab;
            t.setAttribute("aria-selected", String(active));
            document.getElementById(t.dataset.sideTab)?.classList.toggle("hidden", !active);
        });
        return;
    }

    // 2. Toggle Dropdown (Chapter & Version)
    const btn = event.target.closest("[data-drop-toggle]");
    if (btn) {
        const menu = document.getElementById(btn.dataset.dropToggle);
        closeDropdowns(btn);
        if (menu) {
            const isHidden = menu.classList.toggle("hidden");
            btn.setAttribute("aria-expanded", String(!isHidden));
        }
        return;
    }

    // 3. Klik di luar -> tutup semua dropdown
    if (!event.target.closest(".ver-drop")) {
        closeDropdowns();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeDropdowns();
    }
});
