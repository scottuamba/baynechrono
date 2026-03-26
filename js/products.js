/* ============================================================
   BAYNE & CO TIMEPIECES — products.js
   Product inventory data file

   HOW TO ADD A NEW WATCH:
   1. Copy one product block below (from the opening { to the closing },)
   2. Paste it at the end of the array, before the closing ];
   3. Fill in your watch details — every field is labelled
   4. Save the file
   5. The new watch will automatically appear on the shop page

   TIPS:
   - id and slug: use lowercase letters, numbers, and hyphens only
     e.g. "rolex-submariner-2024-003"
   - price: numbers only, no $ sign or commas  e.g. 9500
   - images: list of image filenames in images/watches/
     At least one image required; add up to 5
   - featured: set to true to show on the homepage (max 6)
   - inStock: set to false to hide from shop without deleting
   ============================================================ */

const products = [

  /* -------- 1. Rolex Datejust 36 -------- */
  {
    id: "rolex-datejust-36-001",
    brand: "Rolex",
    model: "Datejust 36",
    reference: "126200",
    price: 8500,
    condition: "Pre-Owned",
    year: 2019,
    movement: "Automatic",
    caseMaterial: "Oystersteel",
    caseSize: "36mm",
    bracelet: "Oyster Bracelet",
    crystal: "Sapphire",
    waterResistance: "100m",
    description: "A pristine example of the timeless Datejust in Oystersteel with a slate dial. Full set with original box and papers. Independently serviced in 2023 with fresh seals. Wrist presence is exceptional — the 36mm case wears beautifully on any wrist. This reference needs no introduction.",
    authentication: "Complete set: box, papers, hang tags, and chronocard. Serial number verified with Rolex production records. Authenticated by independent AWCI-certified watchmaker.",
    images: ["images/watches/rolex-datejust-36-001.svg"],
    featured: true,
    inStock: true,
    slug: "rolex-datejust-36-001"
  },

  /* -------- 2. Omega Speedmaster Professional -------- */
  {
    id: "omega-speedmaster-pro-002",
    brand: "Omega",
    model: "Speedmaster Professional Moonwatch",
    reference: "310.30.42.50.01.002",
    price: 6200,
    condition: "Pre-Owned",
    year: 2021,
    movement: "Manual Wind",
    caseMaterial: "Stainless Steel",
    caseSize: "42mm",
    bracelet: "Stainless Steel Bracelet",
    crystal: "Hesalite",
    waterResistance: "50m",
    description: "The watch worn to the moon, in exceptional lightly-used condition. The Co-Axial Master Chronometer calibre 3861 represents the pinnacle of Omega's movement development. Black lacquer dial with applied Omega logo. Hesalite crystal as intended by NASA specification. A true icon of human achievement.",
    authentication: "Box and papers present. Omega extract of the archives available. Case and bracelet show only minimal signs of wear consistent with light use. Calibre 3861 verified and timing within COSC specification.",
    images: ["images/watches/omega-speedmaster-pro-002.svg"],
    featured: true,
    inStock: true,
    slug: "omega-speedmaster-pro-002"
  },

  /* -------- 3. IWC Portugieser Automatic -------- */
  {
    id: "iwc-portugieser-auto-003",
    brand: "IWC",
    model: "Portugieser Automatic 40",
    reference: "IW358303",
    price: 7800,
    condition: "Pre-Owned",
    year: 2022,
    movement: "Automatic",
    caseMaterial: "Stainless Steel",
    caseSize: "40mm",
    bracelet: "Brown Alligator Strap",
    crystal: "Sapphire (front and back)",
    waterResistance: "30m",
    description: "The Portugieser in its most pure expression — 40mm stainless steel case, silver-white dial with classic railway-track minute scale, and leaf-shaped hands in rhodium-plated gold. Powered by IWC's in-house calibre 82100 with an impressive 7-day power reserve. Double sapphire crystal reveals the elaboré finish movement. Near-unworn condition.",
    authentication: "Complete set with box, papers, and IWC service card. Case shows no scratches. Calibre 82100 inspected and confirmed to factory specification. Original strap plus additional deployment clasp.",
    images: ["images/watches/iwc-portugieser-auto-003.svg"],
    featured: true,
    inStock: true,
    slug: "iwc-portugieser-auto-003"
  },

  /* -------- 4. Patek Philippe Calatrava -------- */
  {
    id: "patek-calatrava-ref5227-004",
    brand: "Patek Philippe",
    model: "Calatrava",
    reference: "5227G-001",
    price: 42000,
    condition: "Pre-Owned",
    year: 2018,
    movement: "Automatic",
    caseMaterial: "18k White Gold",
    caseSize: "39mm",
    bracelet: "Black Alligator Strap with Pin Buckle",
    crystal: "Sapphire",
    waterResistance: "30m",
    description: "The Calatrava in 18k white gold is the definitive dress watch — a philosophy made tangible. The 5227G features the Officer's case with a hinged exhibition back revealing Patek's calibre 324 SC, finished to the highest standard of hand-craftsmanship. The hobnail-patterned bezel and slate grey dial create a quietly authoritative presence. Very lightly worn.",
    authentication: "Complete set: Patek Philippe box, outer box, papers, certificate, and hang tags. Provenance documented from authorised dealer. Case and dial in near-mint condition. Calibre 324 SC running to specification.",
    images: ["images/watches/patek-calatrava-ref5227-004.svg"],
    featured: true,
    inStock: true,
    slug: "patek-calatrava-ref5227-004"
  },

  /* -------- 5. A. Lange & Söhne Saxonia Thin -------- */
  {
    id: "lange-saxonia-thin-005",
    brand: "A. Lange & Söhne",
    model: "Saxonia Thin",
    reference: "211.026",
    price: 18500,
    condition: "Pre-Owned",
    year: 2017,
    movement: "Manual Wind",
    caseMaterial: "18k White Gold",
    caseSize: "40mm",
    bracelet: "Brown Alligator Strap",
    crystal: "Sapphire (front and back)",
    waterResistance: "30m",
    description: "Dresden's finest — the Saxonia Thin embodies the Lange philosophy of horological restraint. The 211.026 in 18k white gold houses the hand-wound calibre L093.1, entirely manufactured in Glashütte to Lange's exacting standards. Three-quarter plate in untreated German silver, Glashütte ribbing, individually polished and bevelled components. The silver dial is sublimely minimal. This watch rewards long acquaintance.",
    authentication: "Box and papers complete. Lange certificate and extract available. Case retains original surface finish with only minor evidence of wear. Calibre L093.1 serviced by A. Lange & Söhne authorised service centre in 2023.",
    images: ["images/watches/lange-saxonia-thin-005.svg"],
    featured: false,
    inStock: true,
    slug: "lange-saxonia-thin-005"
  }

];

/* Do not edit below this line */
if (typeof module !== 'undefined' && module.exports) {
  module.exports = products;
}
