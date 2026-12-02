/* UROX — site behaviour. Small, dependency-free. */
(function () {
  document.documentElement.classList.add('js');

  /* mobile navigation */
  var header = document.querySelector('.site-header');
  var burger = document.querySelector('.burger');
  if (header && burger) {
    burger.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        header.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* reveal on scroll — fires once */
  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* range list → preview image (index page) */
  var stage = document.querySelector('[data-range-stage]');
  if (stage) {
    var imgs = stage.querySelectorAll('img');
    var capName = document.querySelector('[data-range-name]');
    var capSpec = document.querySelector('[data-range-spec]');
    var activate = function (key, name, spec) {
      imgs.forEach(function (img) { img.classList.toggle('on', img.getAttribute('data-key') === key); });
      if (capName) capName.textContent = name;
      if (capSpec) capSpec.textContent = spec;
    };
    document.querySelectorAll('[data-range-row]').forEach(function (row) {
      var go = function () {
        activate(row.getAttribute('data-key'), row.getAttribute('data-name'), row.getAttribute('data-spec'));
      };
      row.addEventListener('mouseenter', go);
      row.addEventListener('focus', go);
      row.addEventListener('click', function () {
        var href = row.getAttribute('data-href');
        if (href) window.location.href = href;
      });
    });
  }

  /* product filter */
  var chips = document.querySelectorAll('[data-filter]');
  if (chips.length) {
    var cards = document.querySelectorAll('[data-cat]');
    var countEl = document.querySelector('[data-count]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        var shown = 0;
        cards.forEach(function (card) {
          var cats = card.getAttribute('data-cat').split(' ');
          var show = f === 'all' || cats.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (countEl) countEl.textContent = shown + (shown === 1 ? ' formulation' : ' formulations');
      });
    });
  }

  /* spec tabs */
  var tabs = document.querySelectorAll('[role="tab"][data-tab]');
  if (tabs.length) {
    var select = function (tab) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t === tab ? 'true' : 'false'); });
      document.querySelectorAll('[data-panel]').forEach(function (p) {
        p.hidden = p.getAttribute('data-panel') !== tab.getAttribute('data-tab');
      });
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[i + 1] || tabs[0];
        if (e.key === 'ArrowLeft') next = tabs[i - 1] || tabs[tabs.length - 1];
        if (next) { e.preventDefault(); next.focus(); select(next); }
      });
    });
  }

  /* enquiry form — composes a mailto, states clearly that nothing is sent */
  var form = document.querySelector('[data-enquiry]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = [];
      ['name', 'company', 'country', 'email', 'volume', 'product'].forEach(function (k) {
        var v = (data.get(k) || '').toString().trim();
        if (v) lines.push(k.charAt(0).toUpperCase() + k.slice(1) + ': ' + v);
      });
      var msg = (data.get('message') || '').toString().trim();
      if (msg) lines.push('', msg);
      var subject = 'UROX enquiry — ' + ((data.get('company') || data.get('name') || 'new enquiry').toString().trim());
      var href = 'mailto:info@uroxlube.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      var status = form.querySelector('.form__status');
      if (status) {
        status.innerHTML = 'Your enquiry is ready in your email app. Nothing was sent from this page. ' +
          '<a class="link" style="margin-top:12px" href="' + href.replace(/"/g, '&quot;') + '">Open it again <span class="arw">→</span></a>';
        status.classList.add('on');
        status.scrollIntoView({ block: 'nearest' });
      }
      window.location.href = href;
    });
  }
})();
