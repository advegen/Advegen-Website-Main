(function () {
  try {
    if (localStorage.getItem('advegen:sidebar') === 'collapsed') {
      document.documentElement.dataset.side = 'collapsed';
    }
  } catch (error) {
    /* storage unavailable: sidebar stays expanded */
  }
})();
