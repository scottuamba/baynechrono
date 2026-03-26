/* ============================================================
   BAYNE & CO TIMEPIECES — shop.js
   Shop page: render product grid, filtering, sorting
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- State ---- */
  let filters = {
    brand: '',
    priceRange: '',
    movement: '',
    condition: '',
    sort: 'default'
  };

  /* ---- DOM refs ---- */
  const grid         = document.getElementById('shop-grid');
  const countEl      = document.getElementById('results-count');
  const filterBrand  = document.getElementById('filter-brand');
  const filterPrice  = document.getElementById('filter-price');
  const filterMove   = document.getElementById('filter-movement');
  const filterCond   = document.getElementById('filter-condition');
  const sortSelect   = document.getElementById('sort-select');
  const resetBtn     = document.getElementById('filter-reset');
  const activeFiltersEl = document.getElementById('active-filters');

  /* ---- Price range helper ---- */
  function priceInRange(price, range) {
    if (!range) return true;
    const ranges = {
      'under-5000':   [0, 4999],
      '5000-10000':   [5000, 10000],
      '10000-25000':  [10001, 25000],
      'over-25000':   [25001, Infinity]
    };
    const [min, max] = ranges[range] || [0, Infinity];
    return price >= min && price <= max;
  }

  /* ---- Filter & sort products ---- */
  function getFiltered() {
    let result = products.filter(p => p.inStock);

    if (filters.brand)     result = result.filter(p => p.brand === filters.brand);
    if (filters.movement)  result = result.filter(p => p.movement === filters.movement);
    if (filters.condition) result = result.filter(p => p.condition === filters.condition);
    if (filters.priceRange) result = result.filter(p => priceInRange(p.price, filters.priceRange));

    if (filters.sort === 'price-asc')  result.sort((a,b) => a.price - b.price);
    if (filters.sort === 'price-desc') result.sort((a,b) => b.price - a.price);
    if (filters.sort === 'newest')     result.sort((a,b) => (b.year || 0) - (a.year || 0));

    return result;
  }

  /* ---- Build a product card HTML ---- */
  function buildCard(p) {
    const hasImage = p.images && p.images.length && p.images[0];
    const imageHTML = hasImage
      ? `<img src="${p.images[0]}" alt="${p.brand} ${p.model}" loading="lazy" onerror="this.parentElement.innerHTML=placeholderHTML('${escapeAttr(p.brand)}','${escapeAttr(p.model)}')">`
      : placeholderHTML(p.brand, p.model);

    const badgeClass = p.condition === 'New' ? 'badge--new'
                     : p.condition === 'Vintage' ? 'badge--vintage'
                     : 'badge--preowned';

    return `
      <article class="product-card reveal" data-id="${p.id}">
        <a href="product.html?id=${p.slug}" class="product-card-image" aria-label="View ${p.brand} ${p.model}">
          ${imageHTML}
          <span class="product-card-badge badge ${badgeClass}">${p.condition}</span>
        </a>
        <div class="product-card-body">
          <div class="product-card-brand">${p.brand}</div>
          <div class="product-card-name">${p.model}</div>
          <div class="product-card-ref">Ref. ${p.reference}</div>
          <div class="product-card-footer">
            <div class="product-card-price">${formatPrice(p.price)}</div>
            <a href="product.html?id=${p.slug}" class="product-card-cta">View Details</a>
          </div>
        </div>
      </article>`;
  }

  function escapeAttr(str) {
    return String(str).replace(/'/g, '&#39;').replace(/"/g, '&quot;');
  }

  function placeholderHTML(brand, model) {
    return `<div class="product-card-placeholder">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
        <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1"/>
        <line x1="12" y1="3" x2="12" y2="7"/><line x1="12" y1="17" x2="12" y2="21"/>
        <line x1="3" y1="12" x2="7" y2="12"/><line x1="17" y1="12" x2="21" y2="12"/>
      </svg>
      <span>${brand}</span>
    </div>`;
  }

  /* ---- Render grid ---- */
  function render() {
    const filtered = getFiltered();

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="shop-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
            <circle cx="12" cy="12" r="9"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
          </svg>
          <h3>No watches found</h3>
          <p>Try adjusting your filters to see more results.</p>
          <button class="btn btn-outline" onclick="resetFilters()">Clear Filters</button>
        </div>`;
    } else {
      grid.innerHTML = filtered.map(buildCard).join('');
      // Staggered reveal
      grid.querySelectorAll('.product-card').forEach((el, i) => {
        el.style.animationDelay = (i * 0.08) + 's';
        setTimeout(() => el.classList.add('revealed'), i * 80);
      });
    }

    // Update count
    if (countEl) {
      const total = products.filter(p => p.inStock).length;
      countEl.textContent = `${filtered.length} of ${total} pieces`;
    }

    renderActiveFilters();
  }

  /* ---- Active filter tags ---- */
  const FILTER_LABELS = {
    brand: v => v,
    priceRange: v => ({
      'under-5000':  'Under $5,000',
      '5000-10000':  '$5,000 – $10,000',
      '10000-25000': '$10,000 – $25,000',
      'over-25000':  'Over $25,000'
    }[v] || v),
    movement: v => v,
    condition: v => v
  };

  function renderActiveFilters() {
    if (!activeFiltersEl) return;
    const tags = Object.entries(filters)
      .filter(([k, v]) => v && k !== 'sort')
      .map(([k, v]) => `
        <span class="filter-tag" data-key="${k}">
          ${FILTER_LABELS[k](v)}
          <button onclick="removeFilter('${k}')" aria-label="Remove filter">&times;</button>
        </span>`);
    activeFiltersEl.innerHTML = tags.join('');
  }

  /* ---- Event listeners ---- */
  if (filterBrand)  filterBrand.addEventListener('change',  e => { filters.brand     = e.target.value; render(); });
  if (filterPrice)  filterPrice.addEventListener('change',  e => { filters.priceRange = e.target.value; render(); });
  if (filterMove)   filterMove.addEventListener('change',   e => { filters.movement   = e.target.value; render(); });
  if (filterCond)   filterCond.addEventListener('change',   e => { filters.condition  = e.target.value; render(); });
  if (sortSelect)   sortSelect.addEventListener('change',   e => { filters.sort       = e.target.value; render(); });
  if (resetBtn)     resetBtn.addEventListener('click', resetFilters);

  /* ---- Global helpers called from inline HTML ---- */
  window.resetFilters = function () {
    filters = { brand: '', priceRange: '', movement: '', condition: '', sort: 'default' };
    if (filterBrand)  filterBrand.value  = '';
    if (filterPrice)  filterPrice.value  = '';
    if (filterMove)   filterMove.value   = '';
    if (filterCond)   filterCond.value   = '';
    if (sortSelect)   sortSelect.value   = 'default';
    render();
  };

  window.removeFilter = function (key) {
    filters[key] = '';
    const el = document.getElementById('filter-' + key) || document.getElementById('filter-' + key.replace('Range','') + '-range') || document.getElementById('sort-select');
    const selectMap = {
      brand: filterBrand, priceRange: filterPrice,
      movement: filterMove, condition: filterCond
    };
    if (selectMap[key]) selectMap[key].value = '';
    render();
  };

  /* ---- Populate brand filter dynamically ---- */
  if (filterBrand) {
    const brands = [...new Set(products.filter(p => p.inStock).map(p => p.brand))].sort();
    brands.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b;
      opt.textContent = b;
      filterBrand.appendChild(opt);
    });
  }

  /* ---- Initial render ---- */
  render();

});
