/* ════════════════════════════════════════
   NH CAB — SCRIPT  (clean, error-free)
════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─────────────────────────────────────
     1. CINEMATIC INTRO
  ───────────────────────────────────── */
  var intro   = document.getElementById('cinematic-intro');
  var skipBtn = document.getElementById('ciSkip');
  var introOver = false;

  function endIntro() {
    if (introOver || !intro) return;
    introOver = true;
    intro.classList.add('ci-slow');
    setTimeout(function () {
      intro.classList.add('ci-exit');
      setTimeout(function () {
        intro.style.display = 'none';
        revealHero();
      }, 950);
    }, 500);
  }

  function revealHero() {
    document.querySelectorAll('.hero [data-aos]').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* auto-end after 4.8 s */
  var introTimer = setTimeout(endIntro, 4800);

  if (skipBtn) {
    skipBtn.addEventListener('click', function () {
      clearTimeout(introTimer);
      endIntro();
    });
  }

  /* ─────────────────────────────────────
     2. CURSOR  (only cursor-car.png)
  ───────────────────────────────────── */
  var curEl = document.getElementById('cursor');

  if (curEl) {
    document.addEventListener('mousemove', function (e) {
      curEl.style.left = e.clientX + 'px';
      curEl.style.top  = e.clientY + 'px';
    });

    var hoverTargets = document.querySelectorAll(
      'a, button, .svc-card, .fleet-card, .why-card, .testi-card, input, select'
    );
    hoverTargets.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        curEl.style.transform = 'translate(-50%,-50%) scale(1.5) scaleX(1.15)';
      });
      el.addEventListener('mouseleave', function () {
        curEl.style.transform = 'translate(-50%,-50%) scale(1)';
      });
    });
  }

  /* ─────────────────────────────────────
     3. PRELOADER
  ───────────────────────────────────── */
  window.addEventListener('load', function () {
    setTimeout(function () {
      var loader = document.getElementById('preloader');
      if (loader) loader.classList.add('gone');
    }, 5500);
  });

  /* ─────────────────────────────────────
     4. NAVBAR  (scroll + active link)
  ───────────────────────────────────── */
  var navbar  = document.getElementById('navbar');
  var navLinks = document.querySelectorAll('.nav-links a');

  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      updateActive();
    }, { passive: true });
  }

  function updateActive() {
    var sections = document.querySelectorAll('section[id], footer[id]');
    var current  = '';
    sections.forEach(function (s) {
      if (window.scrollY >= s.offsetTop - 140) { current = s.id; }
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  /* ─────────────────────────────────────
     5. HAMBURGER
  ───────────────────────────────────── */
  var burger  = document.getElementById('burger');
  var navMenu = document.getElementById('navLinks');

  if (burger && navMenu) {
    burger.addEventListener('click', function () {
      navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navMenu.classList.remove('open');
      });
    });
  }

  /* ─────────────────────────────────────
     6. SMOOTH SCROLL
  ───────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ─────────────────────────────────────
     7. BOOKING FORM
  ───────────────────────────────────── */
  window.handleBooking = function (e) {
    e.preventDefault();
    var btn  = e.target.querySelector('.btn-submit');
    var orig = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Ride Booked!';
    btn.style.background = 'linear-gradient(135deg,#00c853,#00e676)';
    btn.style.color = '#000';
    setTimeout(function () {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.style.color = '';
      e.target.reset();
    }, 3000);
  };

  /* ─────────────────────────────────────
     8. SCROLL-REVEAL ANIMATIONS
  ───────────────────────────────────── */
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el    = entry.target;
        var delay = parseInt(el.getAttribute('data-delay') || 0, 10);
        setTimeout(function () { el.classList.add('visible'); }, delay);
        revealObs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('[data-aos]').forEach(function (el) {
      if (!el.closest('.hero')) { revealObs.observe(el); }
    });
  }

  /* ─────────────────────────────────────
     9. COUNTERS
  ───────────────────────────────────── */
  if ('IntersectionObserver' in window) {
    var cntObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        cntObs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(function (el) {
      cntObs.observe(el);
    });
  }

  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var count  = 0;
    var step   = target / 70;
    (function tick() {
      count += step;
      if (count < target) {
        el.textContent = Math.ceil(count);
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }());
  }

  /* ─────────────────────────────────────
     10. HERO PARALLAX  (scroll drift)
  ───────────────────────────────────── */
  var heroBg = document.getElementById('heroBgImg');
  if (heroBg) {
    window.addEventListener('scroll', function () {
      if (window.scrollY < window.innerHeight * 1.5) {
        heroBg.style.marginTop = (window.scrollY * 0.12) + 'px';
      }
    }, { passive: true });
  }

}());
