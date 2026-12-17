/* Styles Notary NYC — interactions (v2) */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll(".rv");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- ticker drifts with scroll (no endless loop) ---------- */
  var track = document.querySelector("[data-ticker]");
  if (track && !reduce) {
    var shift = 0, raf = null;
    var update = function () {
      raf = null;
      track.style.transform = "translate3d(" + (-shift).toFixed(1) + "px,0,0)";
    };
    var onScroll = function () {
      var max = Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      shift = Math.min(max, window.scrollY * 0.42);
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- hours helpers (America/New_York, 10:00–22:00 daily) ---------- */
  var OPEN_H = 10, CLOSE_H = 22;

  function nyNow() {
    var fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    });
    var out = {};
    fmt.formatToParts(new Date()).forEach(function (p) { out[p.type] = p.value; });
    return { h: parseInt(out.hour, 10) % 24, m: parseInt(out.minute, 10), s: parseInt(out.second, 10) };
  }

  var live = document.querySelector("[data-live-status]");
  function paintStatus() {
    if (!live) return;
    var t = nyNow();
    var mins = t.h * 60 + t.m;
    if (mins >= OPEN_H * 60 && mins < CLOSE_H * 60) {
      live.innerHTML = '<span class="live-dot" aria-hidden="true"></span>Open now &middot; until 10 PM';
    } else {
      live.innerHTML = '<span class="live-dot closed" aria-hidden="true"></span>' +
        (mins < OPEN_H * 60 ? "Opens today &middot; 10 AM" : "Closed &middot; opens 10 AM");
    }
  }

  var clock = document.querySelector("[data-clock]");
  function paintClock() {
    if (!clock) return;
    var t = nyNow();
    var suffix = t.h >= 12 ? "PM" : "AM";
    var base = t.h % 12 === 0 ? 12 : t.h % 12;
    var mm = (t.m < 10 ? "0" : "") + t.m;
    clock.textContent = base + ":" + mm + " " + suffix;
  }
  paintStatus(); paintClock();
  if (live || clock) { setInterval(function () { paintStatus(); paintClock(); }, 30000); }

  /* highlight today's row in any hours table */
  var todayIdx = new Date().toLocaleDateString("en-US", { timeZone: "America/New_York", weekday: "long" });
  document.querySelectorAll("[data-hours] tr").forEach(function (tr) {
    if (tr.getAttribute("data-day") === todayIdx) tr.classList.add("is-today");
  });

  /* ---------- appointment picker ---------- */
  var booker = document.querySelector("[data-booker]");
  if (booker) {
    var dayWrap = booker.querySelector("[data-days]");
    var slotWrap = booker.querySelector("[data-slots]");
    var out = booker.querySelector("[data-out]") || document.querySelector("[data-out]");
    var picked = { day: null, slot: null };

    var ny = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
    var days = [];
    for (var i = 0; i < 7; i++) {
      days.push(new Date(ny.getFullYear(), ny.getMonth(), ny.getDate() + i));
    }

    function renderDays() {
      dayWrap.innerHTML = "";
      days.forEach(function (d, idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "day";
        b.setAttribute("aria-pressed", picked.day === idx ? "true" : "false");
        var dow = d.toLocaleDateString("en-US", { weekday: "short" });
        b.innerHTML = '<span class="dow">' + (idx === 0 ? "Today" : dow) + '</span><span class="dnum">' + d.getDate() + "</span>";
        b.setAttribute("aria-label", d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }));
        b.addEventListener("click", function () {
          picked.day = idx;
          picked.slot = null;
          renderDays();
          renderSlots();
          renderOut();
        });
        dayWrap.appendChild(b);
      });
    }

    var SLOT_MIN = 30, START = 10 * 60, END = 21 * 60 + 30;
    function slotLabel(m) {
      var h = Math.floor(m / 60), mm = m % 60;
      var suffix = h >= 12 ? "PM" : "AM";
      var base = h % 12 === 0 ? 12 : h % 12;
      return base + ":" + (mm < 10 ? "0" + mm : mm) + " " + suffix;
    }

    function renderSlots() {
      slotWrap.innerHTML = "";
      if (picked.day === null) {
        slotWrap.innerHTML = '<p class="small">Pick a day to see the hours the desk is open.</p>';
        return;
      }
      var groups = [
        { name: "Morning", from: START, to: 12 * 60 - 1 },
        { name: "Afternoon", from: 12 * 60, to: 17 * 60 - 1 },
        { name: "Evening", from: 17 * 60, to: END }
      ];
      var isToday = picked.day === 0;
      var nowMin = ny.getHours() * 60 + ny.getMinutes();

      groups.forEach(function (g) {
        var grid = document.createElement("div");
        grid.className = "slots";
        var count = 0;
        for (var m = g.from; m <= g.to; m += SLOT_MIN) {
          if (isToday && m <= nowMin + 45) continue;
          var b = document.createElement("button");
          b.type = "button";
          b.className = "slot";
          b.textContent = slotLabel(m);
          b.setAttribute("aria-pressed", picked.slot === m ? "true" : "false");
          b.setAttribute("data-min", m);
          b.addEventListener("click", function (e) {
            picked.slot = parseInt(e.currentTarget.getAttribute("data-min"), 10);
            renderSlots();
            renderOut();
          });
          grid.appendChild(b);
          count++;
        }
        if (count) {
          var h = document.createElement("div");
          h.className = "slot-group";
          h.textContent = g.name;
          slotWrap.appendChild(h);
          slotWrap.appendChild(grid);
        }
      });
      if (!slotWrap.children.length) {
        slotWrap.innerHTML = '<p class="small">No times left today &mdash; try tomorrow.</p>';
      }
    }

    function renderOut() {
      if (picked.day === null || picked.slot === null) {
        out.innerHTML = '<p class="mono" style="color:rgba(241,234,218,.55)">Your request</p>' +
          '<p class="picked">Nothing chosen yet</p>' +
          '<p class="small">Choose a day and a time and this card fills in. Nothing is sent anywhere &mdash; this is a concept preview.</p>';
        return;
      }
      var d = days[picked.day];
      var dateStr = d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
      out.innerHTML =
        '<p class="mono" style="color:rgba(241,234,218,.55)">Your request</p>' +
        '<p class="picked">' + dateStr + "<br>" + slotLabel(picked.slot) + "</p>" +
        '<p class="small">Requested for 321 St Nicholas Ave. Call to confirm the slot &mdash; a phone call is the only booking method at this address.</p>' +
        '<a class="btn btn-brass" href="tel:+16462178833">Call to confirm &middot; (646) 217-8833</a>';
    }

    renderDays();
    renderSlots();
    renderOut();
  }

  /* ---------- contact form (preview only) ---------- */
  var form = document.querySelector("[data-preview-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = form.querySelector("[data-form-ok]");
      if (ok) {
        ok.classList.add("show");
        ok.setAttribute("tabindex", "-1");
        ok.focus();
      }
      form.querySelectorAll("input,textarea,button").forEach(function (el) { el.disabled = true; });
    });
  }


  /* ---------- scroll progress ---------- */
  var bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);
  var onProg = function () {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + "%";
  };
  window.addEventListener("scroll", onProg, { passive: true });
  onProg();

  /* ---------- magnetic primary buttons ---------- */
  if (!reduce && window.matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".btn-brass").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        b.style.transform = "translate(" + (dx * 6).toFixed(1) + "px," + (dy * 5 - 1).toFixed(1) + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
