/* =========================================================
   Shared site UI: header, footer, drawer, reveal, toasts
   ========================================================= */
(function (global) {
  'use strict';

  var I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M6.6 3.8h3.2l1.6 4-2 1.6a11 11 0 0 0 5.2 5.2l1.6-2 4 1.6v3.2a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 6a2 2 0 0 1 2-2.2Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><rect x="2.8" y="5.4" width="18.4" height="13.2"/><path d="m2.8 6.6 9.2 6.6 9.2-6.6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M12 3.6c3.2 0 5.8 2.5 5.8 5.7 0 4.2-5.8 11.1-5.8 11.1S6.2 13.5 6.2 9.3c0-3.2 2.6-5.7 5.8-5.7Z"/><circle cx="12" cy="9.2" r="2.4" fill="currentColor" fill-opacity=".24"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><circle cx="12" cy="12" r="8.6"/><path d="M12 12V7.4A4.6 4.6 0 0 1 16.6 12Z" fill="currentColor" fill-opacity=".16" stroke="none"/><path d="M12 7.4V12l3.3 2.1"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 12h15M13.6 6.4 19.4 12l-5.8 5.6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="m14 6-6 6 6 6"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="m10 6 6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="m4.5 12.4 4.7 4.7L19.6 6.6"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><circle cx="12" cy="12" r="8.8" fill="currentColor" fill-opacity=".12"/><path d="m8 12.4 2.7 2.7L16.4 9"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><rect x="3.4" y="3.4" width="17.2" height="17.2" fill="currentColor" fill-opacity=".12" stroke="none"/><path d="M9.6 7.4v9.2L17.4 12Z" fill="currentColor" stroke="none"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><circle cx="12" cy="8.2" r="3.4" fill="currentColor" fill-opacity=".16"/><path d="M5.4 20.4c0-3.6 3-6.5 6.6-6.5s6.6 2.9 6.6 6.5"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><circle cx="9" cy="8.4" r="3.1" fill="currentColor" fill-opacity=".16"/><path d="M3.4 19.8c0-3.1 2.5-5.6 5.6-5.6s5.6 2.5 5.6 5.6"/><path d="M16.4 5.9c1.8.3 3.2 1.9 3.2 3.7s-1.4 3.4-3.2 3.7M17.4 14.5c2.2.6 3.8 2.7 3.8 5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 4.6h5.6A2.4 2.4 0 0 1 12 7v12.4a2 2 0 0 0-2-2H4Z" fill="currentColor" fill-opacity=".10"/><path d="M20 4.6h-5.6A2.4 2.4 0 0 0 12 7v12.4a2 2 0 0 1 2-2h6Z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M14 3.4H7a2 2 0 0 0-2 2v13.2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.4Z"/><path d="M14 3.4v5h5"/><path d="M8.6 12.6h6.8M8.6 16.2h4.4"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><rect x="3.4" y="5.4" width="17.2" height="14.6"/><rect x="3.4" y="5.4" width="17.2" height="4.4" fill="currentColor" fill-opacity=".16" stroke="none"/><path d="M8 3v3.2M16 3v3.2"/></svg>',
    monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><rect x="3" y="4.6" width="18" height="12.4" fill="currentColor" fill-opacity=".12"/><path d="M9 20.6h6M12 17v3.6"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><circle cx="12" cy="9" r="5.4" fill="currentColor" fill-opacity=".14"/><path d="m8.7 13.7-2 7.3 5.3-2.7 5.3 2.7-2-7.3"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M12 3.4 4.6 6.2v5.9c0 4.5 3.1 7.4 7.4 8.8 4.3-1.4 7.4-4.3 7.4-8.8V6.2Z" fill="currentColor" fill-opacity=".12"/><path d="m9 12 2.2 2.2L15.4 10"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><circle cx="12" cy="12" r="8.8"/><path d="M12 11.2v5.2M12 7.4v.3"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M12 3.8v10.6M7.6 10.2 12 14.6l4.4-4.4"/><path d="M4.4 19.6h15.2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M12 4.6v14.8M4.6 12h14.8"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 20.2h4.2L20.4 8 16.2 3.8 4 16Z"/><path d="m14.6 5.4 4.2 4.2"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 6.8h16M9.2 6.8V3.6h5.6v3.2M6 6.8l1 13.6h10l1-13.6"/><path d="M10.4 10.6v6.2M13.6 10.6v6.2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><rect x="3.4" y="3.4" width="7.2" height="7.2" fill="currentColor" fill-opacity=".16"/><rect x="13.4" y="3.4" width="7.2" height="7.2"/><rect x="3.4" y="13.4" width="7.2" height="7.2"/><rect x="13.4" y="13.4" width="7.2" height="7.2"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><rect x="2.8" y="5" width="18.4" height="14"/><rect x="2.8" y="5" width="18.4" height="4.8" fill="currentColor" fill-opacity=".16" stroke="none"/><path d="M6.4 15h4"/></svg>',
    logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M14.6 3.8h3.6a2 2 0 0 1 2 2v12.4a2 2 0 0 1-2 2h-3.6"/><path d="M9.6 8 5.4 12l4.2 4M5.4 12h9"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M18 8.4a6 6 0 1 0-12 0c0 6-2 7.2-2 7.2h16s-2-1.2-2-7.2" fill="currentColor" fill-opacity=".12"/><path d="M10.4 19.6a2 2 0 0 0 3.2 0"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="m12 3.2 2.7 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.6 6.4 20.7l1.2-6.4L2.9 9.9l6.4-.8Z" fill="currentColor" stroke="none"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    seal: '<svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><defs><path id="cert-ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><circle cx="60" cy="60" r="57" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="60" r="35" stroke="currentColor" stroke-width="1.1"/><circle cx="60" cy="60" r="31.5" stroke="currentColor" stroke-width=".9" stroke-dasharray="1.6 3.2"/><text fill="currentColor" font-family="\'JetBrains Mono\',monospace" font-size="7" letter-spacing="1.35" font-weight="500"><textPath href="#cert-ring" startOffset="1%">N.Y.S. NOTARY PUBLIC ASSOCIATION · SINCE 2001 ·</textPath></text><text x="60" y="56" text-anchor="middle" fill="currentColor" font-family="\'Bricolage Grotesque\',sans-serif" font-size="22" font-weight="800" letter-spacing="-1.2">NY</text><text x="60" y="69" text-anchor="middle" fill="currentColor" font-family="\'JetBrains Mono\',monospace" font-size="6" letter-spacing="1.6">NOTARY</text></svg>',
  };

  var NAV = [
    { href: 'index.html', label: 'Home' },
    { href: 'courses.html', label: 'Courses' },
    { href: 'classes.html', label: 'Classes' },
    { href: 'about.html', label: 'About' },
    { href: 'faq.html', label: 'FAQ' },
    { href: 'contact.html', label: 'Contact' }
  ];

  function brandMarkup(small) {
    return '<a class="brand" href="index.html" aria-label="NY Notary Licensing Classes home">' +
      '<span class="brand-mark" aria-hidden="true"><b>NY</b></span>' +
      '<span class="brand-txt"><span class="brand-name">NY Notary Licensing Classes</span>' +
      '<span class="brand-sub">N.Y.S. Notary Public Association</span></span></a>';
  }

  function currentPage() {
    var p = location.pathname.split('/').pop() || 'index.html';
    return p;
  }

  function tickerMarkup(s) {
    var st = Store.load();
    var next = (st.sessions || []).filter(function (x) { return x.status === 'open' && Store.seatsLeft(x) > 0; })
      .sort(function (a, b) { return (a.date + a.start) < (b.date + b.start) ? -1 : 1; })[0];
    var items = [
      'Online licensing class <b>$' + (st.courses.filter(function (c) { return c.id === 'online-licensing'; })[0] || { price: 77 }).price + '</b>',
      next ? 'Next live class <b>' + Store.util.fmtDate(next.date, { month: 'short', day: 'numeric' }) + '</b> &middot; ' + next.location : 'Live classes statewide',
      '<b>13</b> state testing centers',
      '<b>70,000+</b> notaries trained since 2001',
      'Exam <b>70%</b> to pass &middot; 40 questions',
      'N.Y.S. Notary Association membership included'
    ];
    var row = items.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    return '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + row + row + '</div></div>';
  }

  function header() {
    var host = document.getElementById('site-header');
    if (!host) return;
    var s = Store.load().settings;
    var user = Store.currentUser();
    var page = currentPage();
    var navHtml = NAV.map(function (n) {
      var active = (n.href === page) ? ' aria-current="page"' : '';
      return '<a href="' + n.href + '"' + active + '>' + n.label + '</a>';
    }).join('');

    var accountHref = user ? (Store.role() === 'admin' ? 'admin.html' : 'portal.html') : 'login.html';
    var accountLabel = user ? (Store.role() === 'admin' ? 'Admin' : 'My dashboard') : 'Student login';

    host.innerHTML =
      '<div class="demo-bar"><div class="wrap"><span><b>Website concept preview</b> &nbsp;Built for NY Notary Licensing Classes by Your Web Studios. Demo data, simulated payments.</span>' +
      '<a href="index.html#demo-note">How the demo works</a></div></div>' +
      '<div class="site-header" id="sticky-bar"><div class="wrap header-inner">' +
      brandMarkup() +
      '<nav class="nav" aria-label="Primary">' + navHtml + '</nav>' +
      '<div class="header-actions">' +
      '<a class="header-tel" href="tel:+17325530654">' + I.phone + s.phone + '</a>' +
      '<a class="btn btn--outline btn--sm" href="' + accountHref + '">' + accountLabel + '</a>' +
      '<a class="btn btn--gold btn--sm" href="courses.html">Enroll</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span></button>' +
      '</div></div></div>' +
      tickerMarkup(s) +
      '<div class="drawer" id="drawer" aria-hidden="true"><div class="drawer-top">' + brandMarkup() +
      '<button class="icon-btn" id="drawer-close" aria-label="Close menu">' + I.x + '</button></div>' +
      '<nav aria-label="Mobile">' + NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join('') +
      '<a href="' + accountHref + '">' + accountLabel + '</a></nav>' +
      '<div class="drawer-cta"><a class="btn btn--gold btn--block" href="courses.html">Explore courses</a>' +
      '<a class="btn btn--outline btn--block" href="tel:+17325530654">' + s.phone + '</a></div></div>';

    var burger = document.getElementById('burger');
    var drawer = document.getElementById('drawer');
    function close() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!open));
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.getElementById('drawer-close').addEventListener('click', close);
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });

    var bar = document.getElementById('sticky-bar');
    window.addEventListener('scroll', function () {
      bar.classList.toggle('is-stuck', window.scrollY > 8);
    }, { passive: true });
  }

  function footer() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var s = Store.load().settings;
    host.innerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<div class="foot-grid">' +
      '<div>' + brandMarkup() +
      '<p class="foot-about">New York State notary licensing classes, exam preparation and association membership since 2001. Licensed instruction, online and in person, statewide.</p>' +
      '<div class="foot-socials" style="margin-top:16px">' +
      '<a href="https://www.facebook.com/" aria-label="Facebook" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.5 1.6-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.5H7.6V14h2.7v8Z"/></svg></a>' +
      '<a href="https://www.instagram.com/" aria-label="Instagram" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".9" fill="currentColor" stroke="none"/></svg></a>' +
      '<a href="https://www.youtube.com/" aria-label="YouTube" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.5a2.6 2.6 0 0 0-1.8-1.8C18.2 5.3 12 5.3 12 5.3s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.5C2 9.1 2 12 2 12s0 2.9.4 4.5a2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.5.4-4.5s0-2.9-.4-4.5ZM10 15.2V8.8l5.2 3.2Z"/></svg></a>' +
      '</div></div>' +
      '<div><p class="foot-h">Programs</p><div class="foot-links">' +
      '<a href="courses.html">Online licensing class</a><a href="courses.html">Live seminars</a>' +
      '<a href="courses.html">RON certification</a><a href="courses.html">Signing agent course</a>' +
      '<a href="classes.html">Class schedule</a></div></div>' +
      '<div><p class="foot-h">Students</p><div class="foot-links">' +
      '<a href="login.html">Student login</a><a href="portal.html">My dashboard</a>' +
      '<a href="faq.html">FAQ</a><a href="contact.html">Contact us</a>' +
      '<a href="admin.html">Owner dashboard</a></div></div>' +
      '<div><p class="foot-h">Get in touch</p><div class="foot-contact">' +
      '<a href="tel:+17325530654">' + I.phone + s.phone + '</a>' +
      '<a href="tel:+13474279091">' + I.phone + s.phoneAlt + ' (class hotline)</a>' +
      '<a href="mailto:' + s.email + '">' + I.mail + s.email + '</a>' +
      '<span>' + I.pin + s.address + '</span>' +
      '<span>' + I.clock + 'Mon to Thu, 9 AM to 7 PM</span>' +
      '</div></div></div>' +
      '<div class="foot-bottom"><span>&copy; ' + new Date().getFullYear() + ' NY Notary Licensing Classes. Registered in New York State.</span>' +
      '<span>Demonstration site. No real payments are processed. <a href="index.html#demo-note">Demo details</a></span></div>' +
      '</div></footer>';
  }

  function toast(msg, type) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast--' + type : '');
    el.innerHTML = (type === 'err' ? I.info : I.checkCircle) + '<span>' + msg + '</span>';
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; setTimeout(function () { el.remove(); }, 260); }, 3200);
  }

  function reveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (e) { io.observe(e); });
  }

  function guard(needRole) {
    var user = Store.currentUser();
    if (!user) { location.replace('login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search)); return null; }
    if (needRole && Store.role() !== needRole) {
      location.replace(Store.role() === 'admin' ? 'admin.html' : 'portal.html');
      return null;
    }
    return user;
  }

  function qs(name) { return new URLSearchParams(location.search).get(name); }

  function init() {
    var bar = document.getElementById('sticky-bar');
    if (bar) {
      var onScroll = function () {
        bar.classList.toggle('is-stuck', window.scrollY > 8);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    } header(); footer(); reveal(); }

  global.Site = { icons: I, init: init, header: header, footer: footer, toast: toast, reveal: reveal, guard: guard, qs: qs, brandMarkup: brandMarkup, money: Store.util.money, esc: Store.util.esc };
  document.addEventListener('DOMContentLoaded', init);
})(window);
