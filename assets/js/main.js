/* ==========================================================================
   MATERIA BY LEMARK — общий интерфейс
   ========================================================================== */

(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = function () { return window.matchMedia('(max-width: 1024px)').matches; };

  /* ---------- Тост ---------- */

  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3200);
  }
  window.materiaToast = toast;

  /* ---------- Блокировка скролла ---------- */

  var locks = 0;
  function lock() {
    locks += 1;
    if (locks === 1) document.body.classList.add('is-locked');
  }
  function unlock() {
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.classList.remove('is-locked');
  }

  /* ---------- Шапка ---------- */

  var header = $('.site-header');
  var lastScroll = 0;
  function onScrollHeader() {
    if (!header) return;
    var y = window.scrollY || window.pageYOffset;
    if (y > 24) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
    lastScroll = y;
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* Мега-меню: клик для клавиатуры и тач-устройств */
  function closeMega() {
    $$('.nav__item--has-mega, .nav__item--has-drop').forEach(function (i) {
      i.classList.remove('is-open');
      var b = $('.nav__link', i);
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  $$('.nav__item--has-mega > .nav__link, .nav__item--has-drop > .nav__link').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var item = btn.parentElement;
      var open = item.classList.contains('is-open');
      closeMega();
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item--has-mega, .nav__item--has-drop')) closeMega();
  });

  /* ---------- Мобильное меню ---------- */

  var mobileNav = $('#mobileNav');
  function openMobile() {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    document.body.classList.add('is-locked');
    var close = $('.mobile-nav__close', mobileNav);
    if (close) close.focus();
  }
  function closeMobile() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    if (!document.body.classList.contains('is-locked')) return;
    if (!$('.search-overlay.is-open') && !$('.modal.is-open') && !$('.drawer.is-open')) {
      document.body.classList.remove('is-locked');
    }
  }
  $$('[data-open-mobile]').forEach(function (b) { b.addEventListener('click', openMobile); });
  $$('[data-close-mobile]').forEach(function (b) { b.addEventListener('click', closeMobile); });

  /* ---------- Поиск ---------- */

  var searchOverlay = $('#searchOverlay');
  var searchInput = $('#searchInput');
  var searchResults = $('#searchResults');
  var searchKey = '';

  var PAGES = [
    { name: 'Каталог — для мебели', meta: 'Раздел', url: 'catalog.html' },
    { name: 'Каталог — для строительства', meta: 'Раздел', url: 'index.html#catalog' },
    { name: 'Коллекции фасадных полотен', meta: 'Раздел', url: 'index.html#collections' },
    { name: 'Услуги и обработка', meta: 'Раздел', url: 'services.html' },
    { name: 'О компании', meta: 'Раздел', url: 'about.html' },
    { name: 'Блог', meta: 'Раздел', url: 'blog.html' },
    { name: 'Контакты и филиалы', meta: 'Раздел', url: 'contacts.html' },
    { name: 'Обработка по чертежу', meta: 'Услуга', url: 'services.html#drawing' }
  ];

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('is-open');
    document.body.classList.add('is-locked');
    renderSearch(searchInput ? searchInput.value : '');
    setTimeout(function () { if (searchInput) searchInput.focus(); }, 60);
  }
  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  }
  $$('[data-open-search]').forEach(function (b) { b.addEventListener('click', openSearch); });
  $$('[data-close-search]').forEach(function (b) { b.addEventListener('click', closeSearch); });
  if (searchOverlay) {
    searchOverlay.addEventListener('click', function (e) {
      if (e.target === searchOverlay) closeSearch();
    });
  }

  function renderSearch(q) {
    if (!searchResults) return;
    q = (q || '').trim().toLowerCase();
    searchKey = q;
    var html = '';
    var count = 0;

    if (q.length > 0) {
      var decors = DECORS.filter(function (d) {
        return (d.name + ' ' + d.code + ' ' + d.collection + ' ' + d.surface + ' ' + d.tone).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);
      if (decors.length) {
        decors.forEach(function (d) {
          html += '<a class="search-result" href="product.html?id=' + d.id + '">' +
            '<img src="' + d.img + '" alt="" loading="lazy">' +
            '<span class="search-result__body"><strong>' + d.name + '</strong><span>' + d.code + ' · ' + d.collection + '</span></span></a>';
        });
        count += decors.length;
      }
      var pages = PAGES.filter(function (p) { return p.name.toLowerCase().indexOf(q) !== -1; }).slice(0, 4);
      pages.forEach(function (p) {
        html += '<a class="search-result" href="' + p.url + '">' +
          '<span class="search-result__body"><strong>' + p.name + '</strong><span>' + p.meta + '</span></span></a>';
      });
      count += pages.length;
      if (!count) html = '<div class="search-empty">Ничего не найдено. Попробуйте код декора, коллекцию или название.</div>';
    } else {
      html = PAGES.slice(0, 6).map(function (p) {
        return '<a class="search-result" href="' + p.url + '">' +
          '<span class="search-result__body"><strong>' + p.name + '</strong><span>' + p.meta + '</span></span></a>';
      }).join('');
    }
    searchResults.innerHTML = html;
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        var first = searchResults ? searchResults.querySelector('a') : null;
        if (first) window.location.href = first.getAttribute('href');
      }
    });
  }

  /* ---------- Модальное окно заявки ---------- */

  var modal = $('#quoteModal');
  var quoteForm = $('#quoteForm');
  var quoteProduct = $('#quoteProduct');
  var lastFocus = null;

  function openQuote(data) {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.remove('is-sent');
    if (quoteProduct) {
      var img = data && data.img ? data.img : '';
      var title = data && data.name ? data.name : '';
      var code = data && data.code ? data.code : '';
      if (title) {
        quoteProduct.hidden = false;
        quoteProduct.innerHTML = (img ? '<img src="' + img + '" alt="">' : '') +
          '<div><strong>' + title + '</strong><span>' + code + '</span></div>';
      } else {
        quoteProduct.hidden = true;
        quoteProduct.innerHTML = '';
      }
    }
    modal.classList.add('is-open');
    lock();
    setTimeout(function () {
      var first = modal.querySelector('input:not([type="hidden"]), textarea');
      if (first) first.focus();
    }, 80);
  }
  function closeQuote() {
    if (!modal) return;
    modal.classList.remove('is-open');
    unlock();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-quote]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      openQuote({ name: b.getAttribute('data-name'), code: b.getAttribute('data-code'), img: b.getAttribute('data-img') });
    });
  });
  $$('[data-close-quote]').forEach(function (b) { b.addEventListener('click', closeQuote); });
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.classList.contains('modal__backdrop')) closeQuote();
    });
  }
  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!quoteForm.checkValidity()) { quoteForm.reportValidity(); return; }
      modal.classList.add('is-sent');
      var successName = $('#quoteSuccessName');
      var nameInput = quoteForm.querySelector('[name="name"]');
      if (successName && nameInput && nameInput.value.trim()) successName.textContent = nameInput.value.trim() + ',';
      setTimeout(function () {
        quoteForm.reset();
        modal.classList.remove('is-open', 'is-sent');
        unlock();
      }, 4200);
    });
  }

  /* ---------- Делегирование: запрос цены ---------- */

  document.addEventListener('click', function (e) {
    var soon = e.target.closest('[data-soon]');
    if (soon) {
      e.preventDefault();
      toast('Ссылка появится в следующей версии сайта');
      return;
    }
    var quote = e.target.closest('[data-quote-id]');
    if (quote) {
      e.preventDefault();
      openQuote({
        name: quote.getAttribute('data-quote-name'),
        code: quote.getAttribute('data-quote-code'),
        img: quote.getAttribute('data-quote-img')
      });
    }
  });

  /* ---------- Телефонная маска ---------- */

  $$('input[type="tel"]').forEach(function (input) {
    input.addEventListener('input', function () {
      var digits = input.value.replace(/\D/g, '');
      if (!digits) { input.value = ''; return; }
      if (digits[0] === '8') digits = '7' + digits.slice(1);
      if (digits[0] !== '7') digits = '7' + digits;
      digits = digits.slice(0, 11);
      var out = '+7';
      if (digits.length > 1) out += ' (' + digits.slice(1, 4);
      if (digits.length >= 5) out += ') ' + digits.slice(4, 7);
      if (digits.length >= 8) out += '-' + digits.slice(7, 9);
      if (digits.length >= 10) out += '-' + digits.slice(9, 11);
      input.value = out;
    });
  });

  /* ---------- Демо-формы ---------- */

  $$('[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var success = form.parentElement.querySelector('[data-form-success]');
      if (success) {
        form.hidden = true;
        success.hidden = false;
      } else {
        toast('Заявка отправлена. Мы свяжемся с вами в рабочее время.');
        form.reset();
      }
    });
  });

  /* ---------- Загрузка чертежа ---------- */

  $$('[data-upload]').forEach(function (zone) {
    var input = zone.querySelector('input[type="file"]');
    var fileName = zone.querySelector('.upload__file');
    if (!input) return;
    function setFile(file) {
      if (!file) return;
      if (fileName) fileName.textContent = file.name + ' · ' + (Math.round(file.size / 1024)) + ' КБ';
      zone.classList.add('has-file');
    }
    input.addEventListener('change', function () { setFile(input.files[0]); });
    zone.addEventListener('dragover', function (e) { e.preventDefault(); zone.classList.add('is-drag'); });
    zone.addEventListener('dragleave', function () { zone.classList.remove('is-drag'); });
    zone.addEventListener('drop', function (e) {
      e.preventDefault();
      zone.classList.remove('is-drag');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        try { input.files = e.dataTransfer.files; } catch (err) {}
        setFile(e.dataTransfer.files[0]);
      }
    });
    zone.addEventListener('click', function (e) {
      if (e.target !== input) input.click();
    });
  });
  $$('[data-upload-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      toast('Чертёж принят. Инженер свяжется с вами для расчёта.');
      form.reset();
      var zone = form.closest('.upload');
      if (zone) {
        var z = zone.querySelector('[data-upload]');
        if (z) { z.classList.remove('has-file'); var f = z.querySelector('.upload__file'); if (f) f.textContent = ''; }
      }
    });
  });

  /* ---------- Появление блоков ---------- */

  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal, .reveal-img').forEach(function (el) { io.observe(el); });
  } else {
    $$('.reveal, .reveal-img').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* Fallback: страховка, чтобы блоки с reveal-анимацией появлялись в зоне видимости */
  var checkReveals = function () {
    $$('.reveal, .reveal-img').forEach(function (el) {
      if (el.classList.contains('is-in')) return;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
    });
  };
  window.addEventListener('scroll', checkReveals, { passive: true });
  window.addEventListener('resize', checkReveals, { passive: true });
  checkReveals();

  /* ---------- Параллакс hero ---------- */

  var heroImg = $('.hero__media img');
  if (heroImg && !reduced) {
    var ticking = false;
    function parallax() {
      var y = window.scrollY || 0;
      if (y < window.innerHeight * 1.2) {
        heroImg.style.setProperty('--parallax', (-y * 0.055).toFixed(1) + 'px');
      }
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
  }

  /* ---------- Коллекции ---------- */

  var colSection = $('[data-collections]');
  if (colSection) {
    var track = $('.collections__track', colSection);
    var viewport = $('.collections__viewport', colSection);
    var progress = $('.collections__progress span', colSection);
    var counter = $('[data-collections-counter]', colSection);
    var cards = $$('.collection-card', colSection);
    var colIndex = 0;
    var colTimer = null;
    var colPaused = false;
    var colResume = null;
    var COL_DELAY = 4500;

    function renderCounter() {
      if (!counter) return;
      var idx = Math.min(cards.length, colIndex + 1);
      counter.innerHTML = '<b>0' + idx + '</b> / 0' + cards.length;
    }

    function maxOffset() {
      return track && viewport ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0;
    }

    function offsetFor(i) {
      if (!cards.length) return 0;
      var card = cards[Math.min(i, cards.length - 1)];
      return Math.min(maxOffset(), Math.max(0, card.offsetLeft - cards[0].offsetLeft));
    }

    function renderCollections() {
      renderCounter();
      if (!track || !viewport || isMobile()) return;
      track.style.transform = 'translate3d(' + (-offsetFor(colIndex)).toFixed(1) + 'px,0,0)';
      if (progress) {
        var p = cards.length > 1 ? colIndex / (cards.length - 1) : 0;
        progress.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      }
    }

    function goTo(i) {
      if (!cards.length) return;
      colIndex = (i + cards.length) % cards.length;
      if (isMobile() && viewport) {
        viewport.scrollTo({ left: offsetFor(colIndex), behavior: reduced ? 'auto' : 'smooth' });
      }
      renderCollections();
    }

    function startAuto() {
      if (reduced || !cards.length) return;
      if (colTimer) clearInterval(colTimer);
      colTimer = setInterval(function () {
        if (colPaused || document.hidden) return;
        goTo(colIndex + 1);
      }, COL_DELAY);
    }

    function holdAuto(ms) {
      colPaused = true;
      clearTimeout(colResume);
      colResume = setTimeout(function () { colPaused = false; }, ms);
    }

    $$('.collections__arrow', colSection).forEach(function (btn) {
      btn.addEventListener('click', function () {
        goTo(colIndex + (btn.getAttribute('data-dir') === 'next' ? 1 : -1));
        startAuto();
      });
    });

    /* Пауза, пока пользователь смотрит блок: наведение, фокус, касание */
    colSection.addEventListener('pointerenter', function () { colPaused = true; });
    colSection.addEventListener('pointerleave', function () { colPaused = false; });
    colSection.addEventListener('focusin', function () { colPaused = true; });
    colSection.addEventListener('focusout', function () { colPaused = false; });
    if (viewport) {
      viewport.addEventListener('touchstart', function () { holdAuto(8000); }, { passive: true });
      viewport.addEventListener('wheel', function () { holdAuto(1500); }, { passive: true });
      viewport.addEventListener('scroll', function () {
        if (!isMobile()) return;
        var w = viewport.clientWidth;
        colIndex = Math.min(cards.length - 1, Math.max(0, Math.round(viewport.scrollLeft / w)));
        renderCounter();
      }, { passive: true });
    }
    document.addEventListener('visibilitychange', function () {
      colPaused = document.hidden;
    });

    window.addEventListener('resize', renderCollections);
    renderCollections();
    startAuto();
  }

  /* ---------- Год ---------- */

  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Escape ---------- */

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (modal && modal.classList.contains('is-open')) { closeQuote(); return; }
    if (searchOverlay && searchOverlay.classList.contains('is-open')) { closeSearch(); return; }
    if (mobileNav && mobileNav.classList.contains('is-open')) { closeMobile(); return; }
    closeMega();
  });

  /* ---------- Интро ---------- */

  var intro = $('#intro');
  if (intro) {
    var seen = false;
    try { seen = sessionStorage.getItem('materia_intro') === '1'; } catch (err) {}
    if (seen || reduced) {
      intro.parentNode.removeChild(intro);
    } else {
      document.body.classList.add('is-locked', 'intro-active');
      var video = intro.querySelector('video');
      var canVideo = window.matchMedia('(min-width: 768px)').matches && !(navigator.connection && navigator.connection.saveData);
      var loadingSince = Date.now();
      var goLive = function () {
        var left = Math.max(0, 1200 - (Date.now() - loadingSince));
        setTimeout(function () { intro.classList.add('is-live'); }, left);
      };
      if (canVideo && video && video.getAttribute('data-src')) {
        video.src = video.getAttribute('data-src');
        video.muted = true;
        /* Заставка уходит сразу, как только видео реально готово появиться на экране */
        ['playing', 'canplay'].forEach(function (evt) {
          video.addEventListener(evt, goLive, { once: true });
        });
        video.play().catch(function () {});
        setTimeout(goLive, 6000);
      } else {
        intro.classList.add('intro--static');
        if (video) video.remove();
        setTimeout(goLive, 1500);
      }

      var dismissed = false;
      var dismiss = function () {
        if (dismissed) return;
        dismissed = true;
        try { sessionStorage.setItem('materia_intro', '1'); } catch (err) {}
        intro.classList.add('is-leaving');
        setTimeout(function () {
          if (intro.parentNode) intro.parentNode.removeChild(intro);
          document.body.classList.remove('is-locked', 'intro-active');
          window.scrollTo(0, 0);
        }, 1000);
      };
      var start = Date.now();
      var wheel = function (e) {
        if (Date.now() - start < 900) return;
        if (Math.abs(e.deltaY) < 8) return;
        dismiss();
      };
      window.addEventListener('wheel', wheel, { passive: true });
      window.addEventListener('touchmove', dismiss, { passive: true });
      window.addEventListener('keydown', function (e) {
        if (['Escape', 'Enter', ' ', 'ArrowDown', 'PageDown'].indexOf(e.key) !== -1) dismiss();
      });
      var skip = $('.intro__skip', intro);
      if (skip) skip.addEventListener('click', dismiss);
      intro.addEventListener('click', function (e) {
        if (e.target.closest('.intro__skip')) return;
        dismiss();
      });
      var timer = $('.intro__timer', intro);
      if (timer) {
        setInterval(function () {
          if (dismissed) return;
          var s = Math.floor((Date.now() - start) / 1000);
          timer.textContent = '00:' + String(s % 60).padStart(2, '0');
        }, 1000);
      }
    }
  }

  /* ---------- Счётчики цифр ---------- */

  (function initCounters() {
    var els = $$('[data-count]');
    if (!els.length) return;

    var format = function (n) { return Math.round(n).toLocaleString('ru-RU'); };

    var animate = function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;
      if (reduced) { el.textContent = format(target); return; }
      var duration = 1600;
      var start = null;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(target * eased);
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = format(target);
      };
      window.requestAnimationFrame(step);
    };

    els.forEach(function (el) { if (!reduced) el.textContent = "0"; });

    if (!("IntersectionObserver" in window) || reduced) { els.forEach(animate); return; }

    /* Наблюдаем за секциями, а не за самими цифрами: элементы внутри
       раскрывающихся блоков (clip-path) иначе не считаются видимыми. */
    var groups = new Map();
    els.forEach(function (el) {
      var host = el.closest(".hero, .statement, section") || document.body;
      if (!groups.has(host)) groups.set(host, []);
      groups.get(host).push(el);
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        (groups.get(entry.target) || []).forEach(animate);
        groups.delete(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15 });

    groups.forEach(function (_, host) { io.observe(host); });
  })();

  /* ---------- Активный пункт меню ---------- */

  var page = window.location.pathname.split('/').pop() || 'index.html';
  $$('.nav__link[href], .mobile-nav__link[href]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === page) {
      a.classList.add('is-current');
      a.setAttribute('aria-current', 'page');
    }
  });
})();
