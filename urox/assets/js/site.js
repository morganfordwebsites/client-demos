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

/* ---- motion layer: stagger, counters, parallax ---- */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  /* stagger reveals among siblings */
  document.querySelectorAll('.reveal').forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) {
      return c.classList && c.classList.contains('reveal');
    });
    var i = sibs.indexOf(el);
    if (i > 0) el.style.transitionDelay = Math.min(i * 90, 360) + 'ms';
  });

  /* counters */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseInt(el.getAttribute('data-count'), 10) || 0, t0 = null;
        function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1100, 1);
          el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        cio.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* parallax on scene imagery */
  var pxs = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (pxs.length) {
    var ticking = false;
    function frame() {
      ticking = false;
      var vh = window.innerHeight;
      pxs.forEach(function (img) {
        var host = img.parentElement;
        if (!host) return;
        var r = host.getBoundingClientRect();
        if (r.bottom < -240 || r.top > vh + 240) return;
        var speed = parseFloat(img.getAttribute('data-parallax')) || 0.1;
        var mid = r.top + r.height / 2 - vh / 2;
        var shift = Math.max(-1, Math.min(1, mid / (vh / 2))) * speed * 100;
        img.style.transform = 'translate3d(0,' + shift.toFixed(2) + 'px,0) scale(1.08)';
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    frame();
  }
})();
