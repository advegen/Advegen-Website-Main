(function () {
  var themes = ['light-yellow', 'light-purple', 'purple-dark'];
  var theme = 'light-yellow';
  try {
    var stored = localStorage.getItem('advegen:appearance');
    if (stored === 'light') stored = 'light-yellow';
    if (stored === 'dark') stored = 'purple-dark';
    if (themes.indexOf(stored) !== -1) theme = stored;
  } catch (error) {
    theme = 'light-yellow';
  }
  document.documentElement.dataset.theme = theme;
})();
