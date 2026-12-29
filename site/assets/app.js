/* بحث فوري في الفهرس المدمج — من غير سيرفر ومن غير مكتبات. */
(function () {
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  var hint = document.getElementById('hint');
  if (!input || !list || !window.SEARCH) return;

  function norm(s) {
    return (s || '')
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var items = window.SEARCH.map(function (x) {
    return {
      title: x.t,
      url: x.u,
      where: x.c,
      hay: norm(x.t + ' ' + x.c + ' ' + (x.k || []).join(' '))
    };
  });

  function render(q) {
    var words = norm(q).split(' ').filter(Boolean);
    if (!words.length) {
      list.hidden = true;
      list.innerHTML = '';
      if (hint) hint.hidden = false;
      return;
    }
    var hits = items.filter(function (it) {
      return words.every(function (w) { return it.hay.indexOf(w) !== -1; });
    });
    hits.sort(function (a, b) {
      var pa = norm(a.title).indexOf(words[0]) === 0 ? 0 : 1;
      var pb = norm(b.title).indexOf(words[0]) === 0 ? 0 : 1;
      return pa - pb || a.title.localeCompare(b.title, 'ar');
    });
    if (hint) hint.hidden = true;
    list.hidden = false;
    list.innerHTML = hits.slice(0, 40).map(function (it) {
      return '<li><a href="' + it.url + '">' + it.title + '<small>' + it.where + '</small></a></li>';
    }).join('') || '<li><a>مفيش نتيجة — جرّب كلمة تانية</a></li>';
  }

  input.addEventListener('input', function () { render(input.value); });
  if (location.hash === '#search') input.focus();
})();
