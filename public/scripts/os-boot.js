(function () {
  var root = document.documentElement;
  function finish(state) {
    if (root.dataset.bootState !== 'show') return;
    root.dataset.bootState = state;
    root.dataset.osBootFinished = 'true';
    root.removeAttribute('data-os-boot');
    var overlay = document.querySelector('[data-os-boot]');
    if (overlay) overlay.classList.remove('is-leaving');
  }
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.dataset.bootState = 'skipped';
      return;
    }
    if (sessionStorage.getItem('advegen:booted') === '1') {
      root.dataset.bootState = 'skipped';
      return;
    }
    sessionStorage.setItem('advegen:booted', '1');
    root.dataset.bootState = 'show';
    root.dataset.osBoot = 'show';
    window.setTimeout(function () {
      finish('done');
    }, 1800);
    var bindCancel = function () {
      var overlay = document.querySelector('[data-os-boot]');
      if (!overlay) return;
      overlay.addEventListener('click', function () {
        finish('cancelled');
      });
    };
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', bindCancel, { once: true });
    } else {
      bindCancel();
    }
  } catch (error) {
    root.dataset.bootState = 'skipped';
  }
})();
