// Aplica o tema antes da primeira pintura, para a página não piscar.
(function () {
  var theme = null;
  try { theme = localStorage.getItem('theme'); } catch (e) { /* armazenamento bloqueado */ }
  if (theme !== 'light' && theme !== 'dark') {
    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  document.documentElement.dataset.theme = theme;
})();
