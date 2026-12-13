// Language filter for the writing page. Without JavaScript, all posts stay visible.
(function () {
  var group = document.getElementById('lang-filter');
  var list = document.getElementById('post-list');
  var note = document.getElementById('empty-note');
  if (!group || !list) return;

  group.hidden = false;
  var buttons = group.querySelectorAll('button');
  var items = list.querySelectorAll('li');

  function apply(filter) {
    var shown = 0;
    items.forEach(function (li) {
      var match = filter === 'all' || li.getAttribute('data-lang') === filter;
      li.hidden = !match;
      if (match) shown += 1;
    });
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === filter));
    });
    if (note) note.hidden = shown !== 0;
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
  });
})();
