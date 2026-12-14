(function () {
  var input = document.getElementById('pf-search-input');
  var list = document.getElementById('pf-search-results');
  if (!input || !list) return;
  var index = null;
  function load(cb) {
    if (index) return cb();
    fetch('/search.json').then(function (r) { return r.json(); })
      .then(function (d) { index = d; cb(); })
      .catch(function () { index = []; cb(); });
  }
  function render(q) {
    q = q.trim().toLowerCase();
    list.innerHTML = '';
    if (!q) { list.hidden = true; return; }
    var hits = index.filter(function (i) {
      return (i.title + ' ' + i.text).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 8);
    if (!hits.length) {
      var li = document.createElement('li'); li.className = 'pf-search__none'; li.textContent = 'No matches.'; list.appendChild(li);
    }
    hits.forEach(function (h) {
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = h.url; a.textContent = h.title; li.appendChild(a); list.appendChild(li);
    });
    list.hidden = false;
  }
  input.addEventListener('input', function () { load(function () { render(input.value); }); });
})();
