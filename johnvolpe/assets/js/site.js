/* John Volpe — site behaviour */
(function () {
  'use strict';

  /* ---------- header scroll state ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- mobile nav ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var mobileNav = document.querySelector('.mobile-nav');
  var navClose = document.querySelector('.mobile-nav-close');

  function openNav() {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (navClose) navClose.focus();
  }
  function closeNav() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  if (navToggle) navToggle.addEventListener('click', openNav);
  if (navClose) navClose.addEventListener('click', closeNav);
  if (mobileNav) {
    mobileNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeNav();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* ---------- reveal on scroll ---------- */
  // reveals are scroll-linked in CSS (animation-timeline); JS only supplies a no-support fallback
  document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });

  /* ---------- footer year ---------- */
  var yearEls = document.querySelectorAll('[data-year]');
  yearEls.forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- appointment form ---------- */
  var form = document.getElementById('appointment-form');
  if (form) {
    var wrap = form.closest('.form-wrap');
    var success = document.querySelector('.form-success');
    var submitBtn = form.querySelector('button[type=submit]');
    var statusEl = form.querySelector('.form-status');

    var showError = function (field, message) {
      var wrapEl = field.closest('.field') || field.closest('.consent-wrap');
      if (!wrapEl) return;
      wrapEl.classList.add('has-error');
      var err = wrapEl.querySelector('.err');
      if (err && message) err.textContent = message;
    };
    var clearError = function (field) {
      var wrapEl = field.closest('.field') || field.closest('.consent-wrap');
      if (wrapEl) wrapEl.classList.remove('has-error');
    };

    var validators = {
      name: function (v) { return v.trim().length >= 2 || 'Please enter your full name.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.'; },
      phone: function (v) { return (v.replace(/[^\d]/g, '').length >= 10) || 'Please enter a phone number we can reach you on.'; },
      business: function (v) { return v.trim().length >= 2 || 'Please enter your business name.'; }
    };

    var validateField = function (field) {
      var fn = validators[field.name];
      if (!fn) return true;
      var result = fn(field.value);
      if (result === true) { clearError(field); return true; }
      showError(field, result);
      return false;
    };

    Array.prototype.forEach.call(form.querySelectorAll('input, select, textarea'), function (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        if (field.closest('.field') && field.closest('.field').classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;
      Object.keys(validators).forEach(function (name) {
        var field = form.elements[name];
        if (field && !validateField(field)) {
          ok = false;
          if (!firstBad) firstBad = field;
        }
      });
      var consent = form.elements['consent'];
      if (consent && !consent.checked) {
        showError(consent, 'Please confirm we can contact you about this enquiry.');
        ok = false;
        if (!firstBad) firstBad = consent;
      }
      if (!ok) {
        if (firstBad) firstBad.focus({ preventScroll: false });
        return;
      }

      var payload = {
        name: form.elements['name'].value.trim(),
        email: form.elements['email'].value.trim(),
        phone: form.elements['phone'].value.trim(),
        business: form.elements['business'].value.trim(),
        role: form.elements['role'] ? form.elements['role'].value : '',
        property_type: form.elements['property_type'] ? form.elements['property_type'].value : '',
        locations: form.elements['locations'] ? form.elements['locations'].value : '',
        timing: form.elements['timing'] ? form.elements['timing'].value : '',
        credits: Array.prototype.slice.call(form.querySelectorAll('input[name=credits]:checked')).map(function (c) { return c.value; }),
        notes: form.elements['notes'] ? form.elements['notes'].value.trim() : '',
        website: form.elements['website'] ? form.elements['website'].value : '',
        source: 'johnvolpe-site'
      };

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      if (statusEl) statusEl.textContent = '';

      var endpoint = window.JV_FORM_ENDPOINT;
      var done = function () {
        wrap.classList.add('is-sent');
        if (success) {
          success.classList.add('is-visible');
          success.setAttribute('tabindex', '-1');
          success.focus();
          success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      };
      var fail = function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request consultation';
        if (statusEl) {
          statusEl.innerHTML = 'We could not send that just now. Please call <a href="tel:+12673320422">267-332-0422</a> or try again.';
        }
      };

      if (!endpoint) { fail(); return; }

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).then(function (res) {
        if (!res.ok) throw new Error('bad status');
        return res.json();
      }).then(function (data) {
        if (data && data.ok === false) throw new Error('rejected');
        done();
      }).catch(fail);
    });
  }
})();
