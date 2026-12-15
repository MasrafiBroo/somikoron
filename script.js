/**
 * সমীকরণ কোচিং সেন্টার — demo interactions
 * Mobile menu, sticky header, smooth scroll, scroll reveal,
 * active nav link, progress bar, back-to-top and small motion effects.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var header = document.getElementById('site-header');
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mainNav');

  /* ---------- Mobile menu ---------- */
  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.classList.toggle('active', open);
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('open'));
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (!header || !header.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setMenu(false);
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth >= 900) setMenu(false);
      }, 120);
    });
  }

  /* ---------- Smooth scroll with sticky-header offset ---------- */
  function headerOffset() {
    return header ? header.offsetHeight + 12 : 12;
  }

  function scrollToTarget(target) {
    var top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: reduced ? 'auto' : 'smooth'
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      setMenu(false);
      scrollToTarget(target);
      history.pushState(null, '', href);
    });
  });

  /* ---------- Scroll progress bar ---------- */
  var progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  /* ---------- Back-to-top button ---------- */
  var backToTop = document.createElement('button');
  backToTop.className = 'back-to-top';
  backToTop.type = 'button';
  backToTop.setAttribute('aria-label', 'উপরে যান');
  backToTop.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>';
  document.body.appendChild(backToTop);

  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  /* ---------- Scroll-driven state (throttled with rAF) ---------- */
  var ticking = false;

  function updateOnScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    progress.style.transform = 'scaleX(' + ratio + ')';
    if (header) header.classList.toggle('scrolled', y > 8);
    document.body.classList.toggle('scrolled-far', y > 320);
    ticking = false;
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateOnScroll();

  /* ---------- Active section highlight ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
  var linkedSections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  }

  if (linkedSections.length) setActive(linkedSections[0].id);

  if ('IntersectionObserver' in window && linkedSections.length) {
    var activeObserver = new IntersectionObserver(function (entries) {
      var visible = entries.filter(function (entry) { return entry.isIntersecting; });
      if (!visible.length) return;
      visible.sort(function (a, b) {
        return a.boundingClientRect.top - b.boundingClientRect.top;
      });
      setActive(visible[0].target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });

    linkedSections.forEach(function (section) { activeObserver.observe(section); });
  }

  /* ---------- Scroll reveal (once) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.section'), function (section) {
    section.classList.add('reveal');
  });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function showAll() {
    revealItems.forEach(function (item) { item.classList.add('visible'); });
  }

  if (reduced || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    function revealWhenSeen(observer) {
      return function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      };
    }

    var cardObserver = new IntersectionObserver(
      revealWhenSeen(cardObserver),
      { threshold: .12, rootMargin: '0px 0px -40px 0px' }
    );
    var sectionObserver = new IntersectionObserver(
      revealWhenSeen(sectionObserver),
      { threshold: .02, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach(function (item) {
      if (item.classList.contains('section')) sectionObserver.observe(item);
      else cardObserver.observe(item);
    });
  }

  /* ---------- Soft ripple on button clicks ---------- */
  if (!reduced) {
    document.addEventListener('click', function (event) {
      var target = event.target;
      var button = target && target.closest
        ? target.closest('.btn, .nav-call, .mobile-call, .back-to-top')
        : null;
      if (!button) return;

      var rect = button.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = ((event.clientX || rect.left + rect.width / 2) - rect.left - size / 2) + 'px';
      ripple.style.top = ((event.clientY || rect.top + rect.height / 2) - rect.top - size / 2) + 'px';
      button.appendChild(ripple);
      ripple.addEventListener('animationend', function () { ripple.remove(); }, { once: true });
    });
  }

  /* Enable hidden initial states only after JS is fully set up. */
  root.classList.add('js');
})();
