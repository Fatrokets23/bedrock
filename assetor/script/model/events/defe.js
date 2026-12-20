// TIMELINE
document.querySelectorAll('.timeline[data-per-page]').forEach((root) => {
  const nav = root.querySelector('.pagination');
  if (!nav) return;

  const totalPages = Number(nav.dataset.totalPages || 1);
  const items = [...root.querySelectorAll('.list > .item[data-page]')];
  const prevBtn = nav.querySelector('[data-page-prev]');
  const nextBtn = nav.querySelector('[data-page-next]');
  const pageBtns = [...nav.querySelectorAll('[data-page-btn]')];

  const setPage = (page) => {
    const target = Math.min(Math.max(page, 1), totalPages);
    root.dataset.page = String(target);

    items.forEach((item) => {
      item.hidden = Number(item.dataset.page) !== target;
    });

    pageBtns.forEach((btn) => {
      const num = Number(btn.dataset.pageBtn);
      if (num === target) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (prevBtn) prevBtn.disabled = target <= 1;
    if (nextBtn) nextBtn.disabled = target >= totalPages;
  };

  prevBtn?.addEventListener('click', () => setPage(Number(root.dataset.page) - 1));
  nextBtn?.addEventListener('click', () => setPage(Number(root.dataset.page) + 1));
  pageBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPage(Number(btn.dataset.pageBtn)));
  });
});