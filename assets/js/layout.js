/* ==========================================================================
   MATERIA BY LEMARK — общие блоки интерфейса
   Шапка, мега-меню, мобильное меню, поиск, подборка, модальное окно, подвал.
   Вставляются в #siteHeader / #siteFooter до запуска main.js.
   ========================================================================== */

(function () {
  'use strict';

  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.4-3.5 4.2-5.2 7.5-5.2s6.1 1.7 7.5 5.2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7.5-4.7-7.5-9.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7.5 3.4C19.5 15.3 12 20 12 20z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    chevron: '<svg class="nav__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 19L19 5M9 5h10v10"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4L17 7M7 17l-1.6 1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.2 8.2 0 1 0 20 14.5z"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 3h3l2 5-2.2 1.5a12 12 0 0 0 4.7 4.7L16 12l5 2v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5 5.2 2 2 0 0 1 7 3z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>'
  };

  var phone = '+7 (495) 646-13-04';
  var phoneHref = '+74956461304';
  var email = 'info@materiabylemark.ru';

  var header = '' +
    '<div class="topbar">' +
      '<div class="container topbar__inner">' +
        '<div class="topbar__group topbar__group--left">' +
          '<span class="topbar__accent"><i class="topbar__dot"></i>Производство полного цикла</span>' +
          '<span class="topbar__hide">Исса · Псковская область</span>' +
        '</div>' +
        '<div class="topbar__group topbar__group--right">' +
          '<a href="tel:' + phoneHref + '">' + phone + '</a>' +
          '<a class="topbar__hide" href="mailto:' + email + '">' + email + '</a>' +
          '<a href="contacts.html">9 филиалов</a>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="header-bar">' +
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand__name">MATERIA</span>' +
          '<span class="brand__sub">BY LEMARK</span>' +
        '</a>' +
        '<nav class="nav" aria-label="Основная навигация">' +
          '<div class="nav__item nav__item--has-mega">' +
            '<button class="nav__link" type="button" aria-expanded="false">Каталог' + ICON.chevron + '</button>' +
            '<div class="mega">' +
              '<div class="mega__col">' +
                '<div class="mega__col-title">Для мебели</div>' +
                '<div class="mega__list">' +
                  '<a href="catalog.html?category=fasad">Фасадные полотна МДФ <small>150+</small></a>' +
                  '<a href="catalog.html?collection=LINE">LINE · супермат</a>' +
                  '<a href="catalog.html?collection=NEO">NEO · дерево</a>' +
                  '<a href="catalog.html?collection=PANEL-X">PANEL X · камень</a>' +
                  '<a href="catalog.html?collection=PETG">PETG · глянец</a>' +
                  '<a href="catalog.html?collection=ASA">ASA · кашемир</a>' +
                  '<a href="facades.html">Готовые фасады <small>24</small></a>' +
                  '<a href="catalog.html?category=stoleshnicy">Столешницы из ДСП</a>' +
                  '<a href="catalog.html?category=kromka">Кромка ABS <small>180</small></a>' +
                '</div>' +
              '</div>' +
              '<div class="mega__col">' +
                '<div class="mega__col-title">Для строительства</div>' +
                '<div class="mega__list">' +
                  '<a href="catalog.html?category=gsp">ГСП <small>12</small></a>' +
                  '<a href="catalog.html?category=sml">СМЛ / HPL</a>' +
                  '<a href="catalog.html?category=profil">Профиль</a>' +
                  '<a href="catalog.html?category=furnitura">Фурнитура</a>' +
                '</div>' +
                '<div class="mega__col-title" style="margin-top:28px">Подбор</div>' +
                '<div class="mega__list">' +
                  '<a href="catalog.html?surface=%D0%A1%D1%83%D0%BF%D0%B5%D1%80%D0%BC%D0%B0%D1%82">Суперматовые</a>' +
                  '<a href="catalog.html?emboss=%D0%94%D0%B5%D1%80%D0%B5%D0%B2%D0%BE">Под дерево</a>' +
                  '<a href="catalog.html?color=%D0%A1%D0%B2%D0%B5%D1%82%D0%BB%D1%8B%D0%B5">Светлые тона</a>' +
                '</div>' +
              '</div>' +
              '<div class="mega__col">' +
                '<div class="mega__col-title">Коллекции</div>' +
                '<div class="mega__list">' +
                  '<a href="index.html#collections">LINE <small>42 декора</small></a>' +
                  '<a href="index.html#collections">NEO <small>36 декоров</small></a>' +
                  '<a href="index.html#collections">PANEL X <small>28 декоров</small></a>' +
                  '<a href="index.html#collections">PETG <small>24 декора</small></a>' +
                  '<a href="index.html#collections">ASA <small>20 декоров</small></a>' +
                '</div>' +
                '<div class="mega__col-title" style="margin-top:28px">Услуги</div>' +
                '<div class="mega__list">' +
                  '<a href="services.html">Распил и присадка</a>' +
                  '<a href="services.html#drawing">Обработка по чертежу</a>' +
                '</div>' +
              '</div>' +
              '<a class="mega__promo" href="services.html#drawing">' +
                '<img src="assets/img/film/film-01.jpg" alt="Производственная линия MATERIA" loading="lazy">' +
                '<span class="mega__promo-body">' +
                  '<span>Услуга</span>' +
                  '<strong>Обработка по вашему чертежу</strong>' +
                '</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
          '<div class="nav__item nav__item--has-drop">' +
            '<button class="nav__link" type="button" aria-expanded="false">Услуги' + ICON.chevron + '</button>' +
            '<div class="nav-drop">' +
              '<a href="services.html">Распил</a>' +
              '<a href="services.html">Присадка</a>' +
              '<a href="services.html">Нанесение защитной плёнки</a>' +
              '<a href="services.html">Кромление</a>' +
              '<a href="services.html">Ламинирование</a>' +
              '<a href="services.html">Покраска ГСП и СМЛ</a>' +
            '</div>' +
          '</div>' +
          '<div class="nav__item nav__item--has-drop">' +
            '<button class="nav__link" type="button" aria-expanded="false">О компании' + ICON.chevron + '</button>' +
            '<div class="nav-drop">' +
              '<a href="about.html">О нас</a>' +
              '<a href="about.html#team">Наша команда</a>' +
              '<a href="about.html#certificates">Сертификаты</a>' +
              '<a href="delivery.html">Доставка и оплата</a>' +
              '<a href="about.html#portfolio">Портфолио</a>' +
              '<a href="about.html#vacancies">Вакансии</a>' +
            '</div>' +
          '</div>' +
          '<div class="nav__item"><a class="nav__link" href="blog.html">Блог</a></div>' +
          '<div class="nav__item"><a class="nav__link" href="contacts.html">Контакты</a></div>' +
        '</nav>' +
        '<div class="header-actions">' +
          '<button class="icon-btn" type="button" data-open-search aria-label="Поиск по каталогу">' + ICON.search + '<span class="icon-btn__label">Поиск</span></button>' +
          '<button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Включить тёмную тему" aria-pressed="false" title="Тёмная тема">' +
            '<span class="theme-toggle__icon theme-toggle__icon--moon">' + ICON.moon + '</span>' +
            '<span class="theme-toggle__icon theme-toggle__icon--sun">' + ICON.sun + '</span>' +
          '</button>' +
          '<a class="icon-btn" href="cabinet.html" aria-label="Кабинет клиента">' + ICON.user + '<span class="icon-btn__label">Кабинет</span></a>' +
          '<button class="burger" type="button" data-open-mobile aria-label="Открыть меню"><span></span><span></span><span></span></button>' +
        '</div>' +
      '</div>' +
    '</div>';

  var mobile = '' +
    '<div class="mobile-nav" id="mobileNav" aria-hidden="true">' +
      '<div class="mobile-nav__head">' +
        '<a class="brand" href="index.html"><span class="brand__name">MATERIA</span><span class="brand__sub">BY LEMARK</span></a>' +
        '<button class="mobile-nav__close" type="button" data-close-mobile aria-label="Закрыть меню">' + ICON.close + '</button>' +
      '</div>' +
      '<div class="mobile-nav__body">' +
        '<a class="mobile-nav__link" href="catalog.html">Каталог' + ICON.arrow + '</a>' +
        '<div class="mobile-nav__sub">' +
          '<a href="catalog.html?collection=LINE">LINE</a>' +
          '<a href="catalog.html?collection=NEO">NEO</a>' +
          '<a href="catalog.html?collection=PANEL-X">PANEL X</a>' +
          '<a href="catalog.html?collection=PETG">PETG</a>' +
          '<a href="catalog.html?collection=ASA">ASA</a>' +
          '<a href="catalog.html?category=kromka">Кромка ABS</a>' +
        '</div>' +
        '<a class="mobile-nav__link" href="services.html">Услуги' + ICON.arrow + '</a>' +
        '<a class="mobile-nav__link" href="about.html">О компании' + ICON.arrow + '</a>' +
        '<a class="mobile-nav__link" href="blog.html">Блог' + ICON.arrow + '</a>' +
        '<a class="mobile-nav__link" href="contacts.html">Контакты' + ICON.arrow + '</a>' +
        '<div class="mobile-nav__foot">' +
          '<a href="tel:' + phoneHref + '">' + phone + '</a>' +
          '<a href="mailto:' + email + '">' + email + '</a>' +
          '<a class="mono" href="cabinet.html">Кабинет клиента</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  var overlays = '' +
    '<div class="search-overlay" id="searchOverlay" role="dialog" aria-modal="true" aria-label="Поиск по сайту">' +
      '<div class="search-panel">' +
        '<div class="search-panel__head">' +
          '<span class="search-panel__label">Поиск по каталогу и сайту</span>' +
          '<button class="search-close" type="button" data-close-search aria-label="Закрыть поиск">' + ICON.close + '</button>' +
        '</div>' +
        '<form class="search-form" role="search" onsubmit="return false">' +
          ICON.search +
          '<input type="search" id="searchInput" placeholder="Код декора, коллекция или название" autocomplete="off" aria-label="Поисковый запрос">' +
        '</form>' +
        '<div class="search-hint">Например: ASA 4116, дуб, PANEL X, супермат</div>' +
        '<div class="search-quick">' +
          '<a href="catalog.html?collection=LINE">LINE</a>' +
          '<a href="catalog.html?collection=NEO">NEO</a>' +
          '<a href="catalog.html?collection=PANEL-X">PANEL X</a>' +
          '<a href="catalog.html?collection=PETG">PETG</a>' +
          '<a href="catalog.html?collection=ASA">ASA</a>' +
        '</div>' +
        '<div class="search-results" id="searchResults"></div>' +
      '</div>' +
    '</div>' +

    '<div class="modal" id="quoteModal" role="dialog" aria-modal="true" aria-labelledby="quoteTitle">' +
      '<button class="modal__backdrop" type="button" data-close-quote aria-label="Закрыть"></button>' +
      '<div class="modal__dialog">' +
        '<button class="modal__close" type="button" data-close-quote aria-label="Закрыть">' + ICON.close + '</button>' +
        '<div class="eyebrow modal__eyebrow">Запрос цены</div>' +
        '<h2 class="h3 modal__title" id="quoteTitle">Рассчитаем стоимость</h2>' +
        '<p class="modal__text">Оставьте контакты — менеджер пришлёт актуальную цену, наличие и сроки поставки.</p>' +
        '<div class="modal__product" id="quoteProduct" hidden></div>' +
        '<form class="modal__form" id="quoteForm" novalidate>' +
          '<div class="modal__form-row">' +
            '<div class="field"><label for="qName">Имя</label><input id="qName" name="name" type="text" placeholder="Как к вам обращаться" required></div>' +
            '<div class="field"><label for="qPhone">Телефон</label><input id="qPhone" name="phone" type="tel" placeholder="+7 (___) ___-__-__" required></div>' +
          '</div>' +
          '<div class="field"><label for="qEmail">E-mail</label><input id="qEmail" name="email" type="email" placeholder="для расчёта и спецификации" required></div>' +
          '<div class="field"><label for="qComment">Комментарий</label><textarea id="qComment" name="comment" placeholder="Объём, формат, кромка, город доставки"></textarea></div>' +
          '<label class="check"><input type="checkbox" required><span class="check__box"></span><span>Согласен с <a href="privacy.html">политикой обработки данных</a></span></label>' +
          '<button class="btn btn--accent btn--block" type="submit">Отправить запрос ' + ICON.arrow + '</button>' +
        '</form>' +
        '<div class="modal__success">' +
          '<div class="modal__success-mark">' + ICON.arrow + '</div>' +
          '<h3 class="h3">Запрос отправлен</h3>' +
          '<p class="modal__text"><span id="quoteSuccessName">Спасибо,</span> менеджер свяжется с вами в течение рабочего дня.</p>' +
        '</div>' +
      '</div>' +
    '</div>' +

    '<div class="toast" id="toast" role="status" aria-live="polite"></div>';

  var footer = '' +
    '<div class="container">' +
      '<div class="footer__grid">' +
        '<div class="footer__brand">' +
          '<a class="brand" href="index.html"><span class="brand__name">MATERIA</span><span class="brand__sub">BY LEMARK</span></a>' +
          '<p>Материалы для мебели и строительства: фасадные полотна, столешницы, HPL, кромка ABS и решения для строительных проектов.</p>' +
          '<a class="footer__phone" href="tel:' + phoneHref + '">' + phone + '</a>' +
          '<a class="footer__mail" href="mailto:' + email + '">' + email + '</a>' +
          '<div class="footer__social">' +
            '<a href="#" data-soon aria-label="ВКонтакте">ВК</a>' +
            '<a href="#" data-soon aria-label="Telegram">Telegram</a>' +
            '<a href="#" data-soon aria-label="WhatsApp">WhatsApp</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<p class="footer__title">Каталог</p>' +
          '<div class="footer__links">' +
            '<a href="catalog.html?category=fasad">Фасадные полотна МДФ</a>' +
            '<a href="catalog.html?category=stoleshnicy">Столешницы из ДСП</a>' +
            '<a href="catalog.html">HPL</a>' +
            '<a href="catalog.html?category=kromka">Кромка ABS</a>' +
            '<a href="catalog.html">ГСП</a>' +
            '<a href="catalog.html">Профиль</a>' +
            '<a href="catalog.html">Фурнитура</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<p class="footer__title">Услуги</p>' +
          '<div class="footer__links">' +
            '<a href="services.html#drawing">Обработка по чертежу</a>' +
            '<a href="services.html">Распил</a>' +
            '<a href="services.html">Кромление</a>' +
            '<a href="services.html">Присадка</a>' +
            '<a href="services.html">Покраска ГСП и СМЛ</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<p class="footer__title">Компания</p>' +
          '<div class="footer__links">' +
            '<a href="about.html">О компании</a>' +
            '<a href="about.html#certificates">Сертификаты</a>' +
            '<a href="blog.html">Блог</a>' +
            '<a href="contacts.html">Контакты</a>' +
            '<a href="about.html#vacancies">Вакансии</a>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<p class="footer__title">Клиентам</p>' +
          '<div class="footer__links">' +
            '<a href="cabinet.html">Кабинет клиента</a>' +
            '<a href="contacts.html">Филиалы</a>' +
            '<a href="delivery.html">Доставка и оплата</a>' +
            '<a href="contacts.html">Обратная связь</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="footer__bottom">' +
        '<span>© <span data-year>2026</span> MATERIA BY LEMARK. ООО «ЛЕМ-СТИЛЬ»</span>' +
        '<div class="footer__legal">' +
          '<a href="contacts.html">Реквизиты</a>' +
          '<a href="privacy.html">Политика обработки персональных данных</a>' +
          '<a href="privacy.html">Пользовательское соглашение</a>' +
        '</div>' +
      '</div>' +
    '</div>';

  function mount(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  mount('siteHeader', header);
  mount('mobileNavMount', mobile);
  mount('overlayMount', overlays);
  mount('siteFooter', footer);

  /* Переключение светлой и тёмной темы */
  (function () {
    var root = document.documentElement;
    var btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;

    function isDark() { return root.getAttribute('data-theme') === 'dark'; }

    function sync() {
      var dark = isDark();
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      btn.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
      btn.setAttribute('title', dark ? 'Светлая тема' : 'Тёмная тема');
    }

    btn.addEventListener('click', function () {
      var next = !isDark();
      if (next) root.setAttribute('data-theme', 'dark');
      else root.removeAttribute('data-theme');
      try { localStorage.setItem('materia_theme', next ? 'dark' : 'light'); } catch (err) {}
      sync();
    });

    sync();
  })();
})();
