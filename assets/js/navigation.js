document.addEventListener('DOMContentLoaded', () => {
  const shell = document.getElementById('app-shell');
  const sidebar = document.getElementById('sidebar');
  const desktopToggle = document.getElementById('sidebar-toggle-btn');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  if (!shell || !sidebar || !desktopToggle || !mobileToggle) {
    throw new Error('Navigation controls are missing from the page.');
  }

  let collapsed = false;
  const backdrop = document.createElement('div');
  backdrop.className = 'mobile-nav-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  document.body.appendChild(backdrop);

  const invalidateMapSize = () => {
    if (window.geoMap && window.geoMap.map) window.geoMap.map.invalidateSize();
  };

  const closeMobileNav = () => {
    sidebar.classList.remove('open');
    backdrop.classList.remove('visible');
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-label', 'Open navigation menu');
  };

  desktopToggle.addEventListener('click', () => {
    collapsed = !collapsed;
    shell.classList.toggle('sidebar-collapsed', collapsed);
    setTimeout(invalidateMapSize, 250);
  });

  mobileToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    backdrop.classList.toggle('visible', isOpen);
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (isOpen) sidebar.querySelector('.nav-link')?.focus();
    setTimeout(invalidateMapSize, 250);
  });

  backdrop.addEventListener('click', closeMobileNav);
  sidebar.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('open')) {
      closeMobileNav();
      mobileToggle.focus();
    }
  });
});
