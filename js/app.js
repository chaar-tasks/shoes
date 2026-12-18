/* ==========================================================================
   VECTR FOOTWEAR — CORE APP SHELL, HEADER, FOOTER, MODALS & INTERACTIONS
   ========================================================================== */

window.VECTR = window.VECTR || {};

VECTR.renderProductCard = function (product) {
  const base = VECTR.getBasePath();
  const altImg = product.images[1] || product.images[0];
  const onSale = product.compareAtPrice && product.compareAtPrice > product.price;
  const isAr = typeof VECTR.getLang === 'function' ? VECTR.getLang() === 'ar' : true;

  return `
    <article class="product-card reveal-up">
      <div class="product-card__media">
        <div class="product-card__badges">
          ${onSale ? `<span class="badge badge--sale">${isAr ? 'تخفيض' : 'Sale'}</span>` : ''}
          ${product.isNew ? `<span class="badge badge--new">${isAr ? 'جديد' : 'New'}</span>` : ''}
        </div>
        <button type="button" class="product-card__wishlist" data-wishlist-btn="${product.id}" onclick="VECTR.Wishlist.toggle('${product.id}')" aria-label="${isAr ? 'حفظ في المفضلة' : 'Save to wishlist'}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <a href="${base}/pages/product.html?id=${product.id}">
          <img class="product-card__img" src="${product.images[0]}" alt="${product.name}" loading="lazy">
          <img class="product-card__img product-card__img--alt" src="${altImg}" alt="${product.name} alternate view" loading="lazy">
        </a>
        <div class="product-card__actions">
          <button type="button" class="btn btn--primary btn--sm" onclick="VECTR.Cart.addItem('${product.id}')">${isAr ? 'إضافة سريعة' : 'Quick Add'}</button>
          <button type="button" class="product-card__quick-view" onclick="VECTR.openQuickView('${product.id}')">${isAr ? 'نظرة سريعة' : 'Quick View'}</button>
        </div>
      </div>
      <div class="product-card__info">
        <span class="product-card__brand">${product.brand}</span>
        <a href="${base}/pages/product.html?id=${product.id}" class="product-card__title">${product.name}</a>
        <div class="product-card__price-row">
          <span class="product-card__price">${VECTR.formatPrice(product.price)}</span>
          ${onSale ? `<span class="product-card__compare">${VECTR.formatPrice(product.compareAtPrice)}</span>` : ''}
        </div>
        <div class="product-card__colors" aria-label="Available colors">
          ${product.colors.map((c) => `<span class="color-dot" title="${c.name}" style="background-color:${c.hex};"></span>`).join('')}
        </div>
      </div>
    </article>`;
};

VECTR.showToast = function (message) {
  let toast = document.getElementById('vectr-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'vectr-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(VECTR._toastTimer);
  VECTR._toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
};

VECTR.openDrawer = function (id) {
  const drawer = document.getElementById(id);
  const backdrop = document.getElementById('global-backdrop');
  if (drawer) drawer.classList.add('is-open');
  if (backdrop) backdrop.classList.add('is-open');
  document.body.classList.add('no-scroll');
};

VECTR.closeAllOverlays = function () {
  document.querySelectorAll('.drawer, .modal, .search-overlay').forEach((el) => el.classList.remove('is-open'));
  const backdrop = document.getElementById('global-backdrop');
  if (backdrop) backdrop.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
};

VECTR.openQuickView = function (productId) {
  const p = VECTR.getProductById(productId);
  const modal = document.getElementById('quick-view-modal');
  const body = document.getElementById('quick-view-body');
  if (!modal || !body || !p) return;

  const base = VECTR.getBasePath();
  body.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:2rem;padding:2rem;" class="qv-grid">
      <img src="${p.images[0]}" alt="${p.name}" style="width:100%;aspect-ratio:4/5;object-fit:cover;background:var(--color-off-white);">
      <div style="display:flex;flex-direction:column;justify-content:center;">
        <span class="eyebrow">${p.brand}</span>
        <h2 class="h3" style="margin-block:0.4rem 0.6rem;">${p.name}</h2>
        <div style="display:flex;gap:0.75rem;align-items:center;margin-bottom:1rem;">
          <strong style="font-size:1.25rem;">${VECTR.formatPrice(p.price)}</strong>
          ${p.compareAtPrice ? `<span style="text-decoration:line-through;color:var(--color-mid-gray);">${VECTR.formatPrice(p.compareAtPrice)}</span>` : ''}
        </div>
        <p style="font-size:0.875rem;color:var(--color-dark-gray);margin-bottom:1.25rem;">${p.description}</p>
        <div style="margin-bottom:1.25rem;">
          <span class="eyebrow" style="display:block;margin-bottom:0.5rem;">Select Size (US)</span>
          <div class="size-grid" id="qv-sizes">
            ${p.sizes.map((s, idx) => `<button type="button" class="size-pill ${idx === 2 ? 'is-active' : ''}" onclick="this.parentElement.querySelectorAll('.size-pill').forEach(b=>b.classList.remove('is-active'));this.classList.add('is-active');">${s}</button>`).join('')}
          </div>
        </div>
        <div style="display:grid;gap:0.65rem;">
          <button type="button" class="btn btn--primary btn--full" onclick="const s=document.querySelector('#qv-sizes .is-active')?.textContent; VECTR.closeAllOverlays(); VECTR.Cart.addItem('${p.id}', s);">Add to Bag</button>
          <a href="${base}/pages/product.html?id=${p.id}" class="btn btn--outline btn--full">عرض التفاصيل الكاملة</a>
        </div>
      </div>
    </div>`;
  modal.classList.add('is-open');
  document.getElementById('global-backdrop')?.classList.add('is-open');
  document.body.classList.add('no-scroll');
};

VECTR.injectShell = function () {
  const base = VECTR.getBasePath();

  const isAr = !VECTR.getLang || VECTR.getLang() === 'ar';
  const current = window.location.pathname;
  const langHref = (target) => `${target}${window.location.search}${window.location.hash}`;
  document.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href || /^(?:[a-z]+:|#|\/\/)/i.test(href)) return;
    const resolved = new URL(href, window.location.href);
    if (resolved.origin === window.location.origin) a.dataset.langHref = resolved.pathname + resolved.search + resolved.hash;
  });
  const headerHost = document.getElementById('site-header-mount');
  if (headerHost) {
    headerHost.innerHTML = `
      <div class="announcement-bar" role="region" aria-label="Promotions">
        <div class="announcement-bar__track">
          <div class="announcement-bar__item"><span>${isAr ? 'شحن سريع ومجاني للطلبات فوق 150$' : 'FREE EXPRESS SHIPPING ON ORDERS OVER $150'}</span><span class="announcement-bar__dot"></span><span>${isAr ? 'استخدم كود VECTR20 لخصم 20%' : 'USE CODE VECTR20 FOR 20% OFF'}</span><span class="announcement-bar__dot"></span><span>${isAr ? 'حذاء أبيكس كربون متوفر الآن' : 'APEX CARBON RUNNER — OUT NOW'}</span><span class="announcement-bar__dot"></span></div>
          <div class="announcement-bar__item" aria-hidden="true"><span>${isAr ? 'شحن سريع ومجاني للطلبات فوق 150$' : 'FREE EXPRESS SHIPPING ON ORDERS OVER $150'}</span><span class="announcement-bar__dot"></span><span>${isAr ? 'استخدم كود VECTR20 لخصم 20%' : 'USE CODE VECTR20 FOR 20% OFF'}</span><span class="announcement-bar__dot"></span><span>${isAr ? 'حذاء أبيكس كربون متوفر الآن' : 'APEX CARBON RUNNER — OUT NOW'}</span><span class="announcement-bar__dot"></span></div>
        </div>
      </div>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <button type="button" class="icon-btn mobile-menu-btn" onclick="VECTR.openDrawer('mobile-nav-drawer')" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <a href="${base}/index.html" class="header-logo"><span class="header-logo__mark"></span>VECTR</a>
          <nav class="header-nav" aria-label="Main Navigation">
            <div class="header-nav__item">
              <a href="${base}/pages/men.html" class="header-nav__link" data-i18n="nav_men">Men</a>
              <div class="mega-menu">
                <div class="container mega-menu__grid">
                  <div><p class="mega-menu__title">Footwear</p><ul class="mega-menu__list"><li><a href="${base}/pages/men.html">All Men's Shoes</a></li><li><a href="${base}/pages/sneakers.html">Streetwear Sneakers</a></li><li><a href="${base}/pages/running.html">Carbon Running</a></li></ul></div>
                  <div><p class="mega-menu__title">Featured</p><ul class="mega-menu__list"><li><a href="${base}/pages/collections.html">New Arrivals</a></li><li><a href="${base}/pages/sale.html">Men's Sale</a></li></ul></div>
                  <div><p class="mega-menu__title">Brands</p><ul class="mega-menu__list"><li><a href="${base}/pages/collections.html">VECTR LAB</a></li><li><a href="${base}/pages/collections.html">VECTR STUDIO</a></li></ul></div>
                  <a href="${base}/pages/running.html" class="mega-menu__feature"><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" alt="Apex Carbon"><span class="mega-menu__feature-caption">Apex Carbon Drop →</span></a>
                </div>
              </div>
            </div>
            <div class="header-nav__item"><a href="${base}/pages/women.html" class="header-nav__link" data-i18n="nav_women">Women</a></div>
            <div class="header-nav__item"><a href="${base}/pages/sneakers.html" class="header-nav__link" data-i18n="nav_sneakers">Sneakers</a></div>
            <div class="header-nav__item"><a href="${base}/pages/running.html" class="header-nav__link" data-i18n="nav_running">Running</a></div>
            <div class="header-nav__item"><a href="${base}/pages/collections.html" class="header-nav__link" data-i18n="nav_all">Shop</a></div>
            <div class="header-nav__item"><a href="${base}/pages/sale.html" class="header-nav__link header-nav__link--sale" data-i18n="nav_sale">Sale</a></div>
          </nav>
          <div class="header-actions">
            <button type="button" class="lang-toggle hide-mobile" data-lang-btn onclick="VECTR.toggleLang()" aria-label="Switch Language">عربي</button>
            <button type="button" class="icon-btn hide-mobile" onclick="VECTR.openSearch()" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
            <a href="${base}/pages/track-order.html" class="icon-btn hide-mobile" aria-label="Track Order / Account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </a>
            <a href="${base}/pages/wishlist.html" class="icon-btn hide-mobile" aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="icon-btn__badge" data-wishlist-count data-count="0">0</span>
            </a>
            <button type="button" class="icon-btn" onclick="VECTR.openDrawer('cart-drawer')" aria-label="Shopping Bag">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span class="icon-btn__badge" data-cart-count data-count="0">0</span>
            </button>
          </div>
        </div>
      </header>`;
  }

  const footerHost = document.getElementById('site-footer-mount');
  if (footerHost) {
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="${base}/index.html" class="header-logo" style="color:var(--color-white);"><span class="header-logo__mark"></span>VECTR</a>
              <p>${isAr ? 'أحذية مصممة بدقة عالية للشارع، الجري، والحركة اليومية.' : 'Precision-engineered footwear for street, track, and everyday movement.'}</p>
            </div>
            <div class="footer-col">
              <h4>${isAr ? 'التسوق' : 'Shop'}</h4>
              <ul>
                <li><a href="${base}/pages/collections.html">${isAr ? 'كل الأحذية' : 'All Footwear'}</a></li>
                <li><a href="${base}/pages/men.html">${isAr ? 'رجالي' : "Men's Collection"}</a></li>
                <li><a href="${base}/pages/women.html">${isAr ? 'نسائي' : "Women's Collection"}</a></li>
                <li><a href="${base}/pages/sneakers.html">${isAr ? 'سنيكرز' : 'Sneakers'}</a></li>
                <li><a href="${base}/pages/running.html">${isAr ? 'جري' : 'Running'}</a></li>
                <li><a href="${base}/pages/sale.html">${isAr ? 'تخفيضات' : 'Sale'}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${isAr ? 'الدعم' : 'Support'}</h4>
              <ul>
                <li><a href="${base}/pages/track-order.html">${isAr ? 'تتبع الطلب' : 'Order Tracking'}</a></li>
                <li><a href="${base}/pages/faq.html">${isAr ? 'الأسئلة الشائعة والمقاسات' : 'FAQ &amp; Sizing'}</a></li>
                <li><a href="${base}/pages/contact.html">${isAr ? 'تواصل معنا' : 'Contact Us'}</a></li>
                <li><a href="${base}/pages/cart.html">${isAr ? 'حقيبة التسوق' : 'Shopping Bag'}</a></li>
                <li><a href="${base}/pages/wishlist.html">${isAr ? 'المفضلة' : 'Wishlist'}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>${isAr ? 'الشركة' : 'Company'}</h4>
              <ul>
                <li><a href="${base}/pages/about.html">${isAr ? 'عن فيكتر' : 'About VECTR'}</a></li>
                <li><a href="${base}/pages/faq.html">${isAr ? 'الشحن والاسترجاع' : 'Shipping &amp; Returns'}</a></li>
                <li><a href="${base}/pages/contact.html">${isAr ? 'الفروع' : 'Flagship Stores'}</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; 2026 VECTR Footwear Inc. All rights reserved.</span>
            <div class="payment-pills">
              <span class="payment-pill">VISA</span>
              <span class="payment-pill">MASTERCARD</span>
              <span class="payment-pill">AMEX</span>
              <span class="payment-pill">APPLE PAY</span>
              <span class="payment-pill">SHOP PAY</span>
            </div>
          </div>
        </div>
      </footer>`;
  }

  // Global Overlays (Backdrop, Cart Drawer, Mobile Nav, Search Overlay, Quick View Modal)
  const overlayHost = document.createElement('div');
  overlayHost.innerHTML = `
    <div class="backdrop" id="global-backdrop" onclick="VECTR.closeAllOverlays()"></div>
    <aside class="drawer drawer--right" id="cart-drawer" aria-label="Shopping Bag">
      <div class="drawer__header">
        <h3 class="h4" data-i18n="bag_title">${isAr ? 'حقيبة التسوق' : 'Your Bag'}</h3>
        <button type="button" onclick="VECTR.closeAllOverlays()" aria-label="Close bag" style="font-size:1.25rem;">&times;</button>
      </div>
      <div class="drawer__body" id="cart-drawer-body"></div>
      <div class="drawer__footer" id="cart-drawer-footer"></div>
    </aside>
    <aside class="drawer drawer--left" id="mobile-nav-drawer" aria-label="Mobile Navigation">
      <div class="drawer__header">
        <span class="header-logo"><span class="header-logo__mark"></span>VECTR</span>
        <button type="button" onclick="VECTR.closeAllOverlays()" aria-label="Close menu" style="font-size:1.25rem;">&times;</button>
      </div>
      <div class="drawer__body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:1px solid var(--color-light-gray);">
          <button type="button" class="lang-toggle" data-lang-btn onclick="VECTR.toggleLang()">عربي</button>
          <button type="button" class="btn btn--outline btn--sm" onclick="VECTR.closeAllOverlays();VECTR.openSearch();">Search</button>
        </div>
        <ul style="display:grid;gap:1.25rem;font-family:var(--font-display);font-size:1.25rem;font-weight:700;text-transform:uppercase;">
          <li><a href="${base}/pages/collections.html" data-i18n="nav_all">All Footwear</a></li>
          <li><a href="${base}/pages/men.html" data-i18n="nav_men">Men</a></li>
          <li><a href="${base}/pages/women.html" data-i18n="nav_women">Women</a></li>
          <li><a href="${base}/pages/sneakers.html" data-i18n="nav_sneakers">Sneakers</a></li>
          <li><a href="${base}/pages/running.html" data-i18n="nav_running">Running</a></li>
          <li><a href="${base}/pages/sale.html" style="color:var(--color-sale);" data-i18n="nav_sale">Sale</a></li>
          <li><a href="${base}/pages/wishlist.html">Wishlist</a></li>
          <li><a href="${base}/pages/track-order.html" data-i18n="nav_track">Track Order</a></li>
        </ul>
      </div>
    </aside>
    <div class="search-overlay" id="search-overlay" role="dialog" aria-label="Search Products">
      <div class="container">
        <form class="search-overlay__bar" onsubmit="event.preventDefault(); window.location.href='${base}/pages/search.html?q=' + encodeURIComponent(this.q.value);">
          <input name="q" id="search-overlay-input" class="search-overlay__input" type="search" placeholder="Search sneakers, running, brands..." autocomplete="off">
          <button type="button" onclick="VECTR.closeAllOverlays()" style="font-size:1.5rem;">&times;</button>
        </form>
        <div class="search-suggestions" id="search-suggestions"></div>
      </div>
    </div>
    <div class="modal" id="quick-view-modal" role="dialog" aria-modal="true" aria-label="Quick View">
      <div class="modal__dialog">
        <button type="button" class="modal__close" onclick="VECTR.closeAllOverlays()" aria-label="Close">&times;</button>
        <div id="quick-view-body"></div>
      </div>
    </div>`;
  document.body.appendChild(overlayHost);
};

VECTR.openSearch = function () {
  const overlay = document.getElementById('search-overlay');
  const backdrop = document.getElementById('global-backdrop');
  const input = document.getElementById('search-overlay-input');
  if (!overlay) return;
  overlay.classList.add('is-open');
  backdrop?.classList.add('is-open');
  document.body.classList.add('no-scroll');
  setTimeout(() => input?.focus(), 100);
  VECTR.renderSearchSuggestions('');
};

VECTR.renderSearchSuggestions = function (query) {
  const container = document.getElementById('search-suggestions');
  if (!container) return;
  const base = VECTR.getBasePath();
  const q = query.trim().toLowerCase();
  const matches = q
    ? VECTR.PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)).slice(0, 4)
    : VECTR.PRODUCTS.slice(0, 4);

  container.innerHTML = matches
    .map(
      (p) => `
      <a href="${base}/pages/product.html?id=${p.id}" style="display:flex;gap:0.75rem;align-items:center;padding:0.5rem;border:1px solid var(--color-light-gray);">
        <img src="${p.images[0]}" alt="${p.name}" style="width:56px;height:56px;object-fit:cover;">
        <div>
          <strong style="font-size:0.875rem;display:block;">${p.name}</strong>
          <span style="font-size:0.75rem;color:var(--color-dark-gray);">${VECTR.formatPrice(p.price)}</span>
        </div>
      </a>`
    )
    .join('');
};

document.addEventListener('DOMContentLoaded', () => {
  VECTR.injectShell();
  if (VECTR.applyLang) VECTR.applyLang();
  VECTR.Cart.updateBadges();
  VECTR.Cart.renderDrawer();
  VECTR.Wishlist.updateUI();
  VECTR.Animations.init();

  const searchInput = document.getElementById('search-overlay-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => VECTR.renderSearchSuggestions(e.target.value));
  }

  window.addEventListener(
    'scroll',
    () => {
      const header = document.getElementById('site-header');
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 20);
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') VECTR.closeAllOverlays();
  });
});
