/* Hero media lightbox.
   Shows the still photograph. If glow-all-signing.mp4 is present and playable,
   the lightbox switches to the video automatically (no markup change needed). */
(function () {
  "use strict";
  var modal = document.getElementById("vidModal");
  if (!modal) return;

  var box = modal.querySelector(".vid-box");
  var video = document.getElementById("vidPlayer");
  var openers = document.querySelectorAll("[data-video-open]");
  var closers = modal.querySelectorAll("[data-video-close]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lastFocus = null;
  var canPlay = false;

  function enableVideo() {
    if (canPlay) return;
    canPlay = true;
    if (box) box.classList.add("can-play");
    if (!modal.hidden && video && !reduce) {
      var started = video.play();
      if (started && started.catch) started.catch(function () {});
    }
  }

  if (video) {
    video.addEventListener("canplay", enableVideo);
    var source = video.querySelector("source");
    if (source) {
      source.addEventListener("error", function () {
        canPlay = false;
        if (box) box.classList.remove("can-play");
      });
    }
  }

  function openModal(event) {
    lastFocus = event.currentTarget;
    modal.hidden = false;
    document.body.classList.add("vid-open");
    var closeBtn = modal.querySelector(".vid-x");
    if (closeBtn) closeBtn.focus();
    if (video && canPlay && !reduce) {
      var started = video.play();
      if (started && started.catch) started.catch(function () {});
    }
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("vid-open");
    if (video) {
      video.pause();
      try { video.currentTime = 0; } catch (err) {}
    }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  Array.prototype.forEach.call(openers, function (el) {
    el.addEventListener("click", openModal);
  });
  Array.prototype.forEach.call(closers, function (el) {
    el.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
})();
