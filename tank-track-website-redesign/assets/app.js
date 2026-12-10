/* Tank Track concept site */
(function () {
  "use strict";

  /* mobile nav */
  var burger = document.getElementById("burger");
  var mobileNav = document.getElementById("mobileNav");
  if (burger && mobileNav) {
    burger.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        mobileNav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Open menu");
      }
    });
  }

  /* sticky header shadow */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* forms: hand the message to the visitor's email app */
  document.querySelectorAll("[data-preview-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.parentElement.querySelector("[data-form-note]");
      var isContact = form.classList.contains("contact-form");
      var lines = [];
      new FormData(form).forEach(function (v, k) { lines.push(k + ": " + v); });
      var subject = isContact ? "Tank Track website enquiry" : "Tank Track launch list";
      var href = "mailto:info@tanktrack.app?subject=" + encodeURIComponent(subject) +
                 "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
      if (note) {
        note.textContent = "Your email app should open with the message ready to send. You can also write to info@tanktrack.app.";
        note.classList.add("ok");
      }
    });
  });
  /* fuel calculator preview */
  var vehicle = document.getElementById("calcVehicle");
  if (vehicle) {
    var curEl = document.getElementById("calcCurrent");
    var tgtEl = document.getElementById("calcTarget");
    var priceEl = document.getElementById("calcPrice");
    var curOut = document.getElementById("calcCurrentOut");
    var tgtOut = document.getElementById("calcTargetOut");
    var totalEl = document.getElementById("calcTotal");
    var subEl = document.getElementById("calcSub");
    var galEl = document.getElementById("calcGallons");
    var rateEl = document.getElementById("calcRate");
    var ptsEl = document.getElementById("calcPoints");
    var CARS = {
      porsche: { name: "Porsche 718 Boxster", cap: 16.9 },
      civic: { name: "Honda Civic", cap: 12.4 },
      f150: { name: "Ford F-150", cap: 26.0 }
    };

    var updateCalc = function () {
      var car = CARS[vehicle.value] || CARS.porsche;
      var cur = Number(curEl.value);
      var tgt = Number(tgtEl.value);
      if (tgt < cur) {
        tgt = cur;
        tgtEl.value = String(tgt);
      }
      var price = Math.min(20, Math.max(0.5, Number(priceEl.value) || 0));
      var gallons = car.cap * (tgt - cur) / 100;
      var cost = gallons * price;

      curOut.textContent = cur + "%";
      tgtOut.textContent = tgt + "%";
      totalEl.textContent = "$" + cost.toFixed(2);
      galEl.textContent = gallons.toFixed(1) + " gal";
      rateEl.textContent = "$" + price.toFixed(2);
      ptsEl.textContent = "+" + Math.floor(cost) + " pts";
      subEl.textContent = gallons > 0
        ? gallons.toFixed(1) + " gallons to reach " + tgt + "% in the " + car.name + "."
        : "Your tank is already at or above " + tgt + "%. Move the target up to see a cost.";
    };

    [vehicle, curEl, tgtEl, priceEl].forEach(function (el) {
      el.addEventListener("input", updateCalc);
      el.addEventListener("change", updateCalc);
    });
    curEl.addEventListener("input", function () {
      if (Number(curEl.value) > Number(tgtEl.value)) {
        tgtEl.value = curEl.value;
      }
    });
    updateCalc();
  }

})();
