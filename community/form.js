/* Accessible validation for the demo Tech Helps form.
   On submit: every error is listed in a summary that receives focus,
   each link jumps to its field, and each field shows its own message. */
(function () {
  var form = document.getElementById('apply');
  if (!form) return;
  var summary = document.getElementById('error-summary');
  var list = document.getElementById('error-list');
  var success = document.getElementById('success');

  function labelFor(el) {
    var fs = el.closest('fieldset');
    if (el.type === 'radio' && fs) return fs.querySelector('legend').textContent.replace('(required)', '').trim();
    var l = form.querySelector('label[for="' + el.id + '"]');
    return l ? l.textContent.replace('(required)', '').replace('(optional)', '').trim() : el.name;
  }
  function setError(key, focusId, msg, inputs) {
    var err = document.getElementById(key + '-err');
    if (err) { err.textContent = 'Error: ' + msg; err.hidden = false; }
    inputs.forEach(function (i) { i.setAttribute('aria-invalid', 'true'); });
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + focusId; a.textContent = msg;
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
  function clear() {
    list.innerHTML = '';
    form.querySelectorAll('.error-text').forEach(function (e) { e.hidden = true; e.textContent = ''; });
    form.querySelectorAll('[aria-invalid]').forEach(function (e) { e.removeAttribute('aria-invalid'); });
  }
  function isRequired(el) { return el.getAttribute('aria-required') === 'true' || el.hasAttribute('data-required'); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clear();
    var seen = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || seen[el.name]) return;
      if (el.type === 'radio') {
        seen[el.name] = true;
        var group = form.querySelectorAll('input[name="' + el.name + '"]');
        var any = Array.prototype.some.call(group, function (r) { return r.checked; });
        if (isRequired(el) && !any) setError(el.name, group[0].id, 'Choose an answer for: ' + labelFor(el), Array.prototype.slice.call(group));
        return;
      }
      if (el.type === 'checkbox') { if (isRequired(el) && !el.checked) setError(el.id, el.id, 'Check the box to certify your application', [el]); return; }
      var v = (el.value || '').trim();
      if (isRequired(el) && !v) { setError(el.id, el.id, 'Enter your answer for: ' + labelFor(el), [el]); return; }
      if (v && el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) setError(el.id, el.id, 'Enter an email address like name@example.com', [el]);
      if (v && el.type === 'tel' && v.replace(/\D/g, '').length < 10) setError(el.id, el.id, 'Enter a 10-digit phone number for: ' + labelFor(el), [el]);
    });
    if (list.children.length) {
      success.hidden = true; summary.hidden = false; summary.focus();
      document.title = 'Error: ' + document.title.replace(/^Error: /, '');
    } else {
      summary.hidden = true; form.hidden = true; success.hidden = false; success.focus();
    }
  });
})();
