/* ═══════════════════════════════════════════════════════════════════
   BYMAX BIO — LANDING · interactions
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ─── Scroll reveal ─────────────────────────────────────────── */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ─── Helix path-draw (hero) ────────────────────────────────── */
  var helix = document.querySelector('.helix-svg');
  if (helix) {
    if (reduced) { helix.classList.add('drawn'); }
    else {
      var ho = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { helix.classList.add('drawn'); ho.disconnect(); } });
      }, { threshold: 0.2 });
      ho.observe(helix);
    }
  }

  /* ─── Draw-line charts (pharmacokinetic) ────────────────────── */
  document.querySelectorAll('.draw-line').forEach(function (path) {
    try {
      var len = path.getTotalLength();
      path.style.setProperty('--len', len);
    } catch (err) {}
  });
  if ('IntersectionObserver' in window && !reduced) {
    var lo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); lo.unobserve(e.target); } });
    }, { threshold: 0.4 });
    document.querySelectorAll('.draw-line').forEach(function (p) { lo.observe(p); });
  } else {
    document.querySelectorAll('.draw-line').forEach(function (p) { p.classList.add('in'); });
  }

  /* ─── Count-up metrics ──────────────────────────────────────── */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = (el.getAttribute('data-decimals')) ? parseInt(el.getAttribute('data-decimals'), 10) : 0;
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    if (reduced) { el.textContent = prefix + target.toFixed(decimals) + suffix; return; }
    var dur = 1500, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = prefix + target.toFixed(decimals) + suffix;
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { animateCount(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { co.observe(el); });
  } else {
    document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = (el.getAttribute('data-prefix')||'') + el.getAttribute('data-count') + (el.getAttribute('data-suffix')||''); });
  }

  /* ─── Heatmap fill on scroll ────────────────────────────────── */
  var heatmap = document.querySelector('.heatmap');
  if (heatmap) {
    var cells = heatmap.querySelectorAll('.cell[data-lvl]');
    var fill = function () {
      cells.forEach(function (c, i) {
        var lvl = c.getAttribute('data-lvl');
        setTimeout(function () { if (lvl !== '0') c.classList.add('l' + lvl); }, reduced ? 0 : i * 9);
      });
    };
    if ('IntersectionObserver' in window) {
      var heo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { fill(); heo.disconnect(); } });
      }, { threshold: 0.3 });
      heo.observe(heatmap);
    } else { fill(); }
  }

  /* ─── Sticky-pin frame switcher (pharmacokinetic) ───────────── */
  var pin = document.querySelector('.pin');
  if (pin) {
    var texts = pin.querySelectorAll('.pin-text');
    var dots = pin.querySelectorAll('.pin-progress span');
    var onScroll = function () {
      var rect = pin.getBoundingClientRect();
      var total = pin.offsetHeight - window.innerHeight;
      var prog = Math.min(Math.max(-rect.top / total, 0), 0.999);
      var idx = Math.floor(prog * texts.length);
      texts.forEach(function (t, i) { t.classList.toggle('active', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─── Carousel tabs ─────────────────────────────────────────── */
  var carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    var tabs = carousel.querySelectorAll('.carousel-tab');
    var imgs = carousel.querySelectorAll('.carousel-phone img');
    var panels = carousel.querySelectorAll('.carousel-panel-text');
    var select = function (i) {
      tabs.forEach(function (t, k) { t.classList.toggle('active', k === i); });
      imgs.forEach(function (m, k) { m.classList.toggle('active', k === i); });
      panels.forEach(function (p, k) { p.classList.toggle('active', k === i); });
    };
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { select(i); }); });
    select(0);
  }

  /* ─── Spotlight cursor ──────────────────────────────────────── */
  if (!reduced && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.spotlight').forEach(function (el) {
      el.addEventListener('mousemove', function (ev) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--cursor-x', (ev.clientX - r.left) + 'px');
        el.style.setProperty('--cursor-y', (ev.clientY - r.top) + 'px');
      });
    });
  }

  /* ─── Waitlist form ─────────────────────────────────────────── */
  document.querySelectorAll('[data-waitlist]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(input.value)) { input.focus(); input.style.borderColor = 'var(--color-danger)'; return; }
      var pill = document.createElement('div');
      pill.className = 'pill pill-success';
      pill.textContent = 'Adicionado! Avisamos no lançamento.';
      form.parentNode.replaceChild(pill, form);
    });
  });

  /* ─── Mobile sticky CTA ─────────────────────────────────────── */
  var stickyCta = document.querySelector('.sticky-cta');
  var hero = document.querySelector('.hero');
  if (stickyCta && hero) {
    if ('IntersectionObserver' in window) {
      var so = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { stickyCta.classList.toggle('show', !e.isIntersecting); });
      }, { threshold: 0 });
      so.observe(hero);
    }
  }

  /* ─── Smooth anchor scroll ──────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - 66;
        window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  });
})();
