(function () {
  try {
    var stored = localStorage.getItem('advegen:theme');
    var theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    /* storage unavailable: default styling stays in place */
  }
})();
