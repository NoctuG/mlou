(function () {
  function init() {
    if (typeof loadQexoFriends === 'function') {
      loadQexoFriends('qexo-friends', 'https://admin.mlou.xyz/');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
