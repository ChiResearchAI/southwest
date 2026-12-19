/* Tech Helps application, one step at a time (Concept C).
   Without JavaScript every step shows on one page and the form works as usual.
   With JavaScript: one step shows; Continue checks that step, lists any errors
   in a summary that receives focus, and moves focus to the next step's heading. */
(function () {
  var form = document.getElementById('apply');
  if (!form) return;
  var summary = document.getElementById('error-summary');
  var list = document.getElementById('error-list');
  var success = document.getElementById('success');
  var steps = Array.prototype.slice.call(form.querySelectorAll('.step'));
  var finalNav = document.getElementById('final-nav');
  var baseTitle = document.title, current = 0;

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
    var li = document.createElement('li'), a = document.createElement('a');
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
  function clear(scope) {
    list.innerHTML = '';
    scope.querySelectorAll('.error-text').forEach(function (e) { e.hidden = true; e.textContent = ''; });
    scope.querySelectorAll('[aria-invalid]').forEach(function (e) { e.removeAttribute('aria-invalid'); });
  }
  function isRequired(el) { return el.getAttribute('aria-required') === 'true' || el.hasAttribute('data-required'); }
  function validate(scope) {
    clear(scope);
    var seen = {};
    scope.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (!el.name || seen[el.name]) return;
      if (el.type === 'radio') {
        seen[el.name] = true;
        var group = scope.querySelectorAll('input[name="' + el.name + '"]');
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
      summary.hidden = false; summary.focus();
      document.title = 'Error: ' + stepTitle();
      return false;
    }
    summary.hidden = true;
    return true;
  }
  function stepTitle() { return 'Step ' + (current + 1) + ' of ' + steps.length + ' | ' + baseTitle; }
  function show(i, moveFocus) {
    current = i;
    steps.forEach(function (s, k) { s.hidden = k !== i; });
    finalNav.hidden = i !== steps.length - 1;
    document.title = stepTitle();
    if (moveFocus) steps[i].querySelector('.step-h').focus();
  }
  function button(text, cls, onClick) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn ' + cls; b.textContent = text;
    b.addEventListener('click', onClick); return b;
  }
  steps.forEach(function (s, i) {
    var nav = document.createElement('div'); nav.className = 'step-nav';
    if (i < steps.length - 1) nav.appendChild(button('Continue', 'btn-start', function () { if (validate(s)) show(i + 1, true); }));
    if (i > 0) nav.appendChild(button('Back', 'btn-secondary', function () { summary.hidden = true; show(i - 1, true); }));
    if (i === steps.length - 1) { finalNav.insertBefore(nav.lastChild || document.createTextNode(''), null); }
    else s.appendChild(nav);
  });
  show(0, false);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate(steps[current])) return;
    form.hidden = true; success.hidden = false; success.focus();
    document.title = 'Application complete | ' + baseTitle;
  });
})();
