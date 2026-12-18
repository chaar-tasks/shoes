/* ==========================================================================
   VECTR FOOTWEAR — COLLECTION FILTERS & SORTING
   ========================================================================== */

window.VECTR = window.VECTR || {};

VECTR.Filters = {
  state: {
    preset: 'all',
    query: '',
    sizes: [],
    brands: [],
    categories: [],
    maxPrice: 250,
    sort: 'featured',
    layout: 'grid'
  },

  init(preset = 'all') {
    this.state.preset = preset;
    const params = new URLSearchParams(window.location.search);
    if (params.get('q')) this.state.query = params.get('q');
    if (params.get('category')) this.state.categories = [params.get('category')];

    this.bindControls();
    this.apply();
  },

  bindControls() {
    document.querySelectorAll('[data-filter-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-filter-size');
        this.toggleArrayItem(this.state.sizes, val);
        btn.classList.toggle('is-active');
        this.apply();
      });
    });

    document.querySelectorAll('[data-filter-brand]').forEach((cb) => {
      cb.addEventListener('change', () => {
        this.toggleArrayItem(this.state.brands, cb.value);
        this.apply();
      });
    });

    document.querySelectorAll('[data-filter-category]').forEach((cb) => {
      cb.addEventListener('change', () => {
        this.toggleArrayItem(this.state.categories, cb.value);
        this.apply();
      });
    });

    const priceRange = document.getElementById('filter-price-range');
    const priceLabel = document.getElementById('filter-price-label');
    if (priceRange) {
      priceRange.addEventListener('input', () => {
        this.state.maxPrice = Number(priceRange.value);
        if (priceLabel) priceLabel.textContent = `Up to $${this.state.maxPrice}`;
        this.apply();
      });
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        this.state.sort = sortSelect.value;
        this.apply();
      });
    }

    document.querySelectorAll('[data-layout-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.layout = btn.getAttribute('data-layout-toggle');
        const grid = document.getElementById('collection-grid');
        if (grid) {
          grid.classList.toggle('product-grid--list', this.state.layout === 'list');
        }
      });
    });
  },

  toggleArrayItem(arr, val) {
    const idx = arr.indexOf(val);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(val);
  },

  clearAll() {
    this.state.sizes = [];
    this.state.brands = [];
    this.state.categories = [];
    this.state.maxPrice = 250;
    document.querySelectorAll('[data-filter-size]').forEach((b) => b.classList.remove('is-active'));
    document.querySelectorAll('[data-filter-brand], [data-filter-category]').forEach((c) => (c.checked = false));
    const priceRange = document.getElementById('filter-price-range');
    if (priceRange) priceRange.value = 250;
    const priceLabel = document.getElementById('filter-price-label');
    if (priceLabel) priceLabel.textContent = 'Up to $250';
    this.apply();
  },

  apply() {
    const grid = document.getElementById('collection-grid');
    if (!grid) return;

    let list = [...VECTR.PRODUCTS];

    // Preset filtering
    if (this.state.preset === 'men') list = list.filter((p) => p.gender.includes('Men'));
    if (this.state.preset === 'women') list = list.filter((p) => p.gender.includes('Women'));
    if (this.state.preset === 'sneakers') list = list.filter((p) => p.category === 'Sneakers' || p.lifestyle === 'Streetwear');
    if (this.state.preset === 'running') list = list.filter((p) => p.category === 'Running');
    if (this.state.preset === 'sale') list = list.filter((p) => p.compareAtPrice !== null);

    // Search query
    if (this.state.query) {
      const q = this.state.query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Active filters
    if (this.state.sizes.length) {
      list = list.filter((p) => this.state.sizes.some((s) => p.sizes.includes(s)));
    }
    if (this.state.brands.length) {
      list = list.filter((p) => this.state.brands.includes(p.brand));
    }
    if (this.state.categories.length) {
      list = list.filter((p) => this.state.categories.includes(p.category));
    }
    list = list.filter((p) => p.price <= this.state.maxPrice);

    // Sorting
    if (this.state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (this.state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (this.state.sort === 'newest') list.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    if (this.state.sort === 'popular') list.sort((a, b) => b.popularity - a.popularity);

    const isAr = typeof VECTR.getLang === 'function' ? VECTR.getLang() === 'ar' : true;
    const countEl = document.getElementById('collection-count');
    if (countEl) {
      countEl.textContent = isAr
        ? `${list.length} ${list.length === 1 ? 'منتج' : 'منتجات'}`
        : `${list.length} ${list.length === 1 ? 'Product' : 'Products'}`;
    }

    this.renderChips();

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3 class="h4">${isAr ? 'لم يتم العثور على أحذية مطابقة' : 'No matching footwear found'}</h3>
          <p>${isAr ? 'جرّب تعديل الفلاتر أو مسح البحث.' : 'Try adjusting your filters or clearing your search.'}</p>
          <button type="button" class="btn btn--primary btn--sm" onclick="VECTR.Filters.clearAll()">${isAr ? 'مسح كل الفلاتر' : 'Clear All Filters'}</button>
        </div>`;
      return;
    }

    grid.innerHTML = list.map((p) => VECTR.renderProductCard(p)).join('');
    VECTR.Wishlist.updateUI();
    if (VECTR.Animations && VECTR.Animations.refresh) {
      VECTR.Animations.refresh(grid);
    }
  },

  renderChips() {
    const container = document.getElementById('active-filter-chips');
    if (!container) return;
    const chips = [
      ...this.state.sizes.map((s) => `Size: US ${s}`),
      ...this.state.brands,
      ...this.state.categories
    ];
    if (this.state.maxPrice < 250) chips.push(`Max $${this.state.maxPrice}`);

    if (!chips.length) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML =
      chips.map((c) => `<span class="chip">${c}</span>`).join('') +
      `<button type="button" class="chip" onclick="VECTR.Filters.clearAll()" style="background:var(--color-black);color:var(--color-white);">Clear All ×</button>`;
  }
};
