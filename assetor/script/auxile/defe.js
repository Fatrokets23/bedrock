function change_mode() {

    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme-mode', next);

    console.log('loaded');
}
document.addEventListener("click", (event) => {
  const toggle = event.target.closest("#lang-toggle");
  const list = document.getElementById("lang-list");

  if (toggle && list) {
    const nextOpen = list.hidden;
    list.hidden = !nextOpen;
    toggle.setAttribute("aria-expanded", String(nextOpen));
    return;
  }

  if (list && !list.hidden && !event.target.closest(".lang-menu")) {
    list.hidden = true;
    document.getElementById("lang-toggle")?.setAttribute("aria-expanded", "false");
  }

  const navToggle = event.target.closest("#nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (navToggle && nav) {
    const nextOpen = nav.classList.contains("hidden");
    nav.classList.toggle("hidden", !nextOpen);
    navToggle.setAttribute("aria-expanded", String(nextOpen));
    return;
  }

  if (nav && !nav.classList.contains("hidden") && !event.target.closest("#primary-nav")) {
    nav.classList.add("hidden");
    document.getElementById("nav-toggle")?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("htmx:afterSwap", (event) => {
  const xhr = event.detail?.xhr;
  if (!xhr || !xhr.responseText) return;

  const doc = new DOMParser().parseFromString(xhr.responseText, "text/html");
  const lang = doc.documentElement.getAttribute("lang");
  const dir = doc.documentElement.getAttribute("dir");

  if (lang) document.documentElement.lang = lang;
  if (dir) document.documentElement.dir = dir;

  const list = document.getElementById("lang-list");
  const toggle = document.getElementById("lang-toggle");
  if (list) list.hidden = true;
  if (toggle) toggle.setAttribute("aria-expanded", "false");

  const nav = document.getElementById("primary-nav");
  const navToggle = document.getElementById("nav-toggle");
  if (nav) nav.classList.add("hidden");
  if (navToggle) navToggle.setAttribute("aria-expanded", "false");
});