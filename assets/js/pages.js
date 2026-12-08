/* ==========================================================================
   MATERIA — внутренние страницы: услуги, блог, статья, филиалы, кабинет
   ========================================================================== */

(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var toast = function (msg) {
    if (typeof window.materiaToast === 'function') window.materiaToast(msg);
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------- Услуги ---------- */

  var servicesList = $('#servicesList');
  if (servicesList && typeof SERVICES !== 'undefined') {
    servicesList.innerHTML = SERVICES.map(function (s) {
      return '<article class="service-row reveal">' +
        '<span class="service-row__index">' + s.index + '</span>' +
        '<div><h2 class="service-row__title">' + s.title + '</h2></div>' +
        '<div class="service-row__desc">' +
          '<p><strong style="color:var(--ink);font-weight:500">' + s.lead + '</strong></p>' +
          '<p>' + s.desc + '</p>' +
          '<ul>' + s.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
        '</div>' +
        '<div class="service-row__media"><img src="' + s.img + '" alt="' + s.title + '" loading="lazy"></div>' +
      '</article>';
    }).join('');

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      $$('.service-row.reveal', servicesList).forEach(function (el) { io.observe(el); });
    } else {
      $$('.service-row.reveal', servicesList).forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- Блог ---------- */

  var blogFeatured = $('#blogFeatured');
  var blogGrid = $('#blogGrid');
  var blogFilters = $('#blogFilters');

  if (blogFeatured && typeof BLOG !== 'undefined') {
    var featured = BLOG[0];
    blogFeatured.innerHTML =
      '<a class="blog-featured" href="article.html?id=' + featured.id + '">' +
        '<div class="blog-featured__media"><img src="' + featured.img + '" alt="' + esc(featured.title) + '"></div>' +
        '<div class="blog-featured__body">' +
          '<span class="blog-meta"><span>' + featured.tag + '</span><i></i><span>' + featured.date + '</span><i></i><span>' + featured.read + '</span></span>' +
          '<h2 class="h2">' + featured.title + '</h2>' +
          '<p>' + featured.lead + '</p>' +
          '<span class="link-arrow">Читать статью <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19L19 5M9 5h10v10"/></svg></span>' +
        '</div>' +
      '</a>';

    var tags = ['Все'];
    BLOG.forEach(function (p) { if (tags.indexOf(p.tag) === -1) tags.push(p.tag); });
    var activeTag = 'Все';

    blogFilters.innerHTML = tags.map(function (tag) {
      return '<button class="blog-filter' + (tag === activeTag ? ' is-active' : '') + '" type="button" data-tag="' + tag + '">' + tag + '</button>';
    }).join('');

    function postCard(p) {
      return '<article class="post-card reveal is-in">' +
        '<a class="post-card__media" href="article.html?id=' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + esc(p.title) + '" loading="lazy">' +
          '<span class="post-card__tag">' + p.tag + '</span>' +
        '</a>' +
        '<div class="post-card__body">' +
          '<span class="blog-meta"><span>' + p.date + '</span><i></i><span>' + p.read + '</span></span>' +
          '<h3 class="post-card__title"><a href="article.html?id=' + p.id + '">' + p.title + '</a></h3>' +
          '<p>' + p.lead + '</p>' +
          '<a class="link-arrow" href="article.html?id=' + p.id + '">Читать <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19L19 5M9 5h10v10"/></svg></a>' +
        '</div>' +
      '</article>';
    }

    function renderBlog() {
      var list = activeTag === 'Все' ? BLOG.slice(1) : BLOG.filter(function (p) { return p.tag === activeTag; });
      blogGrid.innerHTML = list.map(postCard).join('');
    }

    blogFilters.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tag]');
      if (!b) return;
      activeTag = b.getAttribute('data-tag');
      $$('.blog-filter', blogFilters).forEach(function (x) { x.classList.toggle('is-active', x === b); });
      renderBlog();
    });

    renderBlog();
  }

  /* ---------- Статья ---------- */

  var articleTitle = $('#articleTitle');
  if (articleTitle && typeof BLOG !== 'undefined') {
    var aid = new URLSearchParams(window.location.search).get('id');
    var post = BLOG.filter(function (p) { return p.id === aid; })[0] || BLOG[0];

    document.title = post.title + ' — MATERIA BY LEMARK';
    articleTitle.textContent = post.title;
    $('#articleCrumb').textContent = post.tag;
    $('#articleLead').textContent = post.lead;
    $('#articleCover').src = post.img;
    $('#articleCover').alt = post.title;
    $('#articleMeta').innerHTML =
      '<span>' + post.tag + '</span><i></i><span>' + post.date + '</span><i></i><span>' + post.read + ' чтения</span>';

    $('#articleAside').innerHTML =
      '<span class="mono">В статье</span>' +
      post.body.map(function (sec, i) {
        return '<a href="#s' + i + '">' + sec.h + '</a>';
      }).join('');

    $('#articleBody').innerHTML =
      post.body.map(function (sec, i) {
        var p = sec.p;
        var html = '<section id="s' + i + '"><h2>' + sec.h + '</h2>';
        if (Array.isArray(p)) {
          html += p.map(function (t) { return '<p>' + t + '</p>'; }).join('');
        } else {
          html += '<p>' + p + '</p>';
        }
        html += '</section>';
        return html;
      }).join('') +
      '<div class="article-cta">' +
        '<strong>Нужен совет по декору?</strong>' +
        '<p>Пришлём образцы и подберём покрытие под ваш проект.</p>' +
        '<button class="btn btn--accent" type="button" data-open-quote>Запросить консультацию' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19L19 5M9 5h10v10"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="article-share">' +
        '<span>Поделиться</span>' +
        '<a href="https://t.me/share/url?url=' + encodeURIComponent(window.location.href) + '" target="_blank" rel="noopener" aria-label="Поделиться в Telegram">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 3L3 10.5l6 2.5 2.5 6L21 3zM9 13l4-4"/></svg></a>' +
        '<a href="https://vk.com/share.php?url=' + encodeURIComponent(window.location.href) + '" target="_blank" rel="noopener" aria-label="Поделиться во ВКонтакте">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 9c.5 4 3 7 8 7h1v-3c2 0 3.5 1.5 4 3h2c-.5-2.5-2-4-3-4.5 1-.5 2.5-2 2.8-4h-2c-.4 1.7-1.7 3.2-3.8 3.5V7.5H11V12C8 11 6.5 8 6.5 7.5H4V9z"/></svg></a>' +
      '</div>';

    var related = BLOG.filter(function (p) { return p.id !== post.id; }).slice(0, 3);
    $('#articleRelated').innerHTML = related.map(function (p) {
      return '<article class="post-card">' +
        '<a class="post-card__media" href="article.html?id=' + p.id + '">' +
          '<img src="' + p.img + '" alt="' + esc(p.title) + '" loading="lazy">' +
          '<span class="post-card__tag">' + p.tag + '</span>' +
        '</a>' +
        '<div class="post-card__body">' +
          '<span class="blog-meta"><span>' + p.date + '</span><i></i><span>' + p.read + '</span></span>' +
          '<h3 class="post-card__title"><a href="article.html?id=' + p.id + '">' + p.title + '</a></h3>' +
          '<p>' + p.lead + '</p>' +
          '<a class="link-arrow" href="article.html?id=' + p.id + '">Читать <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19L19 5M9 5h10v10"/></svg></a>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ---------- Филиалы ---------- */

  var branchList = $('#branchList');
  if (branchList && typeof BRANCHES !== 'undefined') {
    branchList.innerHTML = BRANCHES.map(function (b) {
      var phoneDigits = b.phone.replace(/\D/g, '');
      return '<div class="branch" data-search="' + esc((b.city + ' ' + b.address).toLowerCase()) + '">' +
        '<div class="branch__city"><strong>' + b.city + '</strong>' +
          '<span class="branch__tag' + (b.main ? ' branch__tag--main' : '') + '">' + (b.tag || 'Филиал') + '</span></div>' +
        '<div class="branch__address">' + b.address + '</div>' +
        '<div class="branch__phone"><a href="tel:+' + phoneDigits + '">' + b.phone + '</a><span>' + b.email + '</span></div>' +
        '<div class="branch__hours">' + b.hours.replace(', ', '<br>') + '</div>' +
      '</div>';
    }).join('');

    var branchSearch = $('#branchSearch');
    var branchEmpty = $('#branchEmpty');
    if (branchSearch) {
      branchSearch.addEventListener('input', function () {
        var q = branchSearch.value.trim().toLowerCase();
        var shown = 0;
        $$('.branch', branchList).forEach(function (row) {
          var hit = !q || row.getAttribute('data-search').indexOf(q) !== -1;
          row.classList.toggle('is-hidden', !hit);
          if (hit) shown += 1;
        });
        if (branchEmpty) branchEmpty.hidden = shown !== 0;
      });
    }
  }

  /* ---------- Документы ---------- */

  $$('[data-doc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      toast('«' + btn.getAttribute('data-doc') + '» отправим на e-mail по запросу');
    });
  });

  /* ---------- Кабинет ---------- */

  var cabinetForm = $('[data-cabinet-form]');
  if (cabinetForm) {
    cabinetForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!cabinetForm.checkValidity()) { cabinetForm.reportValidity(); return; }
      toast('Демо-вход выполнен. В рабочей версии откроется личный кабинет.');
      cabinetForm.reset();
    });
  }
})();
