(function () {
  var mobileButton = document.querySelector('[data-nav-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');

  if (mobileButton && mobileNav) {
    mobileButton.addEventListener('click', function () {
      mobileNav.classList.toggle('open');
    });
  }

  var backTop = document.querySelector('[data-back-top]');

  if (backTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 360) {
        backTop.classList.add('show');
      } else {
        backTop.classList.remove('show');
      }
    });

    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var hero = document.querySelector('[data-hero]');

  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-slide]'));
    var dots = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-dot]'));
    var prev = hero.querySelector('[data-hero-prev]');
    var next = hero.querySelector('[data-hero-next]');
    var current = 0;

    function showSlide(index) {
      if (!slides.length) {
        return;
      }

      current = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle('active', slideIndex === current);
      });

      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('active', dotIndex === current);
      });
    }

    if (prev) {
      prev.addEventListener('click', function () {
        showSlide(current - 1);
      });
    }

    if (next) {
      next.addEventListener('click', function () {
        showSlide(current + 1);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        showSlide(Number(dot.getAttribute('data-hero-dot')) || 0);
      });
    });

    if (slides.length > 1) {
      window.setInterval(function () {
        showSlide(current + 1);
      }, 5200);
    }
  }

  var searchInput = document.querySelector('[data-search-input]');
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter-value]'));
  var movieLists = Array.prototype.slice.call(document.querySelectorAll('[data-movie-list]'));
  var emptyHint = document.querySelector('[data-empty-hint]');
  var activeFilter = 'all';

  if (searchInput && movieLists.length) {
    var params = new URLSearchParams(window.location.search);
    var query = params.get('q');

    if (query) {
      searchInput.value = query;
    }

    function normalize(value) {
      return String(value || '').toLowerCase().trim();
    }

    function cardText(card) {
      return normalize([
        card.getAttribute('data-title'),
        card.getAttribute('data-region'),
        card.getAttribute('data-type'),
        card.getAttribute('data-year'),
        card.getAttribute('data-tags')
      ].join(' '));
    }

    function applyFilter() {
      var words = normalize(searchInput.value).split(/\s+/).filter(Boolean);
      var visibleCount = 0;

      movieLists.forEach(function (list) {
        var cards = Array.prototype.slice.call(list.querySelectorAll('.movie-card, .rank-item'));

        cards.forEach(function (card) {
          var text = cardText(card);
          var matchesWords = words.every(function (word) {
            return text.indexOf(word) !== -1;
          });
          var matchesFilter = activeFilter === 'all' || text.indexOf(normalize(activeFilter)) !== -1;
          var visible = matchesWords && matchesFilter;

          card.classList.toggle('is-hidden', !visible);

          if (visible) {
            visibleCount += 1;
          }
        });
      });

      if (emptyHint) {
        emptyHint.hidden = visibleCount !== 0;
      }
    }

    searchInput.addEventListener('input', applyFilter);

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        activeFilter = button.getAttribute('data-filter-value') || 'all';

        filterButtons.forEach(function (item) {
          item.classList.toggle('active', item === button);
        });

        applyFilter();
      });
    });

    applyFilter();
  }
})();
