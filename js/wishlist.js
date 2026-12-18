/* ==========================================================================
   VECTR FOOTWEAR — WISHLIST & RECENTLY VIEWED
   ========================================================================== */

window.VECTR = window.VECTR || {};

VECTR.Wishlist = {
  STORAGE_KEY: 'vectr_wishlist',
  RECENT_KEY: 'vectr_recent',

  getIds() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  },

  has(id) {
    return this.getIds().includes(id);
  },

  toggle(id) {
    const ids = this.getIds();
    const index = ids.indexOf(id);
    if (index > -1) {
      ids.splice(index, 1);
      VECTR.showToast('Removed from Wishlist');
    } else {
      ids.push(id);
      VECTR.showToast('Saved to Wishlist');
    }
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(ids));
    this.updateUI();
    this.renderWishlistPage();
  },

  updateUI() {
    const ids = this.getIds();
    document.querySelectorAll('[data-wishlist-count]').forEach((el) => {
      el.textContent = ids.length;
      el.setAttribute('data-count', ids.length);
    });
    document.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
      const pid = btn.getAttribute('data-wishlist-btn');
      btn.classList.toggle('is-active', ids.includes(pid));
    });
  },

  renderWishlistPage() {
    const grid = document.getElementById('wishlist-grid');
    if (!grid) return;

    const ids = this.getIds();
    const base = VECTR.getBasePath();
    if (ids.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h2 class="h3">Your Wishlist is Empty</h2>
          <p>Tap the heart icon on any silhouette to save it for later.</p>
          <a href="${base}/pages/collections.html" class="btn btn--primary">Discover Footwear</a>
        </div>`;
      return;
    }

    const products = ids.map((id) => VECTR.getProductById(id)).filter(Boolean);
    grid.innerHTML = products.map((p) => VECTR.renderProductCard(p)).join('');
    this.updateUI();
  },

  addRecentlyViewed(id) {
    let recent = [];
    try {
      recent = JSON.parse(localStorage.getItem(this.RECENT_KEY)) || [];
    } catch {
      recent = [];
    }
    recent = [id, ...recent.filter((item) => item !== id)].slice(0, 4);
    localStorage.setItem(this.RECENT_KEY, JSON.stringify(recent));
  },

  getRecentlyViewed(excludeId) {
    try {
      const recent = JSON.parse(localStorage.getItem(this.RECENT_KEY)) || [];
      return recent
        .filter((id) => id !== excludeId)
        .map((id) => VECTR.getProductById(id))
        .filter(Boolean);
    } catch {
      return [];
    }
  }
};
