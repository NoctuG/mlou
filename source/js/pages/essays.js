(function () {
  function init() {
    if (typeof showQexoTalks === 'function') {
      showQexoTalks('qexot', 'https://hexo-cms-web.vercel.app/', 5);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
