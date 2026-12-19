/* SWHRA demo: menu toggle, site search and county office finder.
   Everything works without JavaScript: search falls back to the homepage,
   the finder falls back to the county office table. */
(function () {
  // Mobile menu
  var btn = document.querySelector('.nav-toggle'), nav = document.getElementById('primary-nav');
  if (btn && nav) {
    nav.setAttribute('data-open', 'false');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.setAttribute('data-open', String(!open));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        btn.setAttribute('aria-expanded', 'false'); nav.setAttribute('data-open', 'false'); btn.focus();
      }
    });
  }

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  // Site search over a small page index
  var index = window.SITE_INDEX || [];
  document.querySelectorAll('[data-search]').forEach(function (form) {
    var input = form.querySelector('input[type=search]');
    var out = form.querySelector('[data-results]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = (input.value || '').trim().toLowerCase();
      out.innerHTML = '';
      if (!q) { out.appendChild(el('p', 'search-msg', 'Type a word to search, for example “energy”.')); input.focus(); return; }
      var words = q.split(/\s+/);
      var hits = index.filter(function (p) {
        var hay = (p.t + ' ' + p.k).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      if (!hits.length) {
        out.appendChild(el('p', 'search-msg', 'No pages match “' + input.value.trim() + '”. Try another word, or call (800) 372-6013 and we will help.'));
        return;
      }
      out.appendChild(el('p', 'search-msg', hits.length + (hits.length === 1 ? ' result' : ' results') + ' for “' + input.value.trim() + '”'));
      var ul = el('ul', 'search-list');
      hits.forEach(function (h) { var li = el('li'); var a = el('a', null, h.t); a.href = h.u; li.appendChild(a); ul.appendChild(li); });
      out.appendChild(ul);
    });
  });

  // County office finder
  document.querySelectorAll('[data-finder]').forEach(function (form) {
    var data = JSON.parse(form.querySelector('[data-offices]').textContent);
    var sel = form.querySelector('select'), out = form.querySelector('[data-finder-result]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      out.innerHTML = '';
      var o = data[sel.value];
      if (!o) { out.appendChild(el('p', 'finder-msg', 'Choose your county from the list first.')); sel.focus(); return; }
      var box = el('div', 'finder-card');
      box.appendChild(el('p', 'finder-name', o.name + ' Community Service Center'));
      box.appendChild(el('p', null, o.addr));
      box.appendChild(el('p', null, o.city));
      var p = el('p'); var a = el('a', null, 'Call ' + o.phone); a.href = 'tel:+1' + o.phone.replace(/\D/g, ''); p.appendChild(a); box.appendChild(p);
      out.appendChild(box);
    });
  });
})();
