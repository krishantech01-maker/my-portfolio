// Krishan Kumar — Portfolio interactions
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme toggle (persisted) */
  var themeBtn = document.getElementById('themeBtn');
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('kk-theme', next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* Mobile menu */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  function closeMenu() {
    if (!navLinks || !menuBtn) return;
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* Typing role line */
  var typed = document.getElementById('typed');
  var roles = ['Frontend Developer', 'Cyber Security Enthusiast', 'Aspiring Web Developer'];
  if (typed && !reduceMotion) {
    var roleIndex = 0, charIndex = roles[0].length, deleting = false;
    function tick() {
      var word = roles[roleIndex];
      if (deleting) {
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      } else {
        charIndex++;
        if (charIndex === word.length) {
          deleting = true;
          typed.textContent = word;
          setTimeout(tick, 1800);
          return;
        }
      }
      typed.textContent = roles[roleIndex].slice(0, charIndex);
      setTimeout(tick, deleting ? 42 : 82);
    }
    setTimeout(function () { deleting = true; tick(); }, 1800);
  }

  /* Scroll progress + active nav highlighting */
  var progress = document.getElementById('scrollProgress');
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navById = {};
  document.querySelectorAll('.nav-link').forEach(function (link) {
    navById[link.getAttribute('href').slice(1)] = link;
  });
  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    if (progress) {
      progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    }
    var current = sections.length ? sections[0].id : null;
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= 140) current = section.id;
    });
    Object.keys(navById).forEach(function (id) {
      navById[id].classList.toggle('active', id === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });
  }

  /* Contact form -> prefilled mailto */
  var form = document.getElementById('contactForm');
  var formError = document.getElementById('formError');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var message = document.getElementById('cf-message').value.trim();
      function fail(msg) {
        if (formError) { formError.textContent = msg; formError.hidden = false; }
      }
      if (!name || !email || !message) {
        fail('Please fill in your name, email and message.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        fail('Please enter a valid email address.');
        return;
      }
      if (formError) formError.hidden = true;
      var subject = 'Portfolio contact from ' + name;
      var body = message + '\n\n— ' + name + ' (' + email + ')';
      window.location.href = 'mailto:krishantech01@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(body);
    });
  }

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
