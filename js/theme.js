/* Theme helpers — يعمل بعد script.js ولا يغيّر أي وظيفة موجودة.
   - ظهور الأقسام تدريجيًا عند التمرير
   - تمييز رابط القائمة الخاص بالقسم الحالي
   - عدّاد أرقام الواجهة
   - فتح صفحة المنتجات على تصنيف محدد (products.html?cat=...)
   - تعبئة العنوان ومواعيد العمل والخريطة من store-config.js */
(function () {
  'use strict';
  var config = window.ESAM_STORE_CONFIG || {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1) Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { revealer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // 2a) Mobile menu (Tailwind header)
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var menu = document.getElementById('mobileMenu');
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    };
    menuBtn.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  // 2b) Electrician directory search
  var dirInput = document.querySelector('[data-directory-search]');
  if (dirInput) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-directory] [data-search]'));
    var countEl = document.querySelector('[data-directory-count]');
    var emptyEl = document.querySelector('[data-directory-empty]');
    dirInput.addEventListener('input', function () {
      var q = dirInput.value.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (c) {
        var hit = c.getAttribute('data-search').toLowerCase().indexOf(q) !== -1;
        c.classList.toggle('d-none', !hit);
        if (hit) shown++;
      });
      if (countEl) countEl.textContent = shown;
      if (emptyEl) emptyEl.classList.toggle('d-none', shown > 0);
    });
  }

  // 2c) Hero search → products.html?q=...
  var q = new URLSearchParams(location.search).get('q');
  var catalogSearch = document.querySelector('.ee-search');
  if (q && catalogSearch) {
    catalogSearch.value = q;
    catalogSearch.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // 2) Close the mobile menu after choosing a link
  document.querySelectorAll('.navbar-collapse .nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      var menu = document.querySelector('.navbar-collapse.show');
      if (menu && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
    });
  });

  // 3) Highlight the menu link of the section in view
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.navbar .nav-link[href^="#"]'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (sec) { spy.observe(sec); });
  }

  // 4) Navbar becomes more compact after scrolling
  var nav = document.querySelector('.navbar');
  var onScroll = function () { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 30); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // 5) Count-up numbers in the hero
  document.querySelectorAll('.hero-stats strong').forEach(function (el) {
    var m = el.textContent.match(/^(\D*)(\d+)(\D*)$/);
    if (!m || reduceMotion) return;
    var target = parseInt(m[2], 10), start = null;
    var step = function (t) {
      if (!start) start = t;
      var p = Math.min((t - start) / 1200, 1);
      el.textContent = m[1] + Math.round(target * (1 - Math.pow(1 - p, 3))) + m[3];
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  // 6) products.html?cat=<category> opens that category
  var cat = new URLSearchParams(location.search).get('cat');
  if (cat) {
    var chip = Array.prototype.find.call(document.querySelectorAll('.ee-chip'), function (c) { return c.textContent.trim() === cat; });
    if (chip) chip.click();
  }

  // 7) Store details from store-config.js (hidden when empty)
  document.querySelectorAll('[data-store-link]').forEach(function (a) {
    var url = config[a.dataset.storeLink];
    if (url) a.href = url; else a.closest('[class*="col-"]')?.classList.add('d-none');
  });
  document.querySelectorAll('[data-store-text]').forEach(function (el) {
    el.textContent = config[el.dataset.storeText] || '';
  });
  document.querySelectorAll('[data-store-show]').forEach(function (el) {
    if (config[el.dataset.storeShow]) el.classList.remove('d-none');
  });
  // Phone links built from the team WhatsApp numbers (20XXXXXXXXXX -> 0XXXXXXXXXX)
  document.querySelectorAll('[data-team-tel]').forEach(function (a) {
    var digits = String(config[a.dataset.teamTel] || '').replace(/\D/g, '');
    if (!digits) { (a.closest('li') || a).remove(); return; }
    a.href = 'tel:+' + digits;
    if (a.hasAttribute('data-tel-text')) {
      var local = digits.indexOf('20') === 0 ? '0' + digits.slice(2) : digits;
      a.textContent = local;
      a.dir = 'ltr';
    }
  });

  // 8) Customer reviews from store-config.js
  var reviews = Array.isArray(config.reviews) ? config.reviews.filter(function (r) { return r && r.text; }) : [];
  var reviewsBox = document.querySelector('[data-reviews]');
  if (reviewsBox && reviews.length) {
    reviews.forEach(function (r) {
      var col = document.createElement('div'); col.className = 'col-md-6 col-lg-4';
      var card = document.createElement('figure'); card.className = 'review-card';
      var stars = document.createElement('div'); stars.className = 'review-stars';
      var rating = Math.max(0, Math.min(5, parseInt(r.rating, 10) || 5));
      stars.setAttribute('aria-label', rating + ' من 5');
      for (var i = 0; i < 5; i++) { var st = document.createElement('i'); st.className = (i < rating ? 'fa-solid' : 'fa-regular') + ' fa-star'; stars.appendChild(st); }
      var quote = document.createElement('blockquote'); quote.textContent = r.text;
      var who = document.createElement('figcaption');
      var av = document.createElement('span'); av.className = 'review-avatar'; av.textContent = String(r.name || '؟').trim().charAt(0);
      var nm = document.createElement('strong'); nm.textContent = r.name || 'عميل';
      who.append(av, nm);
      card.append(stars, quote, who); col.appendChild(card); reviewsBox.appendChild(col);
    });
    reviewsBox.closest('section').classList.remove('d-none');
  }

  // 9) Mobile bottom bar: home · products · cart · WhatsApp · call (icons only)
  var waNum = String(config.whatsappNumber || '').replace(/\D/g, '');
  var bar = document.createElement('nav');
  bar.className = 'mobile-bar';
  bar.setAttribute('aria-label', 'اختصارات سريعة');
  var here = location.pathname.split('/').pop() || 'index.html';
  var item = function (href, icon, label, extra) {
    var active = href === here ? ' is-active' : '';
    return '<a href="' + href + '" class="mobile-bar-item' + active + '" aria-label="' + label + '" title="' + label + '"' + (extra || '') + '><i class="' + icon + '"></i></a>';
  };
  bar.innerHTML =
    item('index.html', 'fa-solid fa-house', 'الرئيسية') +
    item('products.html', 'fa-solid fa-store', 'المنتجات') +
    (document.querySelector('.ee-cart-open')
      ? '<button type="button" class="mobile-bar-item mobile-bar-cart" aria-label="سلة التسوق" title="سلة التسوق"><i class="fa-solid fa-bag-shopping"></i><span class="ee-cart-count">' + (document.querySelector('.ee-cart-count') || {}).textContent + '</span></button>'
      : '') +
    (waNum ? item('https://wa.me/' + waNum, 'fa-brands fa-whatsapp', 'واتساب', ' target="_blank" rel="noopener noreferrer"').replace('mobile-bar-item', 'mobile-bar-item is-wa') : '') +
    (waNum ? item('tel:+' + waNum, 'fa-solid fa-phone', 'اتصال') : '');
  document.body.appendChild(bar);
  document.body.classList.add('has-mobile-bar');
  var barCart = bar.querySelector('.mobile-bar-cart');
  if (barCart) barCart.addEventListener('click', function () { document.querySelector('.ee-cart-open').click(); });

  // 10) Optional analytics (only when IDs are set in store-config.js)
  if (config.gaMeasurementId) {
    var gs = document.createElement('script'); gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(config.gaMeasurementId);
    document.head.appendChild(gs);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date()); window.gtag('config', config.gaMeasurementId);
  }
  if (config.metaPixelId) {
    /* Meta Pixel base code */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', config.metaPixelId); window.fbq('track', 'PageView');
  }

  var map = document.querySelector('.map-wrap');
  if (map && config.mapQuery) {
    var frame = document.createElement('iframe');
    frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(config.mapQuery) + '&output=embed';
    frame.title = 'موقع المتجر على الخريطة';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    map.appendChild(frame);
  }
})();
