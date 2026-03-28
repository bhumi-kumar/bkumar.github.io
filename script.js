document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  initializeNavigationMenu();
  initializeProjectFilters();
});

function initializeNavigationMenu() {
  const navbar = document.querySelector('.navbar');
  const toggleButton = document.querySelector('.nav-toggle');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

  if (!navbar || !toggleButton) {
    return;
  }

  toggleButton.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('menu-open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
    toggleButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('menu-open');
      toggleButton.setAttribute('aria-expanded', 'false');
      toggleButton.setAttribute('aria-label', 'Open navigation menu');
    });
  });
}

function initializeProjectFilters() {
  const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const allButton = filterButtons.find((button) => button.dataset.filter === 'all');

  if (filterButtons.length === 0 || projectCards.length === 0) {
    return;
  }

  function applyProjectFilters() {
    const activeFilters = filterButtons
      .filter((button) => button !== allButton && button.classList.contains('active'))
      .map((button) => button.dataset.filter)
      .filter(Boolean);

    const showAll = activeFilters.length === 0;

    if (allButton) {
      allButton.classList.toggle('active', showAll);
    }

    projectCards.forEach((card) => {
      const cardTags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
      const isMatch = showAll || activeFilters.some((filter) => cardTags.includes(filter));
      card.classList.toggle('is-hidden', !isMatch);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedFilter = button.dataset.filter || 'all';

      if (selectedFilter === 'all') {
        filterButtons.forEach((chip) => {
          chip.classList.toggle('active', chip === allButton);
        });
        applyProjectFilters();
        return;
      }

      button.classList.toggle('active');

      if (allButton) {
        allButton.classList.remove('active');
      }

      applyProjectFilters();
    });
  });

  applyProjectFilters();
}
