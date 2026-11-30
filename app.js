(function(){
  "use strict";

  /* fee picker (rates page) */
  var btns = document.querySelectorAll('.seg-btn');
  var feeEl = document.getElementById('fee');
  var noteEl = document.getElementById('note');
  if (btns.length && feeEl && noteEl) {
    Array.prototype.forEach.call(btns, function(btn){
      btn.addEventListener('click', function(){
        Array.prototype.forEach.call(btns, function(b){ b.setAttribute('aria-pressed','false'); });
        btn.setAttribute('aria-pressed','true');
        feeEl.textContent = btn.getAttribute('data-fee');
        var small = document.createElement('small');
        small.textContent = btn.getAttribute('data-unit');
        feeEl.appendChild(small);
        noteEl.textContent = btn.getAttribute('data-note');
      });
    });
  }

  /* reveal on scroll */
  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(items, function(el){ io.observe(el); });
  } else {
    Array.prototype.forEach.call(items, function(el){ el.classList.add('in'); });
  }

  /* appointment form: opens the visitor's mail app addressed to Therese */
  var form = document.getElementById('book-form');
  var msg = document.getElementById('form-msg');
  if (form && msg) {
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var val = function(id){ var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var name = val('f-name'), contact = val('f-contact'), what = val('f-what');
      var subject = 'Signing request' + (name ? ' - ' + name : '');
      var body = 'Name: ' + name +
                 '\nPhone or email: ' + contact +
                 '\nWhat I am signing: ' + what;
      var url = 'mailto:tc4106@gmail.com'
              + '?subject=' + encodeURIComponent(subject)
              + '&body=' + encodeURIComponent(body);
      form.setAttribute('data-last-mailto', url);
      msg.classList.add('on');
      window.location.href = url;
    });
  }
})();
