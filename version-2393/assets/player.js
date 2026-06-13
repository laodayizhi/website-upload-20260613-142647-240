(function () {
  var video = document.getElementById('moviePlayer');
  var overlay = document.getElementById('playOverlay');
  var hlsInstance = null;
  var attached = false;

  if (!video) {
    return;
  }

  function attachMedia() {
    if (attached) {
      return;
    }

    var url = video.getAttribute('data-url');

    if (!url) {
      return;
    }

    if (window.Hls && window.Hls.isSupported()) {
      hlsInstance = new window.Hls({
        enableWorker: true,
        lowLatencyMode: true
      });
      hlsInstance.loadSource(url);
      hlsInstance.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
    } else {
      video.src = url;
    }

    attached = true;
  }

  function startVideo(event) {
    if (event) {
      event.preventDefault();
    }

    attachMedia();

    var playPromise = video.play();

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(function () {});
    }
  }

  if (overlay) {
    overlay.addEventListener('click', startVideo);
  }

  video.addEventListener('click', function () {
    if (video.paused) {
      startVideo();
    } else {
      video.pause();
    }
  });

  video.addEventListener('play', function () {
    if (overlay) {
      overlay.classList.add('hidden');
    }
  });

  video.addEventListener('pause', function () {
    if (overlay && video.currentTime < 1) {
      overlay.classList.remove('hidden');
    }
  });

  window.addEventListener('beforeunload', function () {
    if (hlsInstance) {
      hlsInstance.destroy();
      hlsInstance = null;
    }
  });
})();
