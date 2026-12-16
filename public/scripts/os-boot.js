(function () {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (sessionStorage.getItem('advegen:booted') === '1') return;
    document.documentElement.dataset.osBoot = 'show';
    sessionStorage.setItem('advegen:booted', '1');
    window.setTimeout(function () {
      var root = document.documentElement;
      if (root.dataset.osBoot === 'show' || root.dataset.osBoot === 'done') {
        root.removeAttribute('data-os-boot');
      }
    }, 3600);
  } catch (error) {
    /* storage unavailable: skip the boot screen */
  }
})();
