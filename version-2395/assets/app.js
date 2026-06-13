(function () {
  var menuButton = document.querySelector("[data-menu-toggle]");
  var mobileMenu = document.querySelector("[data-mobile-menu]");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      mobileMenu.classList.toggle("is-open");
    });
  }

  var slides = Array.prototype.slice.call(document.querySelectorAll("[data-hero-slide]"));
  var dots = Array.prototype.slice.call(document.querySelectorAll("[data-hero-dot]"));
  var activeSlide = 0;

  function showSlide(index) {
    if (!slides.length) {
      return;
    }
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach(function (slide, slideIndex) {
      slide.classList.toggle("is-active", slideIndex === activeSlide);
    });
    dots.forEach(function (dot, dotIndex) {
      dot.classList.toggle("is-active", dotIndex === activeSlide);
    });
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      showSlide(index);
    });
  });

  if (slides.length > 1) {
    showSlide(0);
    setInterval(function () {
      showSlide(activeSlide + 1);
    }, 5200);
  }

  function textOf(card) {
    return [
      card.getAttribute("data-title") || "",
      card.getAttribute("data-region") || "",
      card.getAttribute("data-year") || "",
      card.getAttribute("data-genre") || "",
      card.getAttribute("data-type") || "",
      card.getAttribute("data-tags") || ""
    ].join(" ").toLowerCase();
  }

  var searchInput = document.querySelector("[data-card-search]");
  var yearSelect = document.querySelector("[data-card-year]");
  var typeSelect = document.querySelector("[data-card-type]");
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-movie-card]"));
  var emptyState = document.querySelector("[data-empty-state]");

  function filterCards() {
    if (!cards.length) {
      return;
    }
    var keyword = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var year = yearSelect ? yearSelect.value : "";
    var type = typeSelect ? typeSelect.value : "";
    var visible = 0;

    cards.forEach(function (card) {
      var matchesKeyword = !keyword || textOf(card).indexOf(keyword) !== -1;
      var matchesYear = !year || (card.getAttribute("data-year") || "").indexOf(year) !== -1;
      var matchesType = !type || (card.getAttribute("data-type") || "").indexOf(type) !== -1;
      var show = matchesKeyword && matchesYear && matchesType;
      card.style.display = show ? "" : "none";
      if (show) {
        visible += 1;
      }
    });

    if (emptyState) {
      emptyState.classList.toggle("is-visible", visible === 0);
    }
  }

  [searchInput, yearSelect, typeSelect].forEach(function (control) {
    if (control) {
      control.addEventListener("input", filterCards);
      control.addEventListener("change", filterCards);
    }
  });

  var queryInput = document.querySelector("[data-search-query]");
  if (queryInput) {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("q") || "";
    if (q) {
      queryInput.value = q;
      var pageSearch = document.querySelector("[data-card-search]");
      if (pageSearch) {
        pageSearch.value = q;
      }
      filterCards();
    }
  }
})();

function initMoviePlayer(url) {
  var video = document.getElementById("movie-player");
  var cover = document.getElementById("player-cover");
  if (!video || !url) {
    return;
  }

  var loaded = false;

  function loadVideo() {
    if (loaded) {
      return;
    }
    loaded = true;
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = url;
    } else if (window.Hls && window.Hls.isSupported()) {
      var hls = new window.Hls();
      hls.loadSource(url);
      hls.attachMedia(video);
    } else {
      video.src = url;
    }
  }

  function playVideo() {
    loadVideo();
    if (cover) {
      cover.classList.add("is-hidden");
    }
    var promise = video.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(function () {});
    }
  }

  if (cover) {
    cover.addEventListener("click", playVideo);
  }

  video.addEventListener("click", function () {
    if (!loaded) {
      playVideo();
    }
  });

  video.addEventListener("play", function () {
    if (cover) {
      cover.classList.add("is-hidden");
    }
  });

  loadVideo();
}
