/* ==========================================================================
   MATERIA — конструктор готовых фасадов
   ========================================================================== */

(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };

  var collectionSel = $('#cCollection');
  var decorSel = $('#cDecor');
  var widthInp = $('#cWidth');
  var heightInp = $('#cHeight');
  var qtyInp = $('#cQty');
  var edgeSel = $('#cEdge');
  var quoteBtn = $('#cQuote');

  if (!collectionSel || typeof DECORS === 'undefined') return;

  var collections = [];
  DECORS.forEach(function (d) {
    if (collections.indexOf(d.collection) === -1) collections.push(d.collection);
  });

  collectionSel.innerHTML = collections.map(function (c) {
    return '<option value="' + c + '">' + c + '</option>';
  }).join('');

  function decorsOf(collection) {
    return DECORS.filter(function (d) { return d.collection === collection; });
  }

  function fillDecors() {
    decorSel.innerHTML = decorsOf(collectionSel.value).map(function (d) {
      return '<option value="' + d.id + '">' + d.code + ' · ' + d.name + '</option>';
    }).join('');
    update();
  }

  function current() {
    return DECORS.filter(function (d) { return d.id === decorSel.value; })[0] || decorsOf(collectionSel.value)[0];
  }

  function update() {
    var d = current();
    if (!d) return;

    var w = Math.max(0, Number(widthInp.value) || 0);
    var h = Math.max(0, Number(heightInp.value) || 0);
    var qty = Math.max(1, Number(qtyInp.value) || 1);
    var area = (w * h * qty) / 1000000;

    var swatch = $('#cSwatch');
    if (swatch) { swatch.src = d.img; swatch.alt = 'Декор ' + d.code + ' ' + d.name; }
    $('#cName').textContent = d.name;
    $('#cCollectionOut').textContent = d.collection;
    $('#cThicknessOut').textContent = d.thickness + ' мм';
    $('#cSizeOut').textContent = w + ' × ' + h + ' мм · ' + qty + ' шт';
    $('#cAreaOut').textContent = area.toFixed(2) + ' м²';
    $('#cEdgeOut').textContent = edgeSel.value;

    if (quoteBtn) {
      quoteBtn.setAttribute('data-name', d.code + ' ' + d.name + ' · ' + w + '×' + h + ' мм, ' + qty + ' шт');
      quoteBtn.setAttribute('data-code', d.collection + ' · ' + d.thickness + ' мм · ' + edgeSel.value);
      quoteBtn.setAttribute('data-img', d.img);
    }
  }

  collectionSel.addEventListener('change', fillDecors);
  [decorSel, widthInp, heightInp, qtyInp, edgeSel].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });

  fillDecors();
})();
