/* =========================================================
   Adrian Irimie — demo site interactions
   Pure vanilla JS, no dependencies, works offline.
   ========================================================= */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- i18n strings (dynamic text that lives in JS) ---------- */
  var LANGS = ['hu', 'en', 'zh'];
  var LANG_KEY = 'adrianSiteLang';

  var T = {
    hu: {
      docTitle: 'Adrian Irimie — Kínai → Magyar fordítás | GPSR-szakértő',
      menuOpen: 'Menü megnyitása',
      menuClose: 'Menü bezárása',
      invalid: 'Kérem, töltse ki az összes mezőt helyesen.',
      success: 'Köszönjük! Ez egy demó űrlap — az üzenet nincs elküldve. Élesben: irimieadrian9@gmail.com'
    },
    en: {
      docTitle: 'Adrian Irimie — Chinese → Hungarian translation | GPSR expert',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      invalid: 'Please fill in every field correctly.',
      success: 'Thank you! This is a demo form — the message was not sent. In production: irimieadrian9@gmail.com'
    },
    zh: {
      docTitle: 'Adrian Irimie — 中文 → 匈牙利语翻译 | GPSR 专家',
      menuOpen: '打开菜单',
      menuClose: '关闭菜单',
      invalid: '请正确填写所有字段。',
      success: '谢谢！这是演示表单，消息未发送。正式联系：irimieadrian9@gmail.com'
    }
  };

  var currentLang = 'hu';

  function readStoredLang() {
    var stored = null;
    try { stored = localStorage.getItem(LANG_KEY); } catch (e) {}
    return LANGS.indexOf(stored) > -1 ? stored : 'hu';
  }

  function applyLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = 'hu';
    currentLang = lang;

    document.documentElement.lang = (lang === 'zh' ? 'zh-Hans' : lang);

    // plain text nodes
    var textEls = document.querySelectorAll('[data-hu]');
    for (var i = 0; i < textEls.length; i++) {
      var el = textEls[i];
      var value = el.getAttribute('data-' + lang);
      if (value === null) value = el.getAttribute('data-hu');
      if (value !== null) el.textContent = value;
    }

    // input placeholders
    var phEls = document.querySelectorAll('[data-hu-ph]');
    for (var j = 0; j < phEls.length; j++) {
      var field = phEls[j];
      var ph = field.getAttribute('data-' + lang + '-ph');
      if (ph === null) ph = field.getAttribute('data-hu-ph');
      if (ph !== null) field.setAttribute('placeholder', ph);
    }

    // document title
    if (T[lang] && T[lang].docTitle) document.title = T[lang].docTitle;

    // switcher state
    var btns = document.querySelectorAll('#langSwitch .langsw__btn');
    for (var k = 0; k < btns.length; k++) {
      var active = btns[k].getAttribute('data-lang') === lang;
      btns[k].classList.toggle('is-active', active);
      btns[k].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    // hamburger aria-label
    var tg = document.getElementById('navToggle');
    if (tg && T[lang]) tg.setAttribute('aria-label', T[lang].menuOpen);

    // keep an already-shown form message in the new language
    if (typeof noteMode !== 'undefined' && noteMode !== 'default' && note) {
      note.textContent = T[lang][noteMode];
    }

    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  /* ---------- 0. Demo banner (EN / ZH, dismissible) ---------- */
  var banner = document.getElementById('demoBanner');
  var bannerClose = document.getElementById('demoBannerClose');

  function syncBanner() {
    if (!banner || banner.hidden) {
      document.documentElement.style.removeProperty('--banner-h');
      document.body.classList.remove('has-banner');
      return;
    }
    document.documentElement.style.setProperty('--banner-h', banner.offsetHeight + 'px');
    document.body.classList.add('has-banner');
  }

  if (banner) {
    var bannerSeen = false;
    try { bannerSeen = sessionStorage.getItem('demoBannerClosed') === '1'; } catch (e) {}

    if (bannerSeen) {
      banner.hidden = true;
    } else {
      syncBanner();
      window.addEventListener('resize', syncBanner);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncBanner);
    }

    if (bannerClose) {
      bannerClose.addEventListener('click', function () {
        banner.hidden = true;
        syncBanner();
        try { sessionStorage.setItem('demoBannerClosed', '1'); } catch (e) {}
      });
    }
  }

  /* ---------- 1. Scroll reveal (IntersectionObserver) ---------- */
  var revealEls = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) || reduced) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 2. Nav: scrolled state + mobile menu ---------- */
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  function onScroll() {
    if (window.scrollY > 24) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function closeMenu() {
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  /* ---------- 3. Hero particle field (lightweight canvas) ---------- */
  var canvas = document.getElementById('particles');
  if (canvas && canvas.getContext && !reduced) {
    var ctx = canvas.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, dots = [], raf = null;

    function size() {
      var rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function build() {
      var count = Math.max(18, Math.min(56, Math.round((w * h) / 26000)));
      dots = [];
      for (var i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.6 + 0.6,
          c: Math.random() > 0.78 ? 'rgba(212,168,83,' : 'rgba(255,255,255,'
        });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.c + '0.55)';
        ctx.fill();

        for (var j = i + 1; j < dots.length; j++) {
          var o = dots[j];
          var dx = d.x - o.x, dy = d.y - o.y;
          var dist = dx * dx + dy * dy;
          if (dist < 15000) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = 'rgba(255,255,255,' + (0.10 * (1 - dist / 15000)).toFixed(3) + ')';
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      raf = window.requestAnimationFrame(frame);
    }

    size();
    frame();

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(size, 180);
    });

    // Pause the animation when the hero is off-screen (saves battery).
    if ('IntersectionObserver' in window) {
      var heroIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!raf) raf = window.requestAnimationFrame(frame);
          } else if (raf) {
            window.cancelAnimationFrame(raf);
            raf = null;
          }
        });
      }, { threshold: 0 });
      heroIO.observe(canvas);
    }
  }

  /* ---------- 4. Demo contact form ---------- */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  var noteMode = 'default';

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var message = form.querySelector('#message');
      var valid = true;

      [name, email, message].forEach(function (field) {
        var empty = !field.value.trim();
        var badEmail = field === email && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        if (empty || badEmail) {
          field.style.borderColor = 'rgba(196,30,58,.85)';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) {
        note.textContent = T[currentLang].invalid;
        note.classList.remove('is-success');
        noteMode = 'invalid';
        return;
      }

      note.textContent = T[currentLang].success;
      note.classList.add('is-success');
      noteMode = 'success';
      form.reset();
    });
  }

  /* ---------- 5. Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- 6. Language switcher (HU / EN / ZH) ---------- */
  var langSwitch = document.getElementById('langSwitch');

  if (langSwitch) {
    langSwitch.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.langsw__btn') : null;
      if (!btn) return;
      var lang = btn.getAttribute('data-lang');
      if (!lang || lang === currentLang) return;
      applyLang(lang);
      // a fresh language deserves a fresh banner
      try { sessionStorage.removeItem('demoBannerClosed'); } catch (err) {}
      if (banner && banner.hidden) {
        banner.hidden = false;
        syncBanner();
      }
    });
  }

  // restore the visitor's saved language
  applyLang(readStoredLang());
})();
