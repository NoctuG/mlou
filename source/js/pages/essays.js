(function () {
  function init() {
    if (typeof showQexoTalks === 'function') {
      showQexoTalks('qexot', 'https://admin.mlou.xyz/', 5);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
