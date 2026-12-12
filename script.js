// Portfolio behaviour: theme toggle, mobile nav, scroll reveal, skill tabs
// (with arrow-key nav), project filters, copy email.
(function () {
  'use strict';

  var root = document.documentElement;

  /* ── Theme toggle ─────────────────────────────── */
  var toggle = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');
  function syncToggleIcon() {
    var dark = root.dataset.theme === 'dark';
    if (toggle && themeIcon) {
      var use = themeIcon.querySelector('use');
      if (use) use.setAttribute('href', dark ? '#i-sun' : '#i-moon');
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }
  syncToggleIcon();
  if (toggle) {
    toggle.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
      syncToggleIcon();
    });
  }

  /* ── Mobile nav ───────────────────────────────── */
  var menuBtn = document.getElementById('menuToggle');
  var menuIcon = document.getElementById('menuIcon');
  var nav = document.getElementById('mainNav');
  function setMenuState(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    var use = menuIcon && menuIcon.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenuState(!nav.classList.contains('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenuState(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenuState(false);
        menuBtn.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(e.target) || menuBtn.contains(e.target)) return;
      setMenuState(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 760 && nav.classList.contains('open')) setMenuState(false);
    });
  }

  /* ── Scroll reveal ────────────────────────────── */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── Active nav link on scroll ────────────────── */
  var navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  var sections = Array.prototype.map.call(navLinks, function (a) {
    return document.querySelector(a.getAttribute('href'));
  }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ── Skill tabs (click + ArrowLeft/ArrowRight) ── */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-tab]'));
  function activateTab(tab) {
    tabs.forEach(function (t) {
      var active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll('.tab-pane').forEach(function (pane) {
      var show = pane.id === tab.dataset.tab;
      pane.classList.toggle('active', show);
      pane.hidden = !show;
      pane.setAttribute('aria-hidden', String(!show));
    });
  }
  if (tabs.length) activateTab(tabs[0]);
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('click', function () { activateTab(tab); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      activateTab(tabs[next]);
    });
  });

  /* ── Project filters ──────────────────────────── */
  var filters = document.querySelectorAll('.filter[data-filter]');
  var cards = document.querySelectorAll('.project-card');
  var noResults = document.getElementById('noResults');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var value = btn.dataset.filter;
      var visible = 0;
      cards.forEach(function (card) {
        var cats = (card.dataset.category || '').split(/\s+/);
        var show = value === 'all' || cats.indexOf(value) !== -1;
        card.hidden = !show;
        if (show) visible++;
      });
      if (noResults) noResults.hidden = visible !== 0;
    });
  });

  /* ── Copy email ───────────────────────────────── */
  var copyBtn = document.getElementById('copyEmail');
  var copyLabel = document.getElementById('copyEmailLabel');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = 'abhishek10ygr@gmail.com';
      function done(ok) {
        if (copyLabel) copyLabel.textContent = ok ? 'Copied to clipboard' : email;
        setTimeout(function () {
          if (copyLabel) copyLabel.textContent = 'Click to copy the address';
        }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
      } else { done(false); }
    });
  }

  /* ── Footer year ──────────────────────────────── */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
