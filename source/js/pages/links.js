(function () {
  function init() {
    var target = document.getElementById('qexo-friends');
    if (!target || typeof loadQexoFriends !== 'function') return;

    // Keep the archived theme data visible until Qexo returns successfully.
    var page = target.closest('.page-template-container');
    var fallback = page && page.querySelector('.friends-link-container');
    var fallbackItems = fallback ? Array.from(fallback.children).filter(function (el) {
      return el.tagName !== 'H1';
    }) : [];
    fallbackItems.forEach(function (el) { el.style.removeProperty('display'); });

    loadQexoFriends('qexo-friends', 'https://hexo-cms-web.vercel.app');
    var observer = new MutationObserver(function () {
      if (target.querySelector('.qexo_loading')) return;
      // Qexo is authoritative, including a deliberately empty list.
      fallbackItems.forEach(function (el) { el.style.display = 'none'; });
      observer.disconnect();
    });
    observer.observe(target, { childList: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
