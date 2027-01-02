// Plays each page's silent game clip while it is on screen, and pauses it when it is scrolled away.
// A video with sound, such as a trailer, has no muted attribute, so it is left alone and waits for a tap.
// Nothing is collected, saved or sent. Without this script, or when the device is set to reduce motion, the clip waits for a tap.
(function () {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('video.clip[muted]').forEach(function (v) {
    var onScreen = false, stopped = false;                // stopped: the visitor pressed pause, so leave it alone
    v.loop = true;
    v.addEventListener('pause', function () { if (onScreen) stopped = true; });
    v.addEventListener('play', function () { stopped = false; });
    new IntersectionObserver(function (seen) {
      onScreen = seen[seen.length - 1].intersectionRatio >= 0.5;
      if (!onScreen) v.pause();
      else if (!stopped) { var p = v.play(); if (p) p.catch(function () {}); }
    }, { threshold: [0, 0.5] }).observe(v);
  });
})();
