/* ============================================================
   BAYNE & CO TIMEPIECES — checkout.js
   Stripe Checkout integration

   SETUP:
   1. Create a Stripe account at https://stripe.com
   2. Go to Developers → API Keys
   3. Copy your Publishable Key and paste it below
   4. For each product, add a Stripe Price ID in products.js
      OR create products via the Stripe Dashboard and reference them here
   5. Test with Stripe test keys first, then switch to live keys

   IMPORTANT: The publishable key is safe to expose in front-end code.
   Never put your SECRET key here.
   ============================================================ */

// Replace with your actual Stripe publishable key from stripe.com/dashboard
const STRIPE_PUBLISHABLE_KEY = 'pk_live_YOUR_KEY_HERE';

document.addEventListener('DOMContentLoaded', function () {

  const checkoutBtn = document.getElementById('btn-checkout');
  if (!checkoutBtn) return;

  checkoutBtn.addEventListener('click', async function () {
    const cart = getCart();

    if (!cart.length) {
      showToast('Your cart is empty.');
      return;
    }

    // Validate Stripe key is configured
    if (STRIPE_PUBLISHABLE_KEY === 'pk_live_YOUR_KEY_HERE' ||
        STRIPE_PUBLISHABLE_KEY === 'pk_test_YOUR_KEY_HERE') {
      alert('Stripe has not been configured yet.\n\nTo accept payments:\n1. Create an account at stripe.com\n2. Copy your publishable key\n3. Paste it into js/checkout.js\n\nFor now, contact us directly at scott@baynechrono.com to purchase.');
      return;
    }

    checkoutBtn.disabled = true;
    checkoutBtn.textContent = 'Redirecting...';

    try {
      const stripe = Stripe(STRIPE_PUBLISHABLE_KEY);

      /*
       * OPTION A — Stripe Payment Links (simplest, no server needed):
       * Create a Payment Link in your Stripe Dashboard for each product.
       * Then redirect directly to that link URL.
       *
       * OPTION B — Stripe Checkout with line items (shown below):
       * This requires a server endpoint to create a Checkout Session.
       * Since this is a static site, Option A is recommended.
       *
       * For a static site, use Stripe Payment Links:
       * Dashboard → Products → Add product → Create Payment Link
       * Then replace the redirect URL below with your payment link.
       */

      // For static-site deployments, redirect to a Stripe Payment Link
      // Replace this URL with your actual Stripe Payment Link for the cart total
      // or implement per-product Payment Links
      const singleItem = cart[0];

      // Build a mailto fallback for multi-item or unconfigured carts
      const itemsText = cart.map(i => `${i.brand} ${i.model} (Ref. ${i.reference}) — ${formatPrice(i.price)}`).join('\n');
      const totalText = formatPrice(getCartTotal());
      const subject = encodeURIComponent('Purchase Inquiry — Bayne & Co Timepieces');
      const body = encodeURIComponent(
        `Hello,\n\nI would like to purchase the following:\n\n${itemsText}\n\nTotal: ${totalText}\n\nPlease confirm availability and provide payment instructions.\n\nThank you.`
      );

      window.location.href = `mailto:scott@baynechrono.com?subject=${subject}&body=${body}`;

    } catch (err) {
      console.error('Checkout error:', err);
      checkoutBtn.disabled = false;
      checkoutBtn.textContent = 'Proceed to Checkout';
      showToast('Something went wrong. Please try again or contact us directly.');
    }
  });

});

/*
  ----------------------------------------------------------------
  STRIPE IMPLEMENTATION NOTES FOR DEVELOPER / SCOTT:
  ----------------------------------------------------------------

  This static site uses a mailto fallback until Stripe is configured.

  TO ENABLE FULL STRIPE CHECKOUT:

  Easiest approach (no server needed):
  1. In Stripe Dashboard, create a product for each watch
  2. Create a Payment Link for each product
  3. Store the Payment Link URL in products.js as `stripePaymentLink`
  4. Update checkout.js to redirect to `cart[0].stripePaymentLink`

  For multiple items, you'll need a backend (PHP, Node, etc.) to
  create a Stripe Checkout Session. GoDaddy's shared hosting
  supports PHP — a simple PHP endpoint can create the session.

  Sample PHP checkout session creator is provided in DEPLOY.md.
  ----------------------------------------------------------------
*/
