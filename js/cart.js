/* ==========================================================================
   VECTR FOOTWEAR — CART STATE & DRAWER/PAGE RENDERER
   ========================================================================== */

window.VECTR = window.VECTR || {};

VECTR.Cart = {
  STORAGE_KEY: 'vectr_cart',
  COUPON_KEY: 'vectr_coupon',

  getItems() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  saveItems(items) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    this.updateBadges();
    this.renderDrawer();
    this.renderCartPage();
  },

  getCoupon() {
    return localStorage.getItem(this.COUPON_KEY) || '';
  },

  applyCoupon(code) {
    const normalized = (code || '').trim().toUpperCase();
    if (normalized === 'VECTR20' || normalized === 'FREESHIP') {
      localStorage.setItem(this.COUPON_KEY, normalized);
      this.renderDrawer();
      this.renderCartPage();
      VECTR.showToast(`Promo code ${normalized} applied!`);
      return true;
    }
    VECTR.showToast('Invalid code. Try VECTR20 or FREESHIP.');
    return false;
  },

  addItem(productId, size, color, qty = 1) {
    const product = VECTR.getProductById(productId);
    if (!product) return;
    const chosenSize = size || product.sizes[2] || product.sizes[0];
    const chosenColor = color || product.colors[0].name;

    const items = this.getItems();
    const existing = items.find(
      (i) => i.id === product.id && i.size === chosenSize && i.color === chosenColor
    );

    if (existing) {
      existing.qty += qty;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.images[0],
        size: chosenSize,
        color: chosenColor,
        qty
      });
    }

    this.saveItems(items);
    VECTR.openDrawer('cart-drawer');
    VECTR.showToast(`Added ${product.name} to bag`);
  },

  updateQty(index, delta) {
    const items = this.getItems();
    if (!items[index]) return;
    items[index].qty += delta;
    if (items[index].qty <= 0) {
      items.splice(index, 1);
    }
    this.saveItems(items);
  },

  removeItem(index) {
    const items = this.getItems();
    items.splice(index, 1);
    this.saveItems(items);
  },

  getTotals() {
    const items = this.getItems();
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const coupon = this.getCoupon();
    let discount = 0;
    if (coupon === 'VECTR20') discount = Math.round(subtotal * 0.2);
    const shipping = subtotal >= 150 || coupon === 'FREESHIP' || subtotal === 0 ? 0 : 15;
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, shipping, total, coupon };
  },

  updateBadges() {
    const count = this.getItems().reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = count;
      el.setAttribute('data-count', count);
    });
  },

  renderDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');
    if (!body || !footer) return;

    const items = this.getItems();
    const base = VECTR.getBasePath();

    if (items.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h4 class="h4">Your bag is empty</h4>
          <p>Explore our latest drops and add your favorite pairs.</p>
          <a href="${base}/pages/collections.html" class="btn btn--primary btn--sm">Shop All Footwear</a>
        </div>`;
      footer.innerHTML = '';
      return;
    }

    body.innerHTML = items
      .map(
        (item, idx) => `
        <div class="cart-item">
          <img class="cart-item__img" src="${item.image}" alt="${item.name}">
          <div>
            <div style="display:flex;justify-content:space-between;gap:0.5rem;">
              <strong style="font-family:var(--font-display);font-size:0.9375rem;">${item.name}</strong>
              <button type="button" aria-label="Remove item" onclick="VECTR.Cart.removeItem(${idx})" style="font-size:0.75rem;color:var(--color-dark-gray);">Remove</button>
            </div>
            <p style="font-size:0.75rem;color:var(--color-dark-gray);margin-block:0.2rem 0.6rem;">Size: US ${item.size} · ${item.color}</p>
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div class="cart-item__qty">
                <button type="button" onclick="VECTR.Cart.updateQty(${idx}, -1)" aria-label="Decrease quantity">-</button>
                <span>${item.qty}</span>
                <button type="button" onclick="VECTR.Cart.updateQty(${idx}, 1)" aria-label="Increase quantity">+</button>
              </div>
              <strong>${VECTR.formatPrice(item.price * item.qty)}</strong>
            </div>
          </div>
        </div>`
      )
      .join('');

    const { subtotal, discount, total } = this.getTotals();
    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;font-size:0.875rem;">
        <span>Subtotal</span>
        <strong>${VECTR.formatPrice(subtotal)}</strong>
      </div>
      ${discount > 0 ? `<div style="display:flex;justify-content:space-between;margin-bottom:0.4rem;font-size:0.875rem;color:var(--color-success);"><span>Discount (VECTR20)</span><strong>-${VECTR.formatPrice(discount)}</strong></div>` : ''}
      <div style="display:flex;justify-content:space-between;margin-bottom:1rem;font-size:1rem;">
        <strong>Estimated Total</strong>
        <strong>${VECTR.formatPrice(total)}</strong>
      </div>
      <a href="${base}/pages/cart.html" class="btn btn--primary btn--full">عرض الحقيبة وإتمام الطلب</a>
    `;
  },

  renderCartPage() {
    const container = document.getElementById('cart-page-container');
    if (!container) return;

    const items = this.getItems();
    const base = VECTR.getBasePath();

    if (items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h2 class="h3">Your Shopping Bag is Empty</h2>
          <p>Looks like you haven't added any footwear yet.</p>
          <a href="${base}/pages/collections.html" class="btn btn--primary">Explore Collection</a>
        </div>`;
      return;
    }

    const { subtotal, discount, shipping, total, coupon } = this.getTotals();

    container.innerHTML = `
      <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:2.5rem;align-items:start;" class="cart-page-grid">
        <div>
          ${items
            .map(
              (item, idx) => `
              <div class="cart-item" style="grid-template-columns:110px 1fr;">
                <img class="cart-item__img" style="width:110px;height:130px;" src="${item.image}" alt="${item.name}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;">
                    <div>
                      <span class="eyebrow">${item.brand}</span>
                      <h3 class="h4">${item.name}</h3>
                    </div>
                    <button type="button" onclick="VECTR.Cart.removeItem(${idx})" style="font-size:0.8125rem;text-decoration:underline;">Remove</button>
                  </div>
                  <p style="font-size:0.875rem;color:var(--color-dark-gray);margin-block:0.4rem 1rem;">Size: US ${item.size} · Color: ${item.color}</p>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div class="cart-item__qty">
                      <button type="button" onclick="VECTR.Cart.updateQty(${idx}, -1)">-</button>
                      <span>${item.qty}</span>
                      <button type="button" onclick="VECTR.Cart.updateQty(${idx}, 1)">+</button>
                    </div>
                    <strong>${VECTR.formatPrice(item.price * item.qty)}</strong>
                  </div>
                </div>
              </div>`
            )
            .join('')}
        </div>
        <div style="background:var(--color-off-white);padding:2rem;border:1px solid var(--color-light-gray);">
          <h3 class="h4" style="margin-bottom:1.25rem;">Order Summary</h3>
          <form onsubmit="event.preventDefault(); VECTR.Cart.applyCoupon(this.coupon.value);" style="display:flex;gap:0.5rem;margin-bottom:1.5rem;">
            <input name="coupon" type="text" placeholder="Promo code (e.g. VECTR20)" value="${coupon}" style="flex:1;background:var(--color-white);border:1px solid var(--color-black);padding:0.65rem 0.85rem;">
            <button type="submit" class="btn btn--outline btn--sm">Apply</button>
          </form>
          <div style="display:flex;justify-content:space-between;margin-bottom:0.6rem;"><span>Subtotal</span><span>${VECTR.formatPrice(subtotal)}</span></div>
          ${discount > 0 ? `<div style="display:flex;justify-content:space-between;margin-bottom:0.6rem;color:var(--color-success);"><span>Discount</span><span>-${VECTR.formatPrice(discount)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between;margin-bottom:1rem;"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : VECTR.formatPrice(shipping)}</span></div>
          <div style="display:flex;justify-content:space-between;padding-top:1rem;border-top:1px solid var(--color-light-gray);font-size:1.125rem;margin-bottom:1.5rem;">
            <strong>Total</strong>
            <strong>${VECTR.formatPrice(total)}</strong>
          </div>
          <a href="${VECTR.getBasePath()}/pages/checkout.html" class="btn btn--primary btn--full">إتمام الطلب</a>
        </div>
      </div>`;
  }
};
