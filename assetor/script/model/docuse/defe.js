const closeDropdowns = (exceptBtn = null) => {
    document.querySelectorAll("[data-drop-toggle]").forEach((btn) => {
        if (btn === exceptBtn) return;
        btn.setAttribute("aria-expanded", "false");
        document.getElementById(btn.dataset.dropToggle)?.classList.add("hidden");
    });
};

const activateAtlasItem = (item) => {
    if (!item) return;

    document.querySelectorAll("[data-atlas-item]").forEach((el) => {
        el.setAttribute("data-active", String(el === item));
    });

    const img = document.getElementById("atlas-preview-img");
    const code = document.getElementById("atlas-preview-code");
    const title = document.getElementById("atlas-preview-title");
    const link = document.getElementById("atlas-preview-link");
    const mediaLink = document.getElementById("atlas-preview-media");

    if (img && item.dataset.atlasCover) {
        img.src = item.dataset.atlasCover;
        img.alt = item.dataset.atlasTitle || "";
    }
    if (code) code.textContent = item.dataset.atlasCode || "";
    if (title) title.textContent = item.dataset.atlasTitle || "";
    if (link && item.dataset.atlasUrl) link.href = item.dataset.atlasUrl;
    if (mediaLink && item.dataset.atlasUrl) mediaLink.href = item.dataset.atlasUrl;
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

    // 2. Interactive Atlas Stage (klik item kiri -> ganti peta kanan)
    const atlasItem = event.target.closest("[data-atlas-item]");
    if (atlasItem && !event.target.closest("a")) {
        activateAtlasItem(atlasItem);
        return;
    }

    // 3. Filter Manual A-Z (Index Page)
    const alphaBtn = event.target.closest("[data-manual-letter]");
    if (alphaBtn) {
        const letter = alphaBtn.dataset.manualLetter;
        document.querySelectorAll("[data-manual-letter]").forEach((b) => {
            b.setAttribute("aria-pressed", String(b === alphaBtn));
        });

        let visible = 0;
        document.querySelectorAll("#manual-list [data-letter]").forEach((item) => {
            const show = letter === "all" || item.dataset.letter === letter;
            item.classList.toggle("hidden", !show);
            if (show) visible += 1;
        });

        const glyph = document.getElementById("manual-active-glyph");
        const count = document.getElementById("manual-active-count");
        if (glyph) glyph.textContent = letter === "all" ? "A–Z" : letter.toUpperCase();
        if (count) {
            const num = String(visible).padStart(2, "0");
            count.textContent = letter === "all"
                ? `${num} Manual Entries`
                : `Letter ${letter.toUpperCase()} · ${num} ${visible === 1 ? "Entry" : "Entries"}`;
        }
        return;
    }

    // 4. Toggle Dropdown (Chapter & Version)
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

    // 5. Klik di luar -> tutup semua dropdown
    if (!event.target.closest(".ver-drop")) {
        closeDropdowns();
    }
});

// Hover item kiri juga ganti peta kanan
document.addEventListener("mouseover", (event) => {
    const item = event.target.closest("[data-atlas-item]");
    if (item && item.getAttribute("data-active") !== "true") {
        activateAtlasItem(item);
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeDropdowns();
    }
});
