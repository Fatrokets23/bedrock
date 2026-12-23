document.addEventListener("click", (event) => {
    const toggle = event.target.closest('#vuln-toggle');
    if (!toggle) return;

    const list = document.getElementById("security-update-list");
    if (!list) return;

    const is_hidden = list.classList.toggle("hidden");
    toggle.setAttribute("aria-expanded", String(!is_hidden));
})