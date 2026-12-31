(() => {
  const key = 'wendy-theme';
  const root = document.documentElement;
  const browserColor = document.querySelector('meta[name="theme-color"]');
  let preference = 'light';
  let toggle;

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch { /* The current page can still switch themes without storage. */ }

  function apply() {
    const dark = preference === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    browserColor.content = dark ? '#181324' : '#f2eef8';
    if (toggle) {
      const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
    }
  }

  apply();
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'button button-quiet theme-toggle';
    toggle.innerHTML = '<svg class="icon theme-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 15.3A8.5 8.5 0 0 1 8.7 3.6a8.5 8.5 0 1 0 11.7 11.7Z"/></svg><svg class="icon theme-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>';
    toggle.addEventListener('click', () => {
      preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch { /* Keep the in-page selection. */ }
      apply();
    });
    apply();
    document.querySelector('.nav-actions').prepend(toggle);
  });
})();
