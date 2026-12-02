// Copy button for the BibTeX block.
document.querySelectorAll('[data-copy]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var text = document.getElementById(btn.dataset.copy).textContent;
    navigator.clipboard.writeText(text).then(function () {
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = 'Copy'; }, 2000);
    });
  });
});

// Show/hide the LLM rows of the results table.
document.querySelectorAll('[data-toggle-rows]').forEach(function (btn) {
  var rows = document.getElementById(btn.getAttribute('aria-controls'));
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') !== 'true';
    rows.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = (open ? 'Hide' : 'Show') + ' LLM results (modality ablation)';
  });
});

// Theme toggle. The inline script in <head> sets the initial data-theme; a click saves an explicit choice.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector('.theme-toggle');
  function sync() {
    var dark = root.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
  // Follow system changes until the user picks a theme.
  if (window.matchMedia) {
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (err) {}
      if (saved) return;
      root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      sync();
    });
  }
  sync();
})();
