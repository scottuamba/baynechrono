# Bayne & Co Timepieces — Deployment Guide
## Deploying to GoDaddy Shared Hosting

---

## Prerequisites

- GoDaddy hosting account with cPanel access
- Stripe account (for payment processing) — create at [stripe.com](https://stripe.com)
- All files from this repository

---

## Step 1: Set Up Stripe

Before going live, you need a Stripe account to accept payments.

1. Go to [stripe.com](https://stripe.com) and create a free account
2. Complete account verification
3. Navigate to **Developers → API Keys** in the Stripe Dashboard
4. You'll see two keys:
   - **Publishable key** — starts with `pk_live_...` (safe to use in website code)
   - **Secret key** — starts with `sk_live_...` (never put this in website code)
5. Copy your **Publishable key**
6. Open `js/checkout.js` in a text editor
7. Replace `pk_live_YOUR_KEY_HERE` with your actual publishable key

**Test mode first:** Stripe also provides test keys starting with `pk_test_...`.
Use these for testing before switching to live keys. Test card: `4242 4242 4242 4242`.

---

## Step 2: Upload Files to GoDaddy

### Option A: cPanel File Manager (Recommended for beginners)

1. Log into your GoDaddy account at [godaddy.com](https://godaddy.com)
2. Go to **My Products → Web Hosting → Manage**
3. In cPanel, click **File Manager**
4. Navigate to the `public_html` folder
5. Delete or backup any existing GoDaddy template files
6. Click **Upload** and select all files from this project folder
7. Alternatively, compress the project folder to a `.zip` and upload, then extract

### Option B: FTP Client (Recommended for larger uploads)

1. In cPanel, go to **FTP Accounts** and note or create FTP credentials
2. Download [FileZilla](https://filezilla-project.org/) (free)
3. Connect using your GoDaddy FTP credentials:
   - Host: your domain (e.g., `ftp.baynechrono.com`)
   - Username/Password: from cPanel FTP Accounts
   - Port: 21
4. Upload all project files to `public_html/`

### File Structure in public_html

After upload, your `public_html` folder should look exactly like this:

```
public_html/
├── index.html          ← Homepage
├── shop.html
├── product.html
├── about.html
├── cart.html
├── checkout-success.html
├── privacy-policy.html
├── terms-and-conditions.html
├── css/
│   ├── main.css
│   ├── components.css
│   └── shop.css
├── js/
│   ├── products.js     ← Your inventory — edit this to add watches
│   ├── shop.js
│   ├── product.js
│   ├── cart.js
│   ├── checkout.js     ← Add your Stripe key here
│   └── main.js
└── images/
    ├── logo/
    │   ├── bayne-logo.svg
    │   └── favicon.svg
    └── watches/
        └── (your watch photos go here)
```

---

## Step 3: Add Watch Photos

Replace the placeholder SVG images with real photographs:

1. Photograph each watch (well-lit, plain background)
2. Recommended: **1200×1200px minimum**, JPEG or WebP format
3. Name each file to match what's in `products.js`
   - Example: `rolex-datejust-36-001.jpg`
4. Upload to `images/watches/`
5. Update the `images` field in `products.js` to use the new filename:
   ```javascript
   images: ["images/watches/rolex-datejust-36-001.jpg"],
   ```

**Multiple photos per watch:** List additional images in the array:
```javascript
images: [
  "images/watches/rolex-datejust-36-001.jpg",        // Main image
  "images/watches/rolex-datejust-36-001-back.jpg",   // Case back
  "images/watches/rolex-datejust-36-001-wrist.jpg",  // On wrist
],
```

---

## Step 4: Add New Watches to Your Inventory

Open `js/products.js` in any text editor (Notepad, TextEdit, etc.).

Find the last watch in the file (just before `];`) and add a new block:

```javascript
  {
    id: "brand-model-year-###",         // Unique ID — no spaces
    brand: "Rolex",
    model: "Submariner Date",
    reference: "126610LN",
    price: 13500,                        // Number only, no $ or commas
    condition: "Pre-Owned",              // "New", "Pre-Owned", or "Vintage"
    year: 2022,
    movement: "Automatic",               // "Automatic", "Manual Wind", or "Quartz"
    caseMaterial: "Oystersteel",
    caseSize: "41mm",
    bracelet: "Oyster Bracelet",
    crystal: "Sapphire",
    waterResistance: "300m",
    description: "Your description here...",
    authentication: "Box and papers present...",
    images: ["images/watches/your-photo.jpg"],
    featured: false,                     // true = shows on homepage
    inStock: true,                       // false = hides from shop (keeps data)
    slug: "brand-model-year-###"         // Same as id above
  },
```

Save the file. The new watch appears on the site immediately.

**To remove a sold watch:** Set `inStock: false` instead of deleting the block.
This keeps your records intact.

---

## Step 5: Stripe Payment Links (Easiest Checkout)

For a static site, the simplest Stripe setup uses **Payment Links**:

1. In Stripe Dashboard → **Products**, create a product for each watch
2. Set the price for that product
3. Click **Create Payment Link**
4. Copy the payment link URL (looks like `https://buy.stripe.com/...`)
5. Add it to each product in `products.js`:
   ```javascript
   stripePaymentLink: "https://buy.stripe.com/YOUR_LINK_HERE",
   ```
6. Update `js/checkout.js` to redirect to that link instead of the mailto fallback

---

## Step 6: Test Everything

Before going live:

- [ ] Open each page and verify it loads correctly
- [ ] Check mobile layout on your phone
- [ ] Test Add to Cart → cart badge updates
- [ ] Test cart page shows items with correct prices
- [ ] Test Stripe with test card `4242 4242 4242 4242`
- [ ] Verify `checkout-success.html` loads after payment
- [ ] Test all navigation links work
- [ ] Confirm your email appears in all contact links
- [ ] Check phone number `(510) 698-1911` shows in footer

---

## Step 7: Go Live

1. Switch Stripe from test mode to live mode in `js/checkout.js`
2. Change `pk_test_...` to `pk_live_...`
3. Upload the updated file to GoDaddy
4. Make a live test purchase (you can refund it from Stripe Dashboard)

---

## Updating the Site

To update any content:
- **Add/edit watches:** Edit `js/products.js` and re-upload
- **Update watch photos:** Replace files in `images/watches/` and re-upload
- **Edit contact info:** Search for `scott@baynechrono.com` across HTML files

---

## Support

Questions about the site? Contact your developer.
Questions about Stripe? [stripe.com/support](https://stripe.com/support)
Questions about GoDaddy? [godaddy.com/help](https://www.godaddy.com/help)
