(() => {
  const root = document.documentElement;
  const applePlatform = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || "");
  document.querySelectorAll('[data-search-kbd]').forEach((node) => {
    node.textContent = applePlatform ? '⌘K' : 'Ctrl+K';
  });
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    try { localStorage.setItem('rumahl-dev-theme', theme); } catch {}
    if (themeToggle) themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  };
  if (themeToggle) {
    themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
    themeToggle.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  const navFilter = document.querySelector('[data-nav-filter]');
  if (navFilter) {
    const groups = [...document.querySelectorAll('#sidebar .nav-group')];
    navFilter.addEventListener('input', () => {
      const query = navFilter.value.trim().toLowerCase();
      groups.forEach((group) => {
        let visible = 0;
        group.querySelectorAll('li').forEach((item) => {
          const match = !query || item.textContent.toLowerCase().includes(query);
          item.hidden = !match;
          if (match) visible += 1;
        });
        group.hidden = visible === 0;
        if (query) group.open = true;
      });
    });
  }

  const changelogFilters = [...document.querySelectorAll('[data-changelog-filter]')];
  if (changelogFilters.length) {
    const entries = [...document.querySelectorAll('.changelog-item')];
    const count = document.querySelector('[data-changelog-count]');
    const empty = document.querySelector('[data-changelog-empty]');
    const apply = (filter) => {
      let shown = 0;
      entries.forEach((entry) => {
        const categories = (entry.dataset.categories || '').split(' ').filter(Boolean);
        const match = filter === 'all' || categories.includes(filter);
        entry.hidden = !match;
        if (match) shown += 1;
      });
      if (count) count.textContent = `${shown} ${shown === 1 ? 'entry' : 'entries'}`;
      if (empty) empty.hidden = shown > 0;
      changelogFilters.forEach((button) => button.setAttribute('data-active', String(button.dataset.changelogFilter === filter)));
    };
    changelogFilters.forEach((button) => button.addEventListener('click', () => {
      apply(button.dataset.changelogFilter);
      if (document.body.classList.contains('menu-open')) {
        document.body.classList.remove('menu-open');
        const menuToggle = document.querySelector('[data-menu-toggle]');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      }
    }));
    apply('all');
  }

  document.querySelectorAll('[data-copy-link]').forEach((button) => {
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        const label = button.querySelector('span');
        if (label) {
          const previous = label.textContent;
          label.textContent = 'Link copied';
          setTimeout(() => { label.textContent = previous; }, 1500);
        }
      } catch {}
    });
  });

  document.querySelectorAll('[data-feedback]').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-feedback]').forEach((item) => item.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      const note = document.querySelector('[data-feedback-note]');
      if (note) note.hidden = false;
    });
  });

  const menu = document.querySelector('[data-menu-toggle]');
  const closeMenu = () => {
    document.body.classList.remove('menu-open');
    if (menu) menu.setAttribute('aria-expanded', 'false');
  };
  document.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) closeMenu();
  });
  if (menu) {
    menu.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.querySelectorAll('#sidebar a').forEach((a) => a.addEventListener('click', closeMenu));
  }

  // The home navigation is a bottom sheet: drag its grabber down to close.
  const sheet = document.querySelector('[data-sheet]');
  const grab = document.querySelector('[data-sheet-grab]');
  if (sheet && grab) {
    let drag = null;
    const finishDrag = (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const distance = drag.dy;
      drag = null;
      if (event.type === 'pointerup' && distance > 90) {
        document.body.classList.remove('menu-open');
        if (menu) {
          menu.setAttribute('aria-expanded', 'false');
          menu.setAttribute('aria-label', 'Open menu');
        }
      }
      sheet.style.transition = '';
      sheet.style.transform = '';
    };
    grab.addEventListener('pointerdown', (event) => {
      if (!document.body.classList.contains('menu-open')) return;
      drag = {id: event.pointerId, startY: event.clientY, dy: 0};
      grab.setPointerCapture?.(event.pointerId);
      sheet.style.transition = 'none';
    });
    grab.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      drag.dy = Math.max(0, event.clientY - drag.startY);
      sheet.style.transform = `translateY(${drag.dy}px)`;
    });
    grab.addEventListener('pointerup', finishDrag);
    grab.addEventListener('pointercancel', finishDrag);
  }

  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const figure = button.closest('[data-code]');
      const text = figure?.querySelector('pre code')?.textContent ?? '';
      try {
        await navigator.clipboard.writeText(text);
        const label = button.querySelector('span');
        if (label) label.textContent = 'Copied';
        button.classList.add('copied');
        setTimeout(() => {
          if (label) label.textContent = 'Copy';
          button.classList.remove('copied');
        }, 1600);
      } catch {}
    });
  });

  document.querySelectorAll('[data-tabs]').forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll('[role=tab]')];
    const panels = [...tabs.querySelectorAll('[data-panel]')];
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons.forEach((b, i) => { b.setAttribute('aria-selected', String(i === index)); });
        panels.forEach((p, i) => { p.hidden = i !== index; });
      });
    });
  });

  const tocLinks = [...document.querySelectorAll('[data-toc-link]')];
  if (tocLinks.length) {
    const targets = tocLinks.map((link) => document.getElementById(link.dataset.tocLink)).filter(Boolean);
    const setActive = (id) => {
      tocLinks.forEach((link) => link.classList.toggle('active', link.dataset.tocLink === id));
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      }, {rootMargin: '-80px 0px -68% 0px', threshold: [0, 1]});
      targets.forEach((target) => observer.observe(target));
    }
  }

  const overlay = document.querySelector('[data-search-overlay]');
  const input = document.querySelector('[data-search-input]');
  const resultsBox = document.querySelector('[data-search-results]');
  let index = null;
  let active = 0;
  let matches = [];

  async function loadIndex() {
    if (index) return index;
    try {
      const response = await fetch('/assets/search-index.json');
      index = await response.json();
    } catch {
      index = [];
    }
    return index;
  }

  function renderResults(query) {
    if (!resultsBox) return;
    if (!query.trim()) {
      resultsBox.innerHTML = '<p class="search-hint">Start typing to search the documentation.</p>';
      matches = [];
      return;
    }
    const q = query.toLowerCase();
    const scored = (index || [])
      .map((entry) => {
        const title = entry.title.toLowerCase();
        const description = entry.description.toLowerCase();
        const href = entry.href.toLowerCase();
        const haystack = `${entry.title} ${entry.description} ${entry.group} ${entry.keywords}`.toLowerCase();
        if (!haystack.includes(q)) return null;
        const score = title.includes(q) ? 0 : description.includes(q) ? 1 : href.includes(q) ? 2 : 3;
        return {entry, score};
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score || a.entry.title.localeCompare(b.entry.title));
    matches = scored.slice(0, 9).map((item) => item.entry);
    if (!matches.length) {
      resultsBox.innerHTML = '<p class="search-hint">No results. Try “manifest”, “capability” or “OIDC”.</p>';
      return;
    }
    active = 0;
    resultsBox.innerHTML = matches.map((entry, i) => `<a class="search-result${i === 0 ? ' active' : ''}" href="${entry.href}" data-result="${i}"><strong>${entry.title}</strong><span>${entry.description}</span><small>${entry.group}</small></a>`).join('');
    resultsBox.querySelectorAll('[data-result]').forEach((link) => link.addEventListener('mouseenter', () => {
      active = Number(link.dataset.result);
      resultsBox.querySelectorAll('.search-result').forEach((el, i) => el.classList.toggle('active', i === active));
    }));
  }

  async function openSearch() {
    if (!overlay || !input) return;
    closeMenu();
    await loadIndex();
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    input.value = '';
    renderResults('');
    setTimeout(() => input.focus(), 20);
  }
  function closeSearch() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
  }
  document.querySelectorAll('[data-search-open]').forEach((button) => button.addEventListener('click', openSearch));
  if (overlay) {
    overlay.addEventListener('click', (event) => { if (event.target === overlay) closeSearch(); });
    overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeSearch));
  }
  if (input) {
    input.addEventListener('input', () => renderResults(input.value));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') return closeSearch();
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!matches.length) return;
        active = (active + (event.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
        resultsBox.querySelectorAll('.search-result').forEach((el, i) => el.classList.toggle('active', i === active));
        resultsBox.querySelector(`[data-result="${active}"]`)?.scrollIntoView({block: 'nearest'});
      }
      if (event.key === 'Enter' && matches[active]) window.location.href = matches[active].href;
    });
  }
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openSearch();
    } else if (event.key === 'Escape') {
      closeSearch();
      closeMenu();
    } else if (event.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) {
      event.preventDefault();
      openSearch();
    }
  });
})();
