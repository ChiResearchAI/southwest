/* Find help in two questions. Without JavaScript the form goes to the services list. */
(function () {
  var form = document.getElementById('guide');
  if (!form) return;
  var data = JSON.parse(document.getElementById('guide-data').textContent);
  var summary = document.getElementById('error-summary'), list = document.getElementById('error-list');
  var result = document.getElementById('guide-result'), body = document.getElementById('result-body');
  var heading = document.getElementById('result-h'), baseTitle = document.title;
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function addError(key, focusId, msg, inputs) {
    var err = document.getElementById(key + '-err'); err.textContent = 'Error: ' + msg; err.hidden = false;
    inputs.forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
    var li = el('li'), a = el('a', null, msg); a.href = '#' + focusId;
    // A real same-page link: it still works if a screen reader activates it
    // without a click event, and the hashchange handler below moves focus.
    a.addEventListener('click', function () { setTimeout(function () { focusField(focusId); }, 0); });
    li.appendChild(a); list.appendChild(li);
  }
  function focusField(id) {
    var t = document.getElementById(id);
    if (!t || !form.contains(t)) return;
    t.focus();
    t.scrollIntoView({block: 'center'});
  }
  window.addEventListener('hashchange', function () { focusField(decodeURIComponent(location.hash.slice(1))); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    list.innerHTML = '';
    form.querySelectorAll('.error-text').forEach(function (x) { x.hidden = true; x.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach(function (x) { x.removeAttribute('aria-invalid'); });
    var radios = Array.prototype.slice.call(form.querySelectorAll('input[name=need]'));
    var need = radios.filter(function (r) { return r.checked; })[0];
    var sel = document.getElementById('gcounty');
    if (!need) addError('need', radios[0].id, 'Choose what you need help with', radios);
    if (!sel.value) addError('gcounty', 'gcounty', 'Choose your county', [sel]);
    if (list.children.length) {
      result.hidden = true; summary.hidden = false; summary.focus();
      document.title = 'Error: ' + baseTitle; return;
    }
    summary.hidden = true;
    var n = data.needs[need.value], o = data.offices[sel.value];
    body.innerHTML = '';
    body.appendChild(el('h3', null, n.title));
    body.appendChild(el('p', null, n.text));
    var p = el('p'), a = el('a', null, n.cta); a.href = n.url; p.appendChild(a); body.appendChild(p);
    body.appendChild(el('h3', null, 'Your county office'));
    var box = el('div', 'office');
    box.appendChild(el('p', 'finder-name', o.name + ' Community Service Center'));
    box.appendChild(el('p', null, o.addr)); box.appendChild(el('p', null, o.city));
    var cp = el('p'), ca = el('a', null, 'Call ' + o.phone); ca.href = 'tel:+1' + o.phone.replace(/\D/g, ''); cp.appendChild(ca); box.appendChild(cp);
    body.appendChild(box);
    body.appendChild(el('p', null, 'Staff at your county office can answer questions and help you apply.'));
    heading.textContent = 'Your options in ' + o.name;
    result.hidden = false; heading.focus();
    document.title = 'Your options | ' + baseTitle;
  });
  document.getElementById('guide-again').addEventListener('click', function () {
    form.reset(); result.hidden = true; document.title = baseTitle;
    form.querySelector('input[name=need]').focus();
  });
})();
