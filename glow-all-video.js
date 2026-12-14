/* Hero video lightbox: click the blurred photo or the play chip. */
(function () {
  "use strict";
  var modal = document.getElementById("vidModal");
  if (!modal) return;

  var video = document.getElementById("vidPlayer");
  var openers = document.querySelectorAll("[data-video-open]");
  var closers = modal.querySelectorAll("[data-video-close]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lastFocus = null;

  function openModal(event) {
    lastFocus = event.currentTarget;
    modal.hidden = false;
    document.body.classList.add("vid-open");
    var closeBtn = modal.querySelector(".vid-x");
    if (closeBtn) closeBtn.focus();
    if (video && !reduce) {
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
