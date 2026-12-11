/* CATALOG RENDERER — يبني كروت المنتجات من js/products-data.js
   يجب تحميله قبل script.js لأن script.js يضيف السلة والمفضلة على الكروت الموجودة.
   الحاويات المدعومة:
     data-catalog="featured"  → منتجات الصفحة الرئيسية (featured أو أول 8)
     data-catalog="all"       → كل المنتجات
     data-catalog="product"   → صفحة منتج واحد (product.html?id=EE-01)
     data-catalog="related"   → منتجات مشابهة في صفحة المنتج */
(function () {
  'use strict';
  var data = window.ESAM_PRODUCTS || [];
  var config = window.ESAM_STORE_CONFIG || {};
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var productUrl = function (p) { return 'product.html?id=' + encodeURIComponent(p.code); };
  var COL = 'col-sm-6 col-lg-4 col-xl-3';

  function cardHtml(p, extraClass) {
    return '<div class="' + COL + '">' +
      '<article class="product-card h-100' + (extraClass || '') + '" data-category="' + esc(p.category) + '" data-code="' + esc(p.code) + '">' +
        '<div class="product-image-wrap">' +
          (p.badge ? '<span class="product-badge">' + esc(p.badge) + '</span>' : '') +
          '<img alt="' + esc(p.name) + '" class="product-image" loading="lazy" src="' + esc(p.image) + '" data-fallback="' + esc(p.imageFallback || '') + '" />' +
          '<span class="product-code">' + esc(p.code) + '</span>' +
        '</div>' +
        '<div class="product-info">' +
          '<h2 class="product-name mb-0"><a href="' + productUrl(p) + '">' + esc(p.name) + '</a></h2>' +
          '<p class="product-price"><span>السعر:</span> <strong>' + esc(p.price) + '</strong></p>' +
          '<div class="product-notes"><h3>المواصفات</h3><p>' + esc(p.description) + '</p></div>' +
        '</div>' +
      '</article>' +
    '</div>';
  }

  // Fall back to the original JPEG if a WebP image cannot be shown.
  function attachFallbacks(root) {
    root.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        var fb = img.getAttribute('data-fallback');
        if (fb && img.getAttribute('src') !== fb) img.setAttribute('src', fb);
      }, { once: true });
    });
  }

  function render(el, list, extraClass) {
    el.innerHTML = list.map(function (p) { return cardHtml(p, extraClass); }).join('');
    attachFallbacks(el);
  }

  document.querySelectorAll('[data-catalog="featured"]').forEach(function (el) {
    var featured = data.filter(function (p) { return p.featured; });
    render(el, (featured.length ? featured : data).slice(0, 8));
  });
  document.querySelectorAll('[data-catalog="all"]').forEach(function (el) { render(el, data); });

  // ---------- Single product page ----------
  var detail = document.querySelector('[data-catalog="product"]');
  if (!detail) return;
  var id = (new URLSearchParams(location.search).get('id') || '').toUpperCase();
  var p = data.filter(function (x) { return x.code === id; })[0];
  if (!p) {
    detail.innerHTML = '<div class="product-missing text-center py-5"><i class="fa-solid fa-box-open"></i><h1>المنتج غير موجود</h1>' +
      '<p>ربما تم حذف المنتج أو أن الرابط غير صحيح.</p><a class="btn main-btn rounded-pill" href="products.html">تصفح كل المنتجات</a></div>';
    return;
  }

  document.title = p.name + ' (' + p.code + ') | Esam Electric';
  var meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', p.name + ' — ' + p.description);
  document.querySelectorAll('[data-crumb-category]').forEach(function (a) {
    a.textContent = p.category; a.href = 'products.html?cat=' + encodeURIComponent(p.category);
  });
  document.querySelectorAll('[data-crumb-name]').forEach(function (s) { s.textContent = p.name; });

  var wa = String(config.whatsappNumber || '').replace(/\D/g, '');
  var waText = 'مرحبًا، أريد طلب: ' + p.name + ' (' + p.code + ')\n' + location.href;
  detail.innerHTML =
    '<article class="product-card product-detail" data-category="' + esc(p.category) + '" data-code="' + esc(p.code) + '">' +
      '<div class="product-image-wrap">' +
        (p.badge ? '<span class="product-badge">' + esc(p.badge) + '</span>' : '') +
        '<img alt="' + esc(p.name) + '" class="product-image" src="' + esc(p.image) + '" data-fallback="' + esc(p.imageFallback || '') + '" />' +
        '<span class="product-code">' + esc(p.code) + '</span>' +
        '<span class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i></span>' +
      '</div>' +
      '<div class="product-info">' +
        '<a class="detail-category" href="products.html?cat=' + encodeURIComponent(p.category) + '"><i class="fa-solid fa-tag"></i> ' + esc(p.category) + '</a>' +
        '<h1 class="product-name">' + esc(p.name) + '</h1>' +
        '<p class="product-price"><span>السعر:</span> <strong>' + esc(p.price) + '</strong></p>' +
        '<div class="product-notes"><h3>المواصفات</h3><p>' + esc(p.description) + '</p></div>' +
        '<ul class="detail-perks">' +
          '<li><i class="fa-solid fa-sliders"></i> 3 درجات إضاءة</li>' +
          '<li><i class="fa-solid fa-headset"></i> استشارة مجانية قبل الشراء</li>' +
          '<li><i class="fa-solid fa-screwdriver-wrench"></i> <a href="electricians.html">كهربائيون للتركيب</a></li>' +
        '</ul>' +
        '<div class="detail-cta">' +
          (wa ? '<a class="btn detail-order" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + wa + '?text=' + encodeURIComponent(waText) + '"><i class="fa-brands fa-whatsapp"></i> اطلب الآن عبر واتساب</a>' : '') +
          '<button type="button" class="icon-btn detail-share" aria-label="مشاركة المنتج" title="مشاركة"><i class="fa-solid fa-share-nodes"></i></button>' +
        '</div>' +
      '</div>' +
    '</article>';
  attachFallbacks(detail);
  // Only show "3 lighting levels" when the product description mentions it.
  if (!/3\s*إضاءات/.test(p.description)) {
    var perk = detail.querySelector('.detail-perks li');
    if (perk) perk.remove();
  }

  detail.querySelector('.detail-share').addEventListener('click', function () {
    var shareData = { title: p.name, text: p.name + ' — Esam Electric', url: location.href };
    if (navigator.share) { navigator.share(shareData).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(location.href);
    var btn = this; btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    setTimeout(function () { btn.innerHTML = '<i class="fa-solid fa-share-nodes"></i>'; }, 1600);
  });

  // Structured data for this product
  var ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.code,
    description: p.description, category: p.category,
    image: new URL(p.imageFallback || p.image, location.href).href,
    brand: { '@type': 'Brand', name: 'Esam Electric' }
  });
  document.head.appendChild(ld);

  var related = document.querySelector('[data-catalog="related"]');
  if (related) {
    var same = data.filter(function (x) { return x.code !== p.code && x.category === p.category; });
    var others = data.filter(function (x) { return x.code !== p.code && x.category !== p.category; });
    render(related, same.concat(others).slice(0, 4));
  }
})();
