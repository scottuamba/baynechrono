/* ============================================================
   BAYNE & CO TIMEPIECES — cart.js
   localStorage cart management, cart badge, toast
   ============================================================ */

const CART_KEY = 'bayneCart';

/* ---- Cart data helpers ---- */

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    showToast(`${product.brand} ${product.model} is already in your cart.`);
    return false;
  }
  cart.push({
    id: product.id,
    brand: product.brand,
    model: product.model,
    reference: product.reference,
    price: product.price,
    images: product.images,
    slug: product.slug,
    qty: 1
  });
  saveCart(cart);
  showToast(`${product.brand} ${product.model} added to cart.`);
  return true;
}

function removeFromCart(id) {
  const cart = getCart().filter(item => item.id !== id);
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function isInCart(id) {
  return getCart().some(item => item.id === id);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price, 0);
}

/* ---- Cart badge ---- */

function updateCartBadge() {
  const count = getCart().length;
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('visible', count > 0);
  });
}

/* ---- Toast ---- */

function showToast(message) {
  let toast = document.getElementById('cart-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ---- Format price ---- */

function formatPrice(price) {
  return '$' + price.toLocaleString('en-US');
}

/* ---- Init badge on every page ---- */
document.addEventListener('DOMContentLoaded', updateCartBadge);
