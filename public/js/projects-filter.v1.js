(() => {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.project-card')];
  const emptyState = document.querySelector('#empty-state');

  if (!filters.length || !cards.length) return;

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;
      let visibleCount = 0;

      filters.forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });

      cards.forEach((card) => {
        const isVisible =
          selectedCategory === 'all' ||
          card.dataset.category === selectedCategory;

        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    });
  });
})();
