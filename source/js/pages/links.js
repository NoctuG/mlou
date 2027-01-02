(function () {
  function init() {
    if (typeof loadQexoFriends === 'function') {
      loadQexoFriends('qexo-friends', 'https://hexo-cms-web.vercel.app/');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
