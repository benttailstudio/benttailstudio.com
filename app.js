/* Bent Tail — storefront catalog engine (Phase 1: Etsy-linked, no checkout)
 * All product data lives in products.json. Pages render from it.
 * UPDATE etsyShopUrl + each product.etsyUrl in products.json once the
 * Etsy shop and listings are created (Phase 1 task 3).
 */
(function () {
  'use strict';

  var _products = [];
  var _meta = {};

  function fmt(n) {
    return '$' + Number(n).toFixed(2);
  }

  // Neutral on-brand placeholder mark. Swap for real product photography
  // (assets/products/*.jpg) before launch — no placeholder imagery ships live.
  function placeholderSVG() {
    return '<svg viewBox="0 0 200 200" width="56%" role="img" aria-label="Product photo placeholder">' +
      '<rect x="44" y="56" width="112" height="92" rx="12" fill="#D8DEE9"/>' +
      '<path d="M72 124 L100 86 L128 124" fill="none" stroke="#5E81AC" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="100" cy="76" r="8" fill="#88C0D0"/>' +
      '</svg>';
  }

  function badgeHTML(badge) {
    if (!badge) return '';
    var cls = (badge.toLowerCase() === 'sale') ? 'bt-badge--sale' : 'bt-badge--new';
    return '<span class="bt-badge ' + cls + '">' + badge + '</span>';
  }

  function cardHTML(p) {
    return '' +
      '<div class="bt-card bt-product-card" data-cat="' + p.category + '">' +
        '<a class="bt-product-media" href="' + p.slug + '.html" aria-label="' + p.name + '">' +
          '<div class="bt-image-slot"><span class="bt-slot-caption">Photo coming soon</span>' + placeholderSVG() + '</div>' +
        '</a>' +
        '<div class="bt-product-body">' +
          badgeHTML(p.badge) +
          '<a class="bt-product-name" href="' + p.slug + '.html"><h3>' + p.name + '</h3></a>' +
          '<span class="mono bt-product-price">' + fmt(p.price) + '</span>' +
          '<a class="bt-btn bt-btn--primary bt-product-cta" href="' + p.etsyUrl + '" target="_blank" rel="noopener">Buy on Etsy</a>' +
        '</div>' +
      '</div>';
  }

  function renderGrid(el) {
    if (!el) return;
    el.innerHTML = _products.map(cardHTML).join('');
  }

  function initCategoryTabs(tabsEl, gridEl) {
    if (!tabsEl || !gridEl) return;
    tabsEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.bt-tab');
      if (!btn) return;
      tabsEl.querySelectorAll('.bt-tab').forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      var cat = btn.dataset.cat;
      gridEl.querySelectorAll('.bt-product-card').forEach(function (card) {
        var match = (cat === 'All' || card.dataset.cat === cat);
        card.style.display = match ? '' : 'none';
      });
    });
  }

  function renderRelated(el, currentSlug) {
    if (!el) return;
    var others = _products.filter(function (p) { return p.slug !== currentSlug; }).slice(0, 3);
    el.innerHTML = others.map(function (p) {
      return '<a class="bt-related-card" href="' + p.slug + '.html">' +
        '<div class="bt-related-thumb">' + placeholderSVG() + '</div>' +
        '<div><div class="bt-related-name">' + p.name + '</div>' +
        '<div class="mono bt-related-price">' + fmt(p.price) + '</div></div>' +
        '</a>';
    }).join('');
  }

  function renderDetail(root, slug) {
    var p = _products.filter(function (x) { return x.slug === slug; })[0];
    if (!p) { root.innerHTML = '<p class="muted">Product not found.</p>'; return; }
    root.innerHTML = '' +
      '<section class="bt-pdp">' +
        '<div class="bt-pdp-media">' +
          '<div class="bt-image-slot bt-pdp-slot"><span class="bt-slot-caption">Photo coming soon</span>' + placeholderSVG() + '</div>' +
        '</div>' +
        '<div class="bt-pdp-info">' +
          badgeHTML(p.badge) +
          '<h1 class="bt-pdp-title">' + p.name + '</h1>' +
          '<div class="mono bt-pdp-price">' + fmt(p.price) + '</div>' +
          '<p class="bt-pdp-desc">' + p.description + '</p>' +
          '<div class="bt-pdp-btns">' +
            '<a class="bt-btn bt-btn--primary" href="' + p.etsyUrl + '" target="_blank" rel="noopener">Buy on Etsy</a>' +
          '</div>' +
          '<div class="bt-feat-list">' +
            (p.features || []).map(function (f) {
              return '<div class="bt-feat"><span class="bt-feat-dot"></span>' + f + '</div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="bt-related-strip">' +
        '<h2>You might also like</h2>' +
        '<div class="bt-related-grid" id="related-grid"></div>' +
      '</section>';
    renderRelated(root.querySelector('#related-grid'), slug);
  }

  async function load() {
    var res = await fetch('products.json');
    if (!res.ok) throw new Error('Failed to load products.json (' + res.status + ')');
    var data = await res.json();
    _products = data.products || [];
    _meta = data;
    // Single source of truth for the Etsy shop link (footer "Find us").
    document.querySelectorAll('[data-etsy-shop]').forEach(function (a) {
      a.setAttribute('href', _meta.etsyShopUrl || '#');
    });
    return data;
  }

  function injectNotice() {
    if (document.querySelector('.bt-notice')) return;
    var bar = document.createElement('div');
    bar.className = 'bt-notice';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">' +
      '<path d="M12 2 L22 20 H2 Z" fill="none" stroke="#8a6d1f" stroke-width="2" stroke-linejoin="round"/>' +
      '<line x1="12" y1="9" x2="12" y2="14" stroke="#8a6d1f" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="12" cy="17" r="1.3" fill="#8a6d1f"/></svg>' +
      '<span><strong>Under construction.</strong> We\'re setting up the shop — products and links are being finalized.</span>';
    document.body.insertBefore(bar, document.body.firstChild);
  }

  window.addEventListener('DOMContentLoaded', function () {
    injectNotice();
    load().then(function () {
      document.querySelectorAll('[data-product-grid]').forEach(renderGrid);
      document.querySelectorAll('[data-category-tabs]').forEach(function (t) {
        var grid = document.querySelector(t.dataset.grid || '[data-product-grid]');
        initCategoryTabs(t, grid);
      });
      var detailRoot = document.querySelector('[data-product-detail]');
      if (detailRoot) renderDetail(detailRoot, detailRoot.dataset.slug);
    }).catch(function (err) {
      console.error(err);
      document.querySelectorAll('[data-product-grid]').forEach(function (g) {
        g.innerHTML = '<p class="muted">Could not load product data. Serve over http (not file://) so products.json can be fetched.</p>';
      });
    });
  });
})();
