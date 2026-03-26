/* ============================================================
   BAYNE & CO TIMEPIECES — product.js
   Individual product page logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Get product id from URL ---- */
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    showNotFound();
    return;
  }

  const product = products.find(p => p.id === productId || p.slug === productId);

  if (!product) {
    showNotFound();
    return;
  }

  renderProduct(product);

  /* ---- Accordion ---- */
  document.querySelectorAll('.accordion-trigger').forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.accordion-item.open').forEach(open => {
        open.classList.remove('open');
        open.querySelector('.accordion-body').style.maxHeight = '0';
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  /* ---- Lightbox ---- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  document.querySelectorAll('.gallery-main').forEach(el => {
    el.addEventListener('click', function () {
      const img = this.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', function (e) {
    if (e.target === this) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

});

/* ---- Render product ---- */
function renderProduct(p) {

  /* Page title */
  document.title = `${p.brand} ${p.model} — Bayne & Co Timepieces`;

  /* Breadcrumb */
  const bcBrand = document.getElementById('bc-brand');
  const bcModel = document.getElementById('bc-model');
  if (bcBrand) bcBrand.textContent = p.brand;
  if (bcModel) bcModel.textContent = p.model;

  /* Brand / title / ref */
  setEl('product-brand', p.brand);
  setEl('product-title', p.model);
  setEl('product-ref', 'Ref. ' + p.reference);
  setEl('product-price', formatPrice(p.price));

  /* Condition badge */
  const badgeEl = document.getElementById('product-condition');
  if (badgeEl) {
    const badgeClass = p.condition === 'New' ? 'badge--new'
                     : p.condition === 'Vintage' ? 'badge--vintage'
                     : 'badge--preowned';
    badgeEl.textContent = p.condition;
    badgeEl.className = `badge ${badgeClass}`;
  }

  /* Description */
  setEl('product-description', p.description);

  /* Authentication */
  setEl('product-auth-text', p.authentication);

  /* Specs */
  const specFields = [
    ['spec-movement',          p.movement],
    ['spec-case-size',         p.caseSize],
    ['spec-case-material',     p.caseMaterial],
    ['spec-bracelet',          p.bracelet],
    ['spec-crystal',           p.crystal],
    ['spec-water-resistance',  p.waterResistance],
    ['spec-year',              p.year],
    ['spec-reference',         p.reference],
    ['spec-condition',         p.condition]
  ];
  specFields.forEach(([id, val]) => setEl(id, val || '—'));

  /* Images / gallery */
  renderGallery(p);

  /* Inquire link */
  const inquireBtn = document.getElementById('btn-inquire');
  if (inquireBtn) {
    const subject = encodeURIComponent(`Inquiry: ${p.brand} ${p.model} (Ref. ${p.reference})`);
    const body = encodeURIComponent(`Hello,\n\nI am interested in the ${p.brand} ${p.model} (Ref. ${p.reference}) listed at ${formatPrice(p.price)}.\n\nPlease let me know if it is still available.\n\nThank you.`);
    inquireBtn.href = `mailto:scott@baynechrono.com?subject=${subject}&body=${body}`;
  }

  /* Add to Cart button */
  const addBtn = document.getElementById('btn-add-to-cart');
  if (addBtn) {
    if (!p.inStock) {
      addBtn.textContent = 'Sold';
      addBtn.disabled = true;
      addBtn.style.opacity = '0.5';
    } else if (isInCart(p.id)) {
      addBtn.textContent = 'In Cart — View Cart';
      addBtn.addEventListener('click', () => window.location.href = 'cart.html');
    } else {
      addBtn.addEventListener('click', function () {
        const added = addToCart(p);
        if (added) {
          this.textContent = 'In Cart — View Cart';
          this.addEventListener('click', () => window.location.href = 'cart.html', { once: true });
        }
      });
    }
  }

  /* Fade in */
  document.querySelector('.product-layout')?.classList.add('animate-in');
}

/* ---- Gallery ---- */
function renderGallery(p) {
  const mainWrap = document.getElementById('gallery-main');
  const thumbsWrap = document.getElementById('gallery-thumbs');

  if (!mainWrap) return;

  const images = (p.images && p.images.length) ? p.images : [];
  const allImages = [...images];

  /* Pad to 4 thumbs */
  while (allImages.length < 4) allImages.push(null);

  /* Main image */
  if (images[0]) {
    mainWrap.innerHTML = `<img src="${images[0]}" alt="${p.brand} ${p.model}" id="main-img"
      onerror="this.parentElement.innerHTML=watchPlaceholder('${escAttr(p.brand)}','${escAttr(p.model)}')">`;
  } else {
    mainWrap.innerHTML = watchPlaceholder(p.brand, p.model);
  }

  /* Thumbnails */
  if (thumbsWrap) {
    thumbsWrap.innerHTML = allImages.slice(0, 4).map((src, i) => {
      if (src) {
        return `<div class="gallery-thumb${i === 0 ? ' active' : ''}" data-index="${i}">
          <img src="${src}" alt="${p.brand} ${p.model} view ${i + 1}"
            onerror="this.parentElement.innerHTML=thumbPlaceholder()">
        </div>`;
      }
      return `<div class="gallery-thumb" data-index="${i}">${thumbPlaceholder()}</div>`;
    }).join('');

    /* Thumb click */
    thumbsWrap.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
      thumb.addEventListener('click', function () {
        if (!allImages[i]) return;
        const mainImg = document.getElementById('main-img');
        if (mainImg) {
          mainImg.src = allImages[i];
        }
        thumbsWrap.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
      });
    });
  }
}

function watchPlaceholder(brand, model) {
  return `<div class="product-placeholder">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8">
      <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.5"/>
      <line x1="12" y1="3" x2="12" y2="6.5"/><line x1="12" y1="17.5" x2="12" y2="21"/>
      <line x1="3" y1="12" x2="6.5" y2="12"/><line x1="17.5" y1="12" x2="21" y2="12"/>
      <line x1="12" y1="12" x2="15" y2="9"/>
    </svg>
    <span>${brand || 'Bayne & Co'}</span>
  </div>`;
}

function thumbPlaceholder() {
  return `<div style="width:100%;height:100%;background:#161616;display:flex;align-items:center;justify-content:center;">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(184,160,98,0.2)" stroke-width="1.2">
      <circle cx="12" cy="12" r="9"/>
    </svg>
  </div>`;
}

function escAttr(str) {
  return String(str || '').replace(/'/g, '&#39;').replace(/"/g, '&quot;');
}

function setEl(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

/* ---- Not found ---- */
function showNotFound() {
  const layout = document.querySelector('.product-detail');
  if (layout) {
    layout.innerHTML = `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:80vh;gap:1.5rem;text-align:center;padding:2rem;">
        <p class="eyebrow">404</p>
        <h1 style="font-size:clamp(2rem,5vw,4rem);font-weight:300;">Watch Not Found</h1>
        <p style="max-width:38ch;">The piece you're looking for may have sold or been removed from our collection.</p>
        <a href="shop.html" class="btn btn-outline">Browse the Collection</a>
      </div>`;
  }
}
