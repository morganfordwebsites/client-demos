/* UROX — site behaviour. Dependency-free. */
(function () {
  document.documentElement.classList.add('js');

  /* sticky header shadow */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* mobile navigation */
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
        document.querySelectorAll('.nav__item.is-open').forEach(function (i) { i.classList.remove('is-open'); });
      }
    });
  }

  /* products dropdown: hover on pointer devices, click on touch/small screens */
  document.querySelectorAll('[data-dropdown]').forEach(function (item) {
    var toggle = item.querySelector('.nav__toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      var open = item.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    item.addEventListener('mouseleave', function () {
      item.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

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
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('in'); });
  }

  /* hero video: respect reduced motion, fall back to poster */
  var video = document.querySelector('.hero__video');
  if (video) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      video.removeAttribute('autoplay');
      video.pause();
    }
    video.addEventListener('error', function () { video.style.display = 'none'; });
    var play = video.play && video.play();
    if (play && play.catch) play.catch(function () {});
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
    var initial = (window.location.hash || '').replace('#', '');
    if (initial) {
      var pre = document.querySelector('[data-filter="' + initial + '"]');
      if (pre) pre.click();
    }
  }

  /* specification tabs */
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

  /* enquiry form — composes a mailto; never claims to have sent anything */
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
          '<a class="link" style="margin-top:10px" href="' + href.replace(/"/g, '&quot;') + '">Open it again <span class="arw">→</span></a>';
        status.classList.add('on');
      }
      window.location.href = href;
    });
  }
})();

/* product viewer: drag to rotate */
document.querySelectorAll('[data-viewer]').forEach(function (v) {
  var down = false, sx = 0, sy = 0;
  v.addEventListener('pointerdown', function (e) {
    down = true; sx = e.clientX; sy = e.clientY;
    v.classList.add('is-dragging');
    if (v.setPointerCapture) { try { v.setPointerCapture(e.pointerId); } catch (err) {} }
  });
  v.addEventListener('pointermove', function (e) {
    if (!down) return;
    var ry = Math.max(-20, Math.min(20, (e.clientX - sx) / 12));
    var rx = Math.max(-12, Math.min(12, -(e.clientY - sy) / 18));
    v.style.setProperty('--ry', ry + 'deg');
    v.style.setProperty('--rx', rx + 'deg');
  });
  function end() { down = false; v.classList.remove('is-dragging'); }
  v.addEventListener('pointerup', end);
  v.addEventListener('pointercancel', end);
  v.addEventListener('pointerleave', end);
});
