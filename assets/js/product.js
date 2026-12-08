/* ==========================================================================
   MATERIA — карточка декора
   ========================================================================== */

(function () {
  'use strict';

  var titleEl = document.getElementById('productTitle');
  if (!titleEl || typeof DECORS === 'undefined') return;

  var $ = function (s) { return document.querySelector(s); };
  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var d = DECORS.filter(function (item) { return item.id === id; })[0] || DECORS[0];

  var edgeCode = 'ABS ' + d.code;
  var gallery = [
    { src: d.img, tag: 'Поверхность', caption: d.code + ' · ' + d.name + ' · ' + d.surface },
    { src: 'assets/img/interiors/hero-02.jpg', tag: 'В интерьере', caption: 'Декор в интерьере · ' + d.collection },
    { src: 'assets/img/interiors/hero-06.jpg', tag: 'Сценарий', caption: 'Кухня и встроенная мебель · ' + d.collection },
    { src: 'assets/img/film/film-03.jpg', tag: 'Производство', caption: 'Ламинирование и защитная плёнка' }
  ];

  document.title = d.code + ' ' + d.name + ' — ' + d.collection + ' | MATERIA BY LEMARK';
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', d.code + ' ' + d.name + ': ' + d.surface + ', ' + d.thickness + ' мм, формат ' + d.size + '. Коллекция ' + d.collection + ' MATERIA BY LEMARK.');

  /* ---------- Заголовок и описание ---------- */

  $('#productCollection').textContent = d.collection + ' · ' + d.surface;
  titleEl.textContent = d.name;
  $('#productCode').textContent = 'Код декора ' + d.code;
  $('#productCategory').textContent = d.category;
  $('#productDesc').textContent = d.desc;
  $('#crumbCollection').textContent = d.collection;
  $('#crumbCollection').setAttribute('href', 'catalog.html?collection=' + d.collection.replace(/ /g, '-'));
  $('#crumbName').textContent = d.code + ' ' + d.name;

  /* ---------- Галерея ---------- */

  var mainImg = $('#galleryMainImg');
  var mainTag = $('#galleryTag');
  var thumbs = $('#galleryThumbs');
  var lightbox = $('#lightbox');
  var lightboxImg = $('#lightboxImg');
  var lightboxCaption = $('#lightboxCaption');

  thumbs.innerHTML = gallery.map(function (g, i) {
    return '<button class="gallery-thumb' + (i === 0 ? ' is-active' : '') + '" type="button" data-gallery="' + i + '" aria-label="' + g.tag + '">' +
      '<img src="' + g.src + '" alt="' + g.tag + '" loading="lazy"></button>';
  }).join('');

  var current = 0;
  function showImage(i) {
    current = i;
    var g = gallery[i];
    mainImg.src = g.src;
    mainImg.alt = d.code + ' ' + d.name + ' — ' + g.tag.toLowerCase();
    mainTag.textContent = g.tag;
    Array.prototype.forEach.call(thumbs.children, function (b, idx) {
      b.classList.toggle('is-active', idx === i);
    });
  }
  thumbs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gallery]');
    if (b) showImage(Number(b.getAttribute('data-gallery')));
  });

  function openLightbox() {
    var g = gallery[current];
    lightboxImg.src = g.src;
    lightboxImg.alt = mainImg.alt;
    lightboxCaption.textContent = g.caption;
    lightbox.classList.add('is-open');
    document.body.classList.add('is-locked');
    $('#lightboxClose').focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    if (!document.querySelector('.modal.is-open, .drawer.is-open, .search-overlay.is-open, .mobile-nav.is-open, .catalog-sidebar.is-open')) {
      document.body.classList.remove('is-locked');
    }
  }
  var mainBox = $('#galleryMain');
  mainBox.addEventListener('click', openLightbox);
  mainBox.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(); }
  });
  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });

  /* ---------- Характеристики ---------- */

  var specs = [
    ['Артикул', d.code],
    ['Коллекция', d.collection],
    ['Категория', d.category],
    ['Покрытие', d.surface],
    ['Тиснение', d.emboss],
    ['Цветовая группа', d.color],
    ['Тон', d.tone],
    ['Толщина', d.thickness + ' мм'],
    ['Формат листа', d.size + ' × ' + d.thickness + ' мм'],
    ['Сторонность', d.sides],
    ['Кромка', edgeCode + ' · 22 × 1 мм']
  ];

  $('#productSpecs').innerHTML = specs.slice(0, 9).map(function (row) {
    return '<div class="product-specs__row"><dt>' + row[0] + '</dt><dd>' + row[1] + '</dd></div>';
  }).join('');

  $('#tabSpecs').innerHTML = specs.map(function (row) {
    return '<tr><th>' + row[0] + '</th><td>' + row[1] + '</td></tr>';
  }).join('');

  $('#productFeatures').innerHTML = d.features.map(function (f) { return '<span>' + f + '</span>'; }).join('');

  $('#tabDesc').innerHTML =
    '<h2 class="h3">' + d.code + ' ' + d.name + '</h2>' +
    '<p>' + d.desc + '</p>' +
    '<p>Поверхность <strong>' + d.surface.toLowerCase() + '</strong>, тиснение «' + d.emboss.toLowerCase() + '». Тон — ' + d.tone.toLowerCase() + ', цветовая группа — ' + d.color.toLowerCase() + '. Полотно выпускается толщиной ' + d.thickness + ' мм в формате ' + d.size + ' мм.</p>' +
    '<ul>' + d.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +
    '<div class="article-cta">' +
      '<strong>Нужен образец?</strong>' +
      '<p>Пришлём фрагмент полотна и кромку в тон — чтобы оценить цвет при вашем свете.</p>' +
      '<button class="btn btn--outline" type="button" data-open-quote>Заказать образец</button>' +
    '</div>';

  /* ---------- Кромка ---------- */

  $('#edgeImg').src = d.img;
  $('#edgeImg').alt = 'Кромка ' + edgeCode;
  $('#edgeName').textContent = 'Кромка ' + edgeCode;
  $('#edgeDesc').textContent = '22 × 1 мм · цвет и фактура в тон декору ' + d.code;

  /* ---------- Кнопки ---------- */

  var quote = $('#productQuote');
  quote.setAttribute('data-quote-id', d.id);
  quote.setAttribute('data-quote-name', d.code + ' ' + d.name);
  quote.setAttribute('data-quote-code', d.collection + ' · ' + d.surface);
  quote.setAttribute('data-quote-img', d.img);

  /* ---------- Похожие ---------- */

  var same = DECORS.filter(function (item) { return item.collection === d.collection && item.id !== d.id; });
  var other = DECORS.filter(function (item) { return item.collection !== d.collection; });
  var related = same.concat(other).slice(0, 4);

  $('#relatedAll').setAttribute('href', 'catalog.html?collection=' + d.collection.replace(/ /g, '-'));

  $('#relatedGrid').innerHTML = related.map(function (item) {
    return '<article class="pcard">' +
      '<div class="pcard__media">' +
        '<a href="product.html?id=' + item.id + '"><img src="' + item.img + '" alt="Декор ' + item.code + ' ' + item.name + '" loading="lazy"></a>' +
      '</div>' +
      '<div class="pcard__body">' +
        '<div class="pcard__collection">' + item.collection + '<i></i>' + item.surface + '</div>' +
        '<h3 class="pcard__name"><a href="product.html?id=' + item.id + '">' + item.name + '</a><span class="text-muted">' + item.code + '</span></h3>' +
        '<div class="pcard__specs"><span>' + item.thickness + ' мм</span><span>' + item.size + '</span></div>' +
      '</div>' +
    '</article>';
  }).join('');

  /* ---------- Вкладки ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs-nav button'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.tab-panel'));
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-tab');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(function (p) { p.classList.toggle('is-active', p.getAttribute('data-panel') === key); });
    });
  });

  /* ---------- Документы ---------- */

  Array.prototype.forEach.call(document.querySelectorAll('[data-doc]'), function (btn) {
    btn.addEventListener('click', function () {
      if (typeof window.materiaToast === 'function') {
        window.materiaToast('«' + btn.getAttribute('data-doc') + '» отправим на e-mail по запросу');
      }
    });
  });

  /* ---------- Старт ---------- */

  showImage(0);
})();
