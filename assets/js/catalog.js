/* ==========================================================================
   MATERIA — каталог: фильтры, сортировка, карточки, подборка
   ========================================================================== */

(function () {
  'use strict';

  var grid = document.getElementById('products');
  if (!grid || typeof DECORS === 'undefined') return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var sidebar = document.getElementById('catalogSidebar');
  var filterGroups = document.getElementById('filterGroups');
  var activeChips = document.getElementById('activeChips');
  var countEl = document.getElementById('catalogCount');
  var sortSelect = document.getElementById('sortSelect');
  var loadMore = document.getElementById('loadMore');
  var backdrop = document.getElementById('filtersBackdrop');
  var quick = document.getElementById('collectionQuick');

  var state = {
    q: '',
    collection: [],
    surface: [],
    emboss: [],
    color: [],
    thickness: [],
    size: [],
    sides: [],
    features: [],
    sort: 'default',
    visible: 12
  };

  var params = new URLSearchParams(window.location.search);
  ['collection', 'surface', 'emboss', 'color', 'thickness', 'size', 'sides', 'features'].forEach(function (key) {
    var raw = params.get(key);
    if (!raw) return;
    var value = raw;
    if (key === 'collection') value = raw.replace(/-/g, ' ');
    state[key] = value.split(',').map(function (v) { return v.trim(); }).filter(Boolean);
  });
  if (params.get('q')) state.q = params.get('q');
  var category = params.get('category') || '';

  var FACETS = [
    { key: 'collection', title: 'Коллекция', type: 'collection' },
    { key: 'surface', title: 'Поверхность', type: 'plain' },
    { key: 'emboss', title: 'Тиснение', type: 'plain' },
    { key: 'color', title: 'Цветовая группа', type: 'color' },
    { key: 'thickness', title: 'Толщина', type: 'unit' },
    { key: 'size', title: 'Формат листа', type: 'plain' },
    { key: 'sides', title: 'Сторонность', type: 'plain' },
    { key: 'features', title: 'Преимущества', type: 'plain' }
  ];

  function unique(key) {
    var out = [];
    DECORS.forEach(function (d) {
      var v = String(d[key]);
      if (out.indexOf(v) === -1) out.push(v);
    });
    return out;
  }

  function facetValues(facet) {
    if (facet.key !== 'features') return unique(facet.key);
    var out = [];
    DECORS.forEach(function (d) {
      (d.features || []).forEach(function (f) { if (out.indexOf(f) === -1) out.push(f); });
    });
    return out;
  }

  function facetCount(facet, value) {
    if (facet.key === 'features') {
      return DECORS.filter(function (d) { return (d.features || []).indexOf(value) !== -1; }).length;
    }
    return countBy(facet.key, value);
  }

  function countBy(key, value) {
    return DECORS.filter(function (d) { return String(d[key]) === String(value); }).length;
  }

  function buildFilters() {
    var html = '';

    html += '<div class="filter-group" style="border-bottom:1px solid var(--line-2)">' +
      '<div style="padding:16px 0 4px">' +
        '<div class="filter-search">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>' +
          '<input type="search" id="filterSearch" placeholder="Код или название декора" value="' + state.q.replace(/"/g, '&quot;') + '" aria-label="Поиск по коду или названию">' +
        '</div>' +
      '</div>' +
    '</div>';

    FACETS.forEach(function (facet) {
      var values = facetValues(facet);
      var open = facet.key === 'collection' || facet.key === 'surface';
      html += '<details class="filter-group"' + (open ? ' open' : '') + '>' +
        '<summary>' + facet.title + '</summary>' +
        '<div class="filter-group__body">';

      values.forEach(function (value) {
        var label = value;
        if (facet.type === 'unit') label = value + ' мм';
        var cls = 'opt' + (facet.type === 'color' ? ' opt--swatch' : '');
        html += '<label class="' + cls + '"' + (facet.type === 'color' ? ' data-color="' + value + '"' : '') + '>' +
          '<input type="checkbox" data-filter="' + facet.key + '" value="' + value + '"' + (state[facet.key].indexOf(value) !== -1 ? ' checked' : '') + '>' +
          '<span class="opt__box"></span>' +
          '<span>' + label + '</span>' +
          '<span class="opt__count">' + facetCount(facet, value) + '</span>' +
        '</label>';
      });

      html += '</div></details>';
    });

    filterGroups.innerHTML = html;
  }

  function buildQuick() {
    var html = '<button class="chip-btn' + (state.collection.length === 0 ? ' is-active' : '') + '" type="button" data-quick-collection="">Все коллекции</button>';
    ['LINE', 'NEO', 'PANEL X', 'PETG', 'ASA'].forEach(function (name) {
      var active = state.collection.length === 1 && state.collection[0] === name;
      html += '<button class="chip-btn' + (active ? ' is-active' : '') + '" type="button" data-quick-collection="' + name + '">' + name + '</button>';
    });
    quick.innerHTML = html;
  }

  function match(d) {
    if (state.q) {
      var hay = (d.name + ' ' + d.code + ' ' + d.collection + ' ' + d.surface + ' ' + d.emboss + ' ' + d.tone + ' ' + d.color).toLowerCase();
      if (hay.indexOf(state.q.toLowerCase()) === -1) return false;
    }
    var keys = ['collection', 'surface', 'emboss', 'color', 'sides'];
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (state[k].length && state[k].indexOf(String(d[k])) === -1) return false;
    }
    if (state.thickness.length && state.thickness.indexOf(String(d.thickness)) === -1) return false;
    if (state.size.length && state.size.indexOf(String(d.size)) === -1) return false;
    if (state.features.length && !(d.features || []).some(function (f) { return state.features.indexOf(f) !== -1; })) return false;
    return true;
  }

  function sorted(list) {
    var out = list.slice();
    if (state.sort === 'name') out.sort(function (a, b) { return a.name.localeCompare(b.name, 'ru'); });
    else if (state.sort === 'code') out.sort(function (a, b) { return a.code.localeCompare(b.code); });
    else if (state.sort === 'thickness') out.sort(function (a, b) { return a.thickness - b.thickness; });
    return out;
  }

  function card(d) {
    var badge = d.collection === 'ASA'
      ? '<span class="pcard__badge pcard__badge--accent">ASA</span>'
      : (d.meanings === 'new' ? '<span class="pcard__badge">Новинка</span>' : '');
    return '<article class="pcard">' +
      '<div class="pcard__media">' +
        '<a href="product.html?id=' + d.id + '" aria-label="' + d.name + ' — открыть карточку">' +
          '<img src="' + d.img + '" alt="Декор ' + d.code + ' ' + d.name + '" loading="lazy">' +
        '</a>' +
        badge +
        '<div class="pcard__quick">' +
          '<button class="btn btn--light btn--sm" type="button" data-quote-id="' + d.id + '" data-quote-name="' + d.code + ' ' + d.name + '" data-quote-code="' + d.collection + '" data-quote-img="' + d.img + '">Запросить цену</button>' +
        '</div>' +
      '</div>' +
      '<div class="pcard__body">' +
        '<div class="pcard__collection">' + d.collection + '<i></i>' + d.category.replace('Фасадные полотна МДФ', 'МДФ') + '</div>' +
        '<h3 class="pcard__name"><a href="product.html?id=' + d.id + '">' + d.name + '</a><span class="text-muted">' + d.code + '</span></h3>' +
        '<div class="pcard__specs"><span>' + d.surface + '</span><span>' + d.thickness + ' мм</span><span>' + d.size + '</span></div>' +
        '<div class="pcard__price">Цена по запросу</div>' +
      '</div>' +
    '</article>';
  }

  function render() {
    var list = sorted(DECORS.filter(match));
    var slice = list.slice(0, state.visible);

    grid.innerHTML = slice.length
      ? slice.map(card).join('')
      : '<div class="products-empty">' +
          '<strong>Ничего не найдено</strong>' +
          '<p>Снять часть фильтров или запросить подбор декора у менеджера.</p>' +
          '<button class="btn btn--outline" type="button" data-reset-all>Сбросить фильтры</button>' +
        '</div>';

    countEl.innerHTML = 'Найдено <b>' + list.length + '</b> ' + plural(list.length, 'декор', 'декора', 'декоров');

    if (list.length > state.visible) {
      loadMore.hidden = false;
      loadMore.textContent = 'Показать ещё ' + Math.min(12, list.length - state.visible);
    } else {
      loadMore.hidden = true;
    }

    renderChips(list.length);
    syncControls();
  }

  function renderChips(total) {
    var chips = [];
    if (state.q) chips.push(chip('q', state.q, 'Поиск: ' + state.q));
    FACETS.forEach(function (facet) {
      state[facet.key].forEach(function (value) {
        var suffix = facet.type === 'unit' ? ' мм' : '';
        chips.push(chip(facet.key, value, value + suffix));
      });
    });
    if (category && category !== 'fasad') {
      var names = { kromka: 'Кромка ABS', gotovye: 'Готовые фасады', stoleshnicy: 'Столешницы', gsp: 'ГСП', sml: 'СМЛ / HPL', profil: 'Профиль', furnitura: 'Фурнитура' };
      chips.push('<span class="active-chip" style="border-color:var(--accent);color:var(--accent)">Раздел: ' + (names[category] || category) + ' · под заказ</span>');
    }
    if (!chips.length) { activeChips.innerHTML = ''; return; }
    chips.push('<button class="active-chip" type="button" data-reset-all style="border-color:var(--ink)">Сбросить всё</button>');
    activeChips.innerHTML = chips.join('');
  }

  function chip(key, value, label) {
    return '<button class="active-chip" type="button" data-chip-key="' + key + '" data-chip-value="' + value + '">' +
      label +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
    '</button>';
  }

  function plural(n, one, few, many) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
    return many;
  }

  function syncControls() {
    $$('#filterGroups input[type="checkbox"]').forEach(function (input) {
      var key = input.getAttribute('data-filter');
      input.checked = state[key].indexOf(input.value) !== -1;
    });
    $$('[data-quick-collection]').forEach(function (b) {
      var v = b.getAttribute('data-quick-collection');
      b.classList.toggle('is-active', v === '' ? state.collection.length === 0 : (state.collection.length === 1 && state.collection[0] === v));
    });
    if (sortSelect) sortSelect.value = state.sort;
    var resetTop = document.getElementById('resetFiltersTop');
    var has = state.q || FACETS.some(function (f) { return state[f.key].length; });
    if (resetTop) resetTop.classList.toggle('is-active', !!has);
    var apply = $('.filters-apply', sidebar);
    if (apply) apply.textContent = 'Показать декоры';
    updateUrl();
  }

  function updateUrl() {
    var p = new URLSearchParams();
    if (state.q) p.set('q', state.q);
    FACETS.forEach(function (facet) {
      if (!state[facet.key].length) return;
      var v = state[facet.key].join(',');
      if (facet.key === 'collection') v = v.replace(/ /g, '-');
      p.set(facet.key, v);
    });
    if (state.sort !== 'default') p.set('sort', state.sort);
    var url = window.location.pathname + (p.toString() ? '?' + p.toString() : '') + window.location.hash;
    try { window.history.replaceState(null, '', url); } catch (err) {}
  }

  function reset() {
    state.q = '';
    FACETS.forEach(function (f) { state[f.key] = []; });
    state.visible = 12;
    render();
  }

  /* ---------- События ---------- */

  filterGroups.addEventListener('change', function (e) {
    var input = e.target.closest('input[data-filter]');
    if (!input) return;
    var key = input.getAttribute('data-filter');
    var value = input.value;
    var idx = state[key].indexOf(value);
    if (input.checked && idx === -1) state[key].push(value);
    if (!input.checked && idx !== -1) state[key].splice(idx, 1);
    state.visible = 12;
    render();
  });

  filterGroups.addEventListener('input', function (e) {
    if (e.target.id !== 'filterSearch') return;
    state.q = e.target.value.trim();
    state.visible = 12;
    render();
  });

  quick.addEventListener('click', function (e) {
    var b = e.target.closest('[data-quick-collection]');
    if (!b) return;
    var v = b.getAttribute('data-quick-collection');
    state.collection = v ? [v] : [];
    state.visible = 12;
    render();
  });

  activeChips.addEventListener('click', function (e) {
    var resetBtn = e.target.closest('[data-reset-all]');
    if (resetBtn) { reset(); return; }
    var b = e.target.closest('[data-chip-key]');
    if (!b) return;
    var key = b.getAttribute('data-chip-key');
    var value = b.getAttribute('data-chip-value');
    if (key === 'q') state.q = '';
    else state[key] = state[key].filter(function (v) { return v !== value; });
    state.visible = 12;
    render();
  });

  grid.addEventListener('click', function (e) {
    if (e.target.closest('[data-reset-all]')) reset();
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', function () {
      state.sort = sortSelect.value;
      render();
    });
  }

  if (loadMore) {
    loadMore.addEventListener('click', function () {
      state.visible += 12;
      render();
      var cards = $$('.pcard', grid);
      if (cards[state.visible - 12]) cards[state.visible - 12].scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  var resetTop = document.getElementById('resetFiltersTop');
  if (resetTop) resetTop.addEventListener('click', reset);

  /* ---------- Мобильные фильтры ---------- */

  function openFilters() {
    if (!sidebar) return;
    sidebar.classList.add('is-open');
    if (backdrop) backdrop.classList.add('is-open');
    document.body.classList.add('is-locked');
  }
  function closeFilters() {
    if (!sidebar) return;
    sidebar.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.classList.remove('is-locked');
  }
  $$('[data-open-filters]').forEach(function (b) { b.addEventListener('click', openFilters); });
  $$('[data-close-filters]').forEach(function (b) { b.addEventListener('click', closeFilters); });
  if (backdrop) backdrop.addEventListener('click', closeFilters);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('is-open')) closeFilters();
  });

  /* ---------- Старт ---------- */

  buildFilters();
  buildQuick();
  render();
})();
