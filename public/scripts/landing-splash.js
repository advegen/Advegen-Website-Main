(function () {
  var root = document.documentElement;
  var KEY = 'advegen:landing-splash';
  var timer = null;

  function reduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function seen() {
    try {
      return sessionStorage.getItem(KEY) === '1';
    } catch (error) {
      return false;
    }
  }

  function markSeen() {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch (error) {
      /* storage unavailable */
    }
  }

  function finish() {
    if (root.dataset.landingSplash !== 'show') return;
    root.dataset.landingSplash = 'done';
    if (timer) {
      window.clearTimeout(timer);
      timer = null;
    }
    markSeen();
  }

  function bind(splash) {
    if (splash.dataset.splashBound === 'true') return;
    splash.dataset.splashBound = 'true';
    splash.addEventListener('click', finish);
  }

  function start() {
    var splash = document.querySelector('[data-landing-splash]');
    if (!splash) {
      if (root.dataset.landingSplash === 'show') root.dataset.landingSplash = 'skipped';
      return;
    }
    if (root.dataset.landingSplash === 'show') {
      bind(splash);
      if (!timer) timer = window.setTimeout(finish, 1000);
      return;
    }
    if (reduced() || seen()) {
      root.dataset.landingSplash = 'skipped';
      return;
    }
    root.dataset.landingSplash = 'show';
    bind(splash);
    timer = window.setTimeout(finish, 1000);
  }

  try {
    if ((location.pathname === '/' || location.pathname === '/index.html') && !reduced() && !seen()) {
      root.dataset.landingSplash = 'show';
    }
  } catch (error) {
    root.dataset.landingSplash = 'skipped';
  }

  document.addEventListener('DOMContentLoaded', start);
  document.addEventListener('astro:page-load', start);
})();
