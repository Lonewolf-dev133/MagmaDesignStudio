(function () {
  'use strict';

  // === Mobile Nav Toggle ===
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    this.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // === Current year in footer ===
  document.getElementById('year').textContent = new Date().getFullYear();

  // === Portfolio Slider ===
  (function () {
    var track = document.getElementById('sliderTrack');
    var slides = track.querySelectorAll('.slide');
    var prevBtn = document.getElementById('sliderPrev');
    var nextBtn = document.getElementById('sliderNext');
    var dotsContainer = document.getElementById('sliderDots');
    var currentIndex = 0;
    var totalSlides = slides.length;
    var interval;

    // Create dots
    for (var i = 0; i < totalSlides; i++) {
      var dot = document.createElement('button');
      dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', function (idx) {
        return function () { goTo(idx); };
      }(i));
      dotsContainer.appendChild(dot);
    }

    var dots = dotsContainer.querySelectorAll('button');

    function goTo(index) {
      if (index < 0) index = totalSlides - 1;
      if (index >= totalSlides) index = 0;
      currentIndex = index;
      track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
      dots.forEach(function (d, i) {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    function next() { goTo(currentIndex + 1); }
    function prev() { goTo(currentIndex - 1); }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    // Keyboard
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
      if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
    });

    // Auto-play
    function startAutoPlay() {
      stopAutoPlay();
      interval = setInterval(next, 4000);
    }

    function stopAutoPlay() {
      clearInterval(interval);
    }

    // Pause on hover
    var slider = document.getElementById('portfolioSlider');
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    // Touch swipe support
    (function () {
      var startX = 0;
      var isDragging = false;

      slider.addEventListener('touchstart', function (e) {
        startX = e.changedTouches[0].screenX;
        isDragging = true;
        stopAutoPlay();
      }, { passive: true });

      slider.addEventListener('touchend', function (e) {
        if (!isDragging) return;
        var diff = startX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) next();
          else prev();
        }
        isDragging = false;
        startAutoPlay();
      }, { passive: true });
    })();

    startAutoPlay();
  })();

  // === Order Form ===
  var form = document.getElementById('orderForm');
  var successDiv = document.getElementById('orderSuccess');
  var submitBtn = document.getElementById('submitBtn');
  var newOrderBtn = document.getElementById('newOrderBtn');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').classList.add('hidden');
    submitBtn.querySelector('.btn-spinner').classList.remove('hidden');

    // Collect form data
    var formData = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      service: document.getElementById('service').value,
      budget: document.getElementById('budget').value.trim(),
      details: document.getElementById('details').value.trim(),
      deadline: document.getElementById('deadline').value
    };

    // Simulate sending (since no backend — logs to console)
    console.log('Order Submitted:', formData);

    // Simulate network delay
    setTimeout(function () {
      // Reset button
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').classList.remove('hidden');
      submitBtn.querySelector('.btn-spinner').classList.add('hidden');

      // Show success, hide form
      form.classList.add('hidden');
      successDiv.classList.remove('hidden');

      // Scroll to top of order section
      document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1500);
  });

  // "Place Another Order" resets form
  newOrderBtn.addEventListener('click', function () {
    form.reset();
    form.classList.remove('hidden');
    successDiv.classList.add('hidden');
    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

})();
