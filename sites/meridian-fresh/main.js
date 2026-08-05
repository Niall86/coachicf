/* =========================================================
   Meridian Fresh — интерактив лендинга
   1. Конфиг внешних ссылок (CTA)
   2. Мобильное меню + плавный скролл + scrollspy
   3. GSAP: fade-up секций и параллакс
   4. Карусель отзывов
   5. Форма записи
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. Конфиг ссылок ----------
     Замените плейсхолдеры на реальные адреса — они подставятся
     во все элементы с соответствующим data-link. */
  var SITE_LINKS = {
    telegram: '#',                       // напр. 'https://t.me/your_bot'
    instagram: '#',                      // напр. 'https://instagram.com/AnnaOvrakh'
    email: 'mailto:hello@example.com',   // напр. 'mailto:coach@domain.com'
    privacy: '#'                         // напр. '/privacy-policy/'
  };

  function applyLinks() {
    document.querySelectorAll('[data-link]').forEach(function (el) {
      var key = el.getAttribute('data-link');
      var url = SITE_LINKS[key];
      if (!url || url === '#') return;
      el.setAttribute('href', url);
      if (/^https?:/.test(url)) {
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener');
      }
    });
  }

  /* ---------- 2. Навигация ---------- */
  function initNav() {
    var toggle = document.getElementById('nav-toggle');
    var links = document.getElementById('nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    });

    links.addEventListener('click', function (e) {
      if (e.target.closest('.nav-link')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initSmoothScroll() {
    var header = document.querySelector('.navbar');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;

      var id = link.getAttribute('href');
      if (!id || id === '#') return;

      var target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      var offset = header ? header.offsetHeight + 12 : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
      history.replaceState(null, '', id);
    });
  }

  function initScrollSpy() {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    var sections = navLinks
      .map(function (link) { return document.querySelector(link.getAttribute('href')); })
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- 3. Анимации GSAP ---------- */
  function initAnimations() {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof window.gsap === 'undefined') return;

    var gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

    // базовый fade-up для секций
    gsap.utils.toArray('.animate-section').forEach(function (section) {
      gsap.from(section, {
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true
        }
      });
    });

    // ступенчатое появление карточек внутри сеток
    gsap.utils.toArray('.feature-grid, .price-grid, .steps, .fact-grid').forEach(function (grid) {
      gsap.from(grid.children, {
        opacity: 0,
        y: 24,
        duration: 0.55,
        ease: 'power2.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          once: true
        }
      });
    });

    // лёгкий параллакс для иллюстраций
    if (window.matchMedia('(min-width: 992px)').matches) {
      gsap.utils.toArray('.parallax').forEach(function (el) {
        gsap.to(el, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: { trigger: el, scrub: 0.8 }
        });
      });
    }

    // пересчёт позиций после загрузки шрифтов и изображений
    if (window.ScrollTrigger) {
      window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
    }
  }

  /* ---------- 4. Карусель отзывов ---------- */
  function initSlider() {
    var slider = document.querySelector('[data-slider]');
    if (!slider) return;

    var track = slider.querySelector('[data-slider-track]');
    var dotsBox = slider.querySelector('[data-slider-dots]');
    var prev = document.querySelector('[data-slider-prev]');
    var next = document.querySelector('[data-slider-next]');
    var slides = Array.prototype.slice.call(track.children);
    var index = 0;

    function perView() {
      if (window.matchMedia('(max-width: 767px)').matches) return 1;
      if (window.matchMedia('(max-width: 991px)').matches) return 2;
      return 3;
    }

    function maxIndex() {
      return Math.max(0, slides.length - perView());
    }

    function render() {
      index = Math.min(index, maxIndex());
      var slide = slides[0];
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      var step = slide.getBoundingClientRect().width + gap;

      track.style.transform = 'translateX(' + -(index * step) + 'px)';

      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index >= maxIndex();

      Array.prototype.slice.call(dotsBox.children).forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    }

    function buildDots() {
      dotsBox.innerHTML = '';
      for (var i = 0; i <= maxIndex(); i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', 'Отзыв ' + (i + 1));
        dot.addEventListener('click', (function (target) {
          return function () { index = target; render(); };
        })(i));
        dotsBox.appendChild(dot);
      }
    }

    if (prev) prev.addEventListener('click', function () { index = Math.max(0, index - 1); render(); });
    if (next) next.addEventListener('click', function () { index = Math.min(maxIndex(), index + 1); render(); });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { buildDots(); render(); }, 150);
    });

    buildDots();
    render();
  }

  /* ---------- 5. Форма записи ---------- */
  function initForm() {
    var form = document.getElementById('booking-form');
    if (!form) return;

    var note = form.querySelector('[data-form-note]');
    var defaultNote = note ? note.textContent : '';

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var required = form.querySelectorAll('[required]');
      var valid = true;

      required.forEach(function (field) {
        var ok = field.value.trim() !== '' && (field.type !== 'email' || /.+@.+\..+/.test(field.value));
        field.classList.toggle('is-invalid', !ok);
        if (!ok) valid = false;
      });

      if (!note) return;

      if (!valid) {
        note.textContent = 'Проверьте имя и корректность email.';
        note.className = 'small-text form-note is-error';
        return;
      }

      // TODO: подключить реальную отправку (webhook / CRM / Telegram-бот)
      note.textContent = 'Спасибо! Заявка принята — я свяжусь с вами в ближайшее время.';
      note.className = 'small-text form-note is-success';
      form.reset();

      setTimeout(function () {
        note.textContent = defaultNote;
        note.className = 'small-text form-note';
      }, 6000);
    });
  }

  /* ---------- Инициализация ---------- */
  function init() {
    applyLinks();
    initNav();
    initSmoothScroll();
    initScrollSpy();
    initSlider();
    initForm();
    initAnimations();

    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
