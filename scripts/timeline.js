(function () {
  var music = document.getElementById('music');
  var musicBtn = document.getElementById('musicBtn');
  var musicLabel = document.getElementById('musicLabel');
  var intro = document.getElementById('intro');
  var enterBtn = document.getElementById('enterBtn');
  var progressBar = document.getElementById('progressBar');
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxCaption = document.getElementById('lightboxCaption');
  var lightboxClose = document.getElementById('lightboxClose');

  function updateMusicState() {
    if (!music || !musicBtn) return;
    if (music.paused) {
      musicBtn.classList.add('paused');
      if (musicLabel) musicLabel.textContent = '播放《半夏心动》';
    } else {
      musicBtn.classList.remove('paused');
      if (musicLabel) musicLabel.textContent = '《半夏心动》播放中';
    }
  }

  if (music) {
    music.addEventListener('play', updateMusicState);
    music.addEventListener('pause', updateMusicState);
  }

  if (musicBtn && music) {
    musicBtn.addEventListener('click', function () {
      if (music.paused) {
        music.play().catch(function () {});
      } else {
        music.pause();
      }
    });
  }

  if (enterBtn && intro) {
    enterBtn.addEventListener('click', function () {
      intro.classList.add('hidden');
      if (music) {
        music.volume = 0.75;
        music.play().catch(function () {});
      }
      window.setTimeout(function () {
        if (window.scrollY < 10) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 250);
    });
  }

  function updateProgress() {
    if (!progressBar) return;
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    var pct = height > 0 ? Math.min(100, Math.max(0, (scrollTop / height) * 100)) : 0;
    progressBar.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  function loadGif(img) {
    if (!img || img.dataset.loading === 'true' || img.dataset.loaded === 'true') return;
    var src = img.getAttribute('data-src');
    if (!src) return;
    img.dataset.loading = 'true';
    img.onload = function () {
      img.dataset.loaded = 'true';
      img.dataset.loading = 'false';
      img.classList.add('gif-ready');
    };
    img.onerror = function () {
      var fallback = img.getAttribute('data-gif');
      if (fallback && img.getAttribute('src') !== fallback) {
        img.src = fallback;
      }
      img.dataset.loading = 'false';
    };
    img.src = src;
  }

  var lazyGifs = document.querySelectorAll('.lazy-gif');
  if ('IntersectionObserver' in window) {
    var gifObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          loadGif(entry.target);
          gifObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '200px 0px' });
    lazyGifs.forEach(function (img) { gifObserver.observe(img); });
  } else {
    lazyGifs.forEach(loadGif);
  }

  document.querySelectorAll('.gallery figure').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var img = fig.querySelector('img');
      if (!img || !lightbox) return;
      loadGif(img);
      lightboxImg.src = img.getAttribute('data-src') || img.currentSrc || img.src;
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightboxCaption.textContent = img.getAttribute('alt') || '';
      lightbox.classList.remove('hidden');
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', function () {
      lightbox.classList.add('hidden');
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        lightbox.classList.add('hidden');
      }
    });
  }
})();
