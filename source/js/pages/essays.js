(function () {
  function init() {
    var target = document.getElementById('qexot');
    if (!target || typeof showQexoTalks !== 'function') return;

    // Retain the archived entries as a fallback if the request fails.
    var page = target.closest('.page-template-container');
    var dateNode = page && page.querySelector('.essay-date');
    var fallback = dateNode && dateNode.closest('ul');
    if (fallback) fallback.style.removeProperty('display');

    showQexoTalks('qexot', 'https://hexo-cms-web.vercel.app', 5);
    var observer = new MutationObserver(function () {
      if (!target.querySelector('.qexot-list')) return;
      if (fallback) fallback.style.display = 'none';
      // Preserve line breaks in imported plain-text essays, including rerenders.
      target.querySelectorAll('.datacont').forEach(function (el) {
        el.style.whiteSpace = 'pre-line';
      });
    });
    observer.observe(target, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
