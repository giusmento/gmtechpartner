/* GM Tech Partner — landing page interactions (no dependencies) */
(function () {
  'use strict';

  var reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var prefersReducedMotion = reduceMotionQuery.matches;

  /* ---------- Sticky header: background on scroll ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  var backdrop = document.getElementById('nav-backdrop');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-locked', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  backdrop.addEventListener('click', function () {
    setMenu(false);
    toggle.focus();
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 861px)').addEventListener('change', function (e) {
    if (e.matches) setMenu(false);
  });

  /* ---------- Scroll reveal with staggered children ---------- */
  document.querySelectorAll('[data-stagger]').forEach(function (group) {
    group.querySelectorAll(':scope > .reveal').forEach(function (el, i) {
      el.style.setProperty('--reveal-delay', Math.min(i * 80, 400) + 'ms');
    });
  });

  var revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Active nav link for the section in view ----------
     Only in-page anchors take part; on success-stories.html and products.html
     the nav points to index.html#… and the page's own item keeps its static
     aria-current="page". */
  var navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (link) {
          var active = link.getAttribute('href') === '#' + id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'expertise', 'network', 'contact'].forEach(function (id) {
      var s = document.getElementById(id);
      if (s) sectionObserver.observe(s);
    });
  }

  /* ---------- Work filter ---------- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  var workItems = document.querySelectorAll('.work-item');
  var status = document.getElementById('work-status');

  document.querySelectorAll('[data-count]').forEach(function (el) {
    var key = el.getAttribute('data-count');
    var n = key === 'all'
      ? workItems.length
      : document.querySelectorAll('.work-item[data-category="' + key + '"]').length;
    el.textContent = n;
  });

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      var shown = 0;
      workItems.forEach(function (item) {
        var match = filter === 'all' || item.getAttribute('data-category') === filter;
        item.classList.toggle('is-hidden', !match);
        item.classList.remove('is-filtering-in');
        if (match) {
          shown++;
          item.classList.add('is-visible');
          if (!prefersReducedMotion) {
            void item.offsetWidth; // restart animation
            item.classList.add('is-filtering-in');
          }
        }
      });
      if (status) {
        var singular = status.getAttribute('data-singular') || 'project';
        var plural = status.getAttribute('data-plural') || 'projects';
        status.textContent = shown + ' ' + (shown === 1 ? singular : plural) + ' shown';
      }
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Ambient hero visual: drifting node graph ----------
     Lightweight canvas: ~40–70 nodes, links drawn between near neighbours,
     occasional "data pulses" travelling along a link. Pauses when the hero
     is off-screen or the tab is hidden. Static frame for reduced motion. */
  var canvas = document.getElementById('hero-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var hero = canvas.parentElement;

  var INK = '14, 15, 18';
  var ACCENT = '59, 91, 253';
  var LINK_DIST = 150;

  var nodes = [];
  var pulses = [];
  var width = 0, height = 0, dpr = 1;
  var running = false, rafId = 0, lastTime = 0;
  var heroVisible = true;

  function rand(min, max) { return min + Math.random() * (max - min); }

  function resize() {
    var rect = hero.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var count = Math.round(Math.min(70, Math.max(28, (width * height) / 18000)));
    nodes = [];
    for (var i = 0; i < count; i++) {
      // Bias nodes toward the right side where the text fade is lighter.
      var x = width * Math.pow(Math.random(), 0.6);
      nodes.push({
        x: x,
        y: rand(0, height),
        vx: rand(-0.12, 0.12),
        vy: rand(-0.12, 0.12),
        r: Math.random() < 0.12 ? rand(2.4, 3.4) : rand(1.1, 1.9),
        hub: false
      });
    }
    nodes.forEach(function (n) { n.hub = n.r > 2.3; });
    pulses = [];
    draw();
  }

  function spawnPulse() {
    var a = nodes[(Math.random() * nodes.length) | 0];
    var best = null, bestD = Infinity;
    for (var i = 0; i < nodes.length; i++) {
      var b = nodes[i];
      if (b === a) continue;
      var d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < LINK_DIST && d < bestD && Math.random() > 0.3) { best = b; bestD = d; }
    }
    if (best) pulses.push({ a: a, b: best, t: 0, speed: rand(0.006, 0.012) });
  }

  function step(dt) {
    var k = dt / 16.67;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx * k;
      n.y += n.vy * k;
      if (n.x < -20) n.x = width + 20; else if (n.x > width + 20) n.x = -20;
      if (n.y < -20) n.y = height + 20; else if (n.y > height + 20) n.y = -20;
    }
    if (pulses.length < 6 && Math.random() < 0.04 * k) spawnPulse();
    for (var j = pulses.length - 1; j >= 0; j--) {
      var p = pulses[j];
      p.t += p.speed * k;
      if (p.t >= 1 || Math.hypot(p.a.x - p.b.x, p.a.y - p.b.y) > LINK_DIST) pulses.splice(j, 1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Links
    ctx.lineWidth = 1;
    for (var i = 0; i < nodes.length; i++) {
      var a = nodes[i];
      for (var j = i + 1; j < nodes.length; j++) {
        var b = nodes[j];
        var dx = a.x - b.x, dy = a.y - b.y;
        if (Math.abs(dx) > LINK_DIST || Math.abs(dy) > LINK_DIST) continue;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK_DIST) {
          var alpha = (1 - d / LINK_DIST) * 0.14;
          ctx.strokeStyle = 'rgba(' + INK + ',' + alpha.toFixed(3) + ')';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Pulses travelling along links
    for (var p = 0; p < pulses.length; p++) {
      var pu = pulses[p];
      var x = pu.a.x + (pu.b.x - pu.a.x) * pu.t;
      var y = pu.a.y + (pu.b.y - pu.a.y) * pu.t;
      var fade = Math.sin(pu.t * Math.PI);
      ctx.strokeStyle = 'rgba(' + ACCENT + ',' + (0.35 * fade).toFixed(3) + ')';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(pu.a.x, pu.a.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(' + ACCENT + ',' + (0.9 * fade).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nodes
    for (var n = 0; n < nodes.length; n++) {
      var node = nodes[n];
      if (node.hub) {
        ctx.fillStyle = 'rgba(' + ACCENT + ',0.12)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(' + ACCENT + ',0.85)';
      } else {
        ctx.fillStyle = 'rgba(' + INK + ',0.32)';
      }
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(time) {
    var dt = lastTime ? Math.min(time - lastTime, 50) : 16.67;
    lastTime = time;
    step(dt);
    draw();
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (running || prefersReducedMotion) return;
    running = true;
    lastTime = 0;
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }
  function update() {
    if (heroVisible && !document.hidden && !prefersReducedMotion) start(); else stop();
  }

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  document.addEventListener('visibilitychange', update);
  reduceMotionQuery.addEventListener('change', function (e) {
    prefersReducedMotion = e.matches;
    update();
    if (prefersReducedMotion) draw();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      heroVisible = entries[0].isIntersecting;
      update();
    }).observe(hero);
  }

  resize();
  update();
})();
