import bunkBedImg from '../assets/images/hero_bunk_bed_1793892668497.jpg';
import steelLockerImg from '../assets/images/product_steel_locker_1793892669123.jpg';
import woodenWardrobeImg from '../assets/images/product_wooden_wardrobe_1793892669319.jpg';
import bedroomHomeImg from '../assets/images/showcase_bedroom_home_1793892669741.jpg';
import officeWorkspaceImg from '../assets/images/showcase_office_workspace_1793892669832.jpg';

export type ProductCategory =
  | 'bunk-beds'
  | 'steel-lockers'
  | 'mattress'
  | 'office-tables'
  | 'office-chairs'
  | 'office-workstation'
  | 'office-furniture'
  | 'wardrobe'
  | 'beds'
  | 'king-beds'
  | 'queen-beds'
  | 'single-beds'
  | 'double-beds';

export interface ProductItem {
  id: string;
  title: string;
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  fallbackImage: string;
  alt: string;
  specs: string[];
  description?: string;
  tag?: string;
  price?: string;
  originalPrice?: string;
  minOrder?: string;
  inStock?: boolean;
}

export const SITE_IMAGES = {
  heroBunkBeds: '/assets/aistudio/image_49ef6ff0.png',
  heroBunkBedsFallback: bunkBedImg,
  catBunkBed: '/assets/bunk-bed-category.webp',
  catBunkBedFallback: bunkBedImg,
  catWardrobe: '/assets/wardrobe-category.webp',
  catWardrobeFallback: woodenWardrobeImg,
  catLockers: '/assets/lockers-category.webp',
  catLockersFallback: steelLockerImg,
  parallaxBg: 'https://nadfurniture.net/wp-content/uploads/2026/07/steel-furniture.webp',
  parallaxBgFallback: bunkBedImg,
  bestSellerThumb: 'https://nadfurniture.net/wp-content/uploads/2026/07/bunk-bed.webp',
  newArrivalsThumb: 'https://nadfurniture.net/wp-content/uploads/2026/07/2-2.webp',
  onSaleThumb: 'https://nadfurniture.net/wp-content/uploads/2026/08/3-4.webp',
  kingBed2: 'data:image/jpeg;base64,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',
  kingBed1: 'data:image/jpeg;base64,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',
  bedroomFallback: bedroomHomeImg,
  homeFurniture: 'https://nadfurniture.net/wp-content/uploads/2026/07/home-furniture.jpg',
  officeFurniture: 'https://nadfurniture.net/wp-content/uploads/2026/07/office-furniture.jpg',
  officeFallback: officeWorkspaceImg,
  whatsappIcon: 'https://nadfurniture.net/wp-content/uploads/2026/08/whatsapp-icon.png',
  subtlePattern: 'https://nadfurniture.net/wp-content/uploads/2026/08/subtle-pattern.png',
};

export const WHATSAPP_NUMBER = '971506316560';

export function buildWhatsAppUrl(productTitle: string, quantity = 1): string {
  const qtyText = quantity > 1 ? ' (Quantity: ' + quantity + ')' : '';
  const message = 'Hello, I would like to enquire about this product: ' + productTitle + qtyText;
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}

export const BUNK_BEDS: ProductItem[] = [
  {
    "id": "27-kg-heavy-duty-steel-bunk-bed",
    "title": "27 KG Heavy-Duty Steel Bunk Bed",
    "category": "bunk-beds",
    "categoryLabel": "Bunk Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/1.webp",
    "alt": "27 KG Heavy-Duty Steel Bunk Bed",
    "specs": [
      "Model:- NAD-HK1 ( Bunk Bed )",
      "Size: L 190 cm x W 90",
      "Weight:- 27 kg",
      "Country Origin:- UAE",
      "Item Includes:- Bed Only",
      "Color Available:- Grey, Silver , Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "metal-bunk-bed",
    "title": "Heavy-Duty Metal Bunk Bed - Sturdy Steel Frame",
    "category": "bunk-beds",
    "categoryLabel": "Bunk Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/2.webp",
    "alt": "Heavy-Duty Metal Bunk Bed - Sturdy Steel Frame",
    "specs": [
      "Model:- NAD-HK2",
      "Size: L 190 cm x W 90 x H 170",
      "Weight:- 28 kg",
      "Country Origin:- UAE",
      "Item Includes:- Bed Only",
      "Color Available:- Grey, Silver , Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "36-kg-heavy-duty-steel-bunk-bed",
    "title": "36 KG Heavy-Duty Steel Bunk Bed",
    "category": "bunk-beds",
    "categoryLabel": "Bunk Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/Bunk-Bed-with-Ladder.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/Bunk-Bed-with-Ladder.webp",
    "alt": "36 KG Heavy-Duty Steel Bunk Bed",
    "specs": [
      "Model:- NAD-HK2",
      "Size: L 190 cm x W 90",
      "Weight:- 36 kg",
      "Country Origin:- UAE",
      "Item Includes:- Bed Only",
      "Color Available:- Grey, Silver , Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-steel-bunk-bed",
    "title": "Heavy Duty Bunk Steel Bunk Bed",
    "category": "bunk-beds",
    "categoryLabel": "Bunk Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/3.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/3.webp",
    "alt": "Heavy Duty Bunk Steel Bunk Bed",
    "specs": [
      "Model: 74",
      "Product Type: Heavy Steel Bunk Bed",
      "Dimensions: 120 cm x 190 cm",
      "Weight: 74 kg",
      "Material: Steel Frame"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-steel-bunk-bed-26-kg-black",
    "title": "Heavy Duty Steel Bunk Bed – 26 KG (Black)",
    "category": "bunk-beds",
    "categoryLabel": "Bunk Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/bunk-bed-black.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/bunk-bed-black.webp",
    "alt": "Heavy Duty Steel Bunk Bed – 26 KG (Black)",
    "specs": [
      "Model:- NAD-999",
      "Size: L 190 cm x W 90 x H 170",
      "Weight:- 26 kg",
      "Country Origin:- UAE",
      "Item Includes:- Bed Only",
      "Color Available:- Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "steel-bunk-bed-with-wooden-headboard-footboard",
    "title": "Steel Bunk Bed with Wooden Headboard & Footboard",
    "category": "bunk-beds",
    "categoryLabel": "Bunk Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/10.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/10.webp",
    "alt": "Steel Bunk Bed with Wooden Headboard & Footboard",
    "specs": [
      "Product Type: Steel Bunk Bed with Wooden Headboard & Footboard",
      "Item No: 333",
      "Dimensions: 90 cm x 190 cm",
      "Weight: 60 kg",
      "Material: Heavy-Duty Steel Frame with Wood Accents"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const STEEL_LOCKERS: ProductItem[] = [
  {
    "id": "steel-side-table-bedside-nightstand-with-legs",
    "title": "Steel Side Table & Bedside Nightstand with Legs",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-1.webp",
    "alt": "Steel Side Table & Bedside Nightstand with Legs",
    "specs": [
      "Model: NAD-STLegs-50",
      "Size: 50x45x45 CM",
      "Item Type: Steel Side Table",
      "Color: Light Grey",
      "Storage Configuration: 1 Smooth-Gliding Drawer & 1 Lower Cabinet Door"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "4-drawer-metal-vertical-filing-cabinet",
    "title": "4 Drawer Metal Vertical Filing Cabinet",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/3-1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/3-1.webp",
    "alt": "4 Drawer Metal Vertical Filing Cabinet",
    "description": "Heavy-Duty 4-Drawer Metal Vertical Filing Cabinet\n\nKeep your business records, client archives, and confidential files systematically organized and secure with the NAD Furniture 4-Drawer Metal Vertical Filing Cabinet. Built specifically for fast-paced commercial environments, financial institutions, medical centers, and corporate offices across Dubai and the UAE, this high-capacity filing unit provides maximum storage efficiency in a compact vertical design.\n\nManufactured from high-grade cold-rolled steel treated with an anti-corrosion chemical wash, the cabinet is finished in a durable epoxy polyester powder coating that resists scratches, rust, and everyday office wear. Each of the deep drawers glides effortlessly on full-extension, heavy-duty ball-bearing slides, giving you smooth and easy access to standard lateral or hanging files. A single, high-security round cam lock secures the entire cabinet, protecting your sensitive documents and paperwork. Delivered fully assembled, it is ready for immediate deployment in your workspace.\n\nBuilt specifically for commercial environments, financial institutions, medical centers, and corporate offices across Dubai and the UAE, this high-capacity filing unit provides efficient document storage in a compact vertical design.\n\nKey Features\n- Heavy-Duty Weight Capacity: Engineered to support up to 40 kg per drawer, making it ideal for high-density document and folder archiving.\n- Smooth Ball-Bearing Glides: Full-extension, heavy-duty drawer slides ensure quiet, effortless opening and long-term mechanical reliability.\n- Central Lock Security: Features a central round cam lock with two keys that locks all four drawers simultaneously.\n- Corrosion & Scratch-Resistant Finish: Chemical-treated steel with electrostatic powder coating protects against humidity, scuffs, and color fading.\n- Factory Direct & Ready to Use: Delivered fully assembled for instant setup without requiring complicated DIY construction.\n- Versatile Color Options: Available in professional Grey, Beige, White, and Black finishes to blend into any office decor.",
    "specs": [
      "Model: NAD-24",
      "Size: 133.2x45x62 CM",
      "Item Type: Metal 4-Drawer Vertical Filing Cabinet",
      "Material: Heavy-Duty Cold-Rolled Steel",
      "Color Options: Grey, Beige, White & Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "2-door-steel-storage-wardrobe-cabinet-with-internal-safe-locker",
    "title": "2-Door Steel Storage Wardrobe Cabinet with Internal Safe Locker",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/4.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/4.webp",
    "alt": "2-Door Steel Storage Wardrobe Cabinet with Internal Safe Locker",
    "specs": [
      "Model: NAD-FC03",
      "Size: 185x90x50 CM",
      "Item Type: 2-Door Steel Wardrobe Cabinet with Internal Safe Locker",
      "Material: Heavy-Duty Alloy Steel / Metal",
      "Finish: Powder-Coated (Rust & Scratch-Resistant)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-metal-2-door-filing-storage-cabinet",
    "title": "Heavy-Duty Metal 2-Door Filing & Storage Cabinet",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/3.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/3.webp",
    "alt": "Heavy-Duty Metal 2-Door Filing & Storage Cabinet",
    "specs": [
      "Model: NAD-EF2O",
      "Size: 180x85x45 CM",
      "Item Type: Metal 2-Door Filing Cabinet",
      "Material: Heavy-Duty Cold-Rolled Steel",
      "Finish: Powder-Coated (Rust, Fade & Scratch-Resistant)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "metal-triplex-9-door-locker-cabinet-for-high-density-storage",
    "title": "Metal Triplex 9-Door Locker Cabinet for High-Density Storage",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/Metal-Triplex-9-Door-Locker-Cabinet.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/Metal-Triplex-9-Door-Locker-Cabinet.webp",
    "alt": "Metal Triplex 9-Door Locker Cabinet for High-Density Storage",
    "specs": [
      "Model: NAD- CC9T",
      "Size: 185x90x45 CM (1850x900x450 MM)",
      "Item Type: Metal Triplex 9-Door Locker Cabinet",
      "Finish: Powder-Coated (Rust & Scratch-Resistant)",
      "Color: Light Grey"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "metal-triplex-6-door-locker-cabinet-for-staff-accommodation",
    "title": "Metal Triplex 6-Door Locker Cabinet for Staff Accommodation",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/Metal-Triplex-6-Door-Locker-Cabinet.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/Metal-Triplex-6-Door-Locker-Cabinet.webp",
    "alt": "Metal Triplex 6-Door Locker Cabinet for Staff Accommodation",
    "specs": [
      "Model: NAD-CC6T",
      "Size: 185x90x45 CM (1850x900x450 MM)",
      "Item Type: Metal Triplex 6-Door Locker Cabinet",
      "Material: Heavy-Duty Cold-Rolled Steel",
      "Color: Light Grey"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "metal-duplex-4-door-locker-cabinet",
    "title": "Metal Duplex 4-Door Locker Cabinet",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/Metal-Duplex-4-Door-Locker-Cabinet-for-staff.png",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/Metal-Duplex-4-Door-Locker-Cabinet-for-staff.png",
    "alt": "Metal Duplex 4-Door Locker Cabinet",
    "specs": [
      "Model: NAD-CC4T",
      "Size: 185x90x45 CM",
      "Item Type: Metal Duplex 4-Door Locker Cabinet",
      "Material: Heavy-Duty Steel",
      "Finish: Powder-Coated (Rust & Scratch-Resistant)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "6-tier-metal-steel-locker-cabinet-for-commercial-staff-storage",
    "title": "6-Tier Metal Steel Locker Cabinet for Commercial & Staff Storage",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/1-1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/1-1.webp",
    "alt": "6-Tier Metal Steel Locker Cabinet for Commercial & Staff Storage",
    "specs": [
      "Model: NAD-F06H",
      "Size: 183x38x40 CM (1830x380x400 MM)",
      "Item Type: Metal Six Tier Locker Cabinet",
      "Material: Heavy-Duty Steel / Metal",
      "Finish: Powder-Coated (Rust & Scratch-Resistant)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "3-tier-steel-locker-cabinet-for-staff-accommodation",
    "title": "3-Tier Steel Locker Cabinet for Staff Accommodation",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/9-1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/9-1.webp",
    "alt": "3-Tier Steel Locker Cabinet for Staff Accommodation",
    "specs": [
      "Model: NAD-F03H",
      "Size: 180x40x45 CM",
      "Weight: 17 KG",
      "Item Type: Three Tier Steel Locker Cabinet",
      "Finish: Powder-Coated (Rust-Resistant & Easy to Maintain)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-metal-single-door-locker-with-internal-shelving",
    "title": "Heavy-Duty Metal Single-Door Locker with Internal Shelving",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/2-2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/2-2.webp",
    "alt": "Heavy-Duty Metal Single-Door Locker with Internal Shelving",
    "specs": [
      "Model: NAD-CC8T",
      "Size: 185x60x50 CM",
      "Item Type: Metal Single-Door Locker Cabinet",
      "Material: Heavy-Duty Cold-Rolled Steel",
      "Finish: Powder-Coated (Rust & Scratch-Resistant)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "metal-two-tier-locker-storage-solution",
    "title": "Metal Two Tier Locker - Storage Solution",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/two-tier-steel-locker.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/two-tier-steel-locker.webp",
    "alt": "Metal Two Tier Locker - Storage Solution",
    "specs": [
      "Brand: NAD",
      "Model: CC2T",
      "Size: 183x38x45",
      "Item Type: Metal Locker Cabinet",
      "Material: Heavy-Duty Steel / Metal"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "metal-one-tier-locker",
    "title": "METAL ONE TIER LOCKER - Storage Solution for Offices & Homes",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/01.png",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/01.png",
    "alt": "METAL ONE TIER LOCKER - Storage Solution for Offices & Homes",
    "specs": [
      "Model: NAD CC1T",
      "Material: Heavy-Duty Steel / Metal",
      "Finish: Powder-Coated (Rust-Resistant)",
      "Color: Grey",
      "Tiers: 1 Tier (Single Full-Length Compartment)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "4-tier-steel-locker-cabinet-for-staff-accommodation-hostels",
    "title": "4-Tier Steel Locker Cabinet for Staff Accommodation & Hostels",
    "category": "steel-lockers",
    "categoryLabel": "Steel Lockers & Cabinets",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/11.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/11.webp",
    "alt": "4-Tier Steel Locker Cabinet for Staff Accommodation & Hostels",
    "specs": [
      "Model: NAD-F04H",
      "Size: 180x40x45 CM",
      "Weight: 17 KG",
      "Item Type: Four Tier Steel Locker Cabinet",
      "Finish: Powder-Coated (Rust-Resistant & Easy to Maintain)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const MATTRESSES: ProductItem[] = [
  {
    "id": "high-density-single-medicated-mattress",
    "title": "High-Density Single Medicated Mattress",
    "category": "mattress",
    "categoryLabel": "Medical & Camp Mattresses",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/6.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/6.webp",
    "alt": "High-Density Single Medicated Mattress",
    "specs": [
      "Brand: Olympic",
      "Size: 190&#215;90 CM",
      "Item Type: High-Density Medicated Orthopedic Foam Mattress",
      "Thickness Options: Available from 6 CM to 25 CM",
      "Color: Off-White"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "semi-medicated-mattress-for-bulk",
    "title": "Semi-Medicated Mattress for Bulk",
    "category": "mattress",
    "categoryLabel": "Medical & Camp Mattresses",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/3-2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/3-2.webp",
    "alt": "Semi-Medicated Mattress for Bulk",
    "specs": [
      "Size: 190&#215;90 CM",
      "Item Type: High-Density Semi-Medicated Orthopedic Mattress",
      "Foam Core: High-Density Rebounded Polyurethane Foam (80D / 90D / 100+D)",
      "Thickness Options: Available from 6 CM to 25 CM (Customizable from 7 CM to 20 CM)",
      "Color: Off-White"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const OFFICE_TABLES: ProductItem[] = [
  {
    "id": "office-table-140x70-modern-office-desk",
    "title": "Office Table - 140×70 Modern Office Desk",
    "category": "office-tables",
    "categoryLabel": "Office Tables & Desks",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Untitled-design.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Untitled-design.webp",
    "alt": "Office Table - 140×70 Modern Office Desk",
    "specs": [
      "Product: NAD 6007 Office Desk",
      "Available Sizes: 120 × 60 × 75 cm | 140 × 70 × 75 cm",
      "Tabletop Material: Scratch-resistant laminated engineered wood",
      "Frame & Panels: Premium engineered wood construction",
      "Colour: Oak Grey + Khaki"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "office-desk-100x50cm-white-office-table-with-3-lockable-drawers",
    "title": "Office Desk 100×50cm – White Office Table with 3 Lockable Drawers",
    "category": "office-tables",
    "categoryLabel": "Office Tables & Desks",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-2.png",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-2.png",
    "alt": "Office Desk 100×50cm – White Office Table with 3 Lockable Drawers",
    "specs": [
      "Product: 6005 Office Desk",
      "Dimensions: 100 × 50 × 75 cm",
      "Tabletop Material: Scratch-resistant laminated engineered wood",
      "Frame & Panels: Premium engineered wood construction",
      "Colour Options: White / Walnut + White"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "office-desk-140x70cm-coffee-grey-office-table-with-3-lockable-drawers",
    "title": "Office Desk 140×70cm – Coffee & Grey Office Table with 3 Lockable Drawers",
    "category": "office-tables",
    "categoryLabel": "Office Tables & Desks",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-1.png",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-1.png",
    "alt": "Office Desk 140×70cm – Coffee & Grey Office Table with 3 Lockable Drawers",
    "specs": [
      "Product: NAD 5014 Office Desk",
      "Dimensions: 140 × 70 × 75 cm",
      "Tabletop Material: Scratch-resistant laminated engineered wood",
      "Frame & Panels: Premium engineered wood construction",
      "Colour: Coffee + Grey"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "wooden-office-desk-120cm-modern-workstation-with-3-drawers",
    "title": "Wooden Office Desk – 120cm Modern Workstation with 3 Drawers",
    "category": "office-tables",
    "categoryLabel": "Office Tables & Desks",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/2.png",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/2.png",
    "alt": "Wooden Office Desk – 120cm Modern Workstation with 3 Drawers",
    "specs": [
      "Product: NAD 5012 Office Desk",
      "Dimensions: 120 × 60 × 75 cm",
      "Tabletop Material: Scratch-resistant laminated engineered wood",
      "Frame & Panels: Premium engineered wood construction",
      "Colour: Coffee + Grey"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "wooden-office-desk-compact-100cm-workstation-with-3-drawers",
    "title": "Wooden Office Desk – Compact 100cm Workstation with 3 Drawers",
    "category": "office-tables",
    "categoryLabel": "Office Tables & Desks",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/2-1-9.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/2-1-9.webp",
    "alt": "Wooden Office Desk – Compact 100cm Workstation with 3 Drawers",
    "specs": [
      "Product: NAD 5010 Office Desk",
      "Dimensions: 100 × 50 × 75 cm",
      "Tabletop Material: Scratch-resistant laminated engineered wood",
      "Frame & Panels: High-quality engineered wood construction",
      "Colour: Oak + Khaki"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "wooden-office-desk-140x70cm",
    "title": "Wooden Office Desk 140×70cm – Modern Office Table with Drawers",
    "category": "office-tables",
    "categoryLabel": "Office Tables & Desks",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/3-4.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/3-4.webp",
    "alt": "Wooden Office Desk 140×70cm – Modern Office Table with Drawers",
    "specs": [
      "Product Details",
      "Product: Office Desk 140&#215;70 cm",
      "Dimensions: 140 × 70 × 75 cm",
      "Tabletop: Scratch-resistant laminated engineered wood",
      "Colour: Coffee + Grey",
      "Gross Weight: 48 kg"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const OFFICE_WORKSTATIONS: ProductItem[] = [
  {
    "id": "two-person-modern-office-workstation",
    "title": "Two-Person Modern Office Workstation",
    "category": "office-workstation",
    "categoryLabel": "Office Workstations",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-6.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-6.webp",
    "alt": "Two-Person Modern Office Workstation",
    "specs": [
      "Product Name: Two-Person Office Workstation",
      "Model: NAD 512-2",
      "Capacity: 2 Persons",
      "Overall Size: 120 × 50 × 110 cm",
      "Color: Cherry & White"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "four-person-office-workstation",
    "title": "Four-Person Office Workstation",
    "category": "office-workstation",
    "categoryLabel": "Office Workstations",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/2-1-6.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/2-1-6.webp",
    "alt": "Four-Person Office Workstation",
    "specs": [
      "Product Name: Four-Person Office Workstation",
      "Model: NAD 512-4",
      "Capacity: 4 Persons",
      "Overall Size: 240 × 100 × 110 cm",
      "Color: Beech & White"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "two-person-office-workstation",
    "title": "Two-Person Office Workstation",
    "category": "office-workstation",
    "categoryLabel": "Office Workstations",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-5.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-5.webp",
    "alt": "Two-Person Office Workstation",
    "specs": [
      "Product Name: Two-Person Office Workstation",
      "Model: NAD 512-2",
      "Capacity: 2 Persons",
      "Overall Size: 120 × 50 × 110 cm",
      "Color: White"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "1-person-office-workstation-with-screen-divider",
    "title": "1-Person Office Workstation with Screen Divider | Oak & Khaki",
    "category": "office-workstation",
    "categoryLabel": "Office Workstations",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/2-1-4.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/2-1-4.webp",
    "alt": "1-Person Office Workstation with Screen Divider | Oak & Khaki",
    "specs": [
      "Product Name: 1-Person Office Workstation",
      "Capacity: 1 Person",
      "Overall Size: 120 × 60 × 75 cm",
      "Screen Divider Size: 80 × 30 cm",
      "Color: Oak & Khaki"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const WARDROBES: ProductItem[] = [
  {
    "id": "3-door-wooden-wardrobe-with-top-drawers",
    "title": "3 Door Wooden Wardrobe with Top Drawers",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/7-1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/7-1.webp",
    "alt": "3 Door Wooden Wardrobe with Top Drawers",
    "specs": [
      "Model No: 7738",
      "Number of Doors: 3",
      "Base Material: Engineered Wood",
      "Product Length (Width): 150 cm",
      "Product Height: 210 cm"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "3-door-wooden-wardrobe",
    "title": "3 Door Wooden Wardrobe",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/10-2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/10-2.webp",
    "alt": "3 Door Wooden Wardrobe",
    "specs": [
      "Model: NAD-633",
      "Size: 120 x 50 x 190(cm)",
      "Material: Engineered Wood & Particle Board",
      "Weight: 95 kg",
      "Country of Origin: United Arab Emirates (UAE)"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "3-door-heavy-duty-wooden-wardrobe-with-drawer",
    "title": "3-Door Heavy Duty Wooden Wardrobe with Drawer",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/9.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/9.webp",
    "alt": "3-Door Heavy Duty Wooden Wardrobe with Drawer",
    "specs": [
      "Features:",
      "Dimensions: 150 cm (Width) x 55 cm (Depth) x 200 cm (Height)",
      "Material: High-Grade Engineered Wood",
      "Model: 7738",
      "Storage: Units3 Doors, Hanging Rod, Shelves, Built-in Drawers"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "two-door-wooden-wardrobe-with-mirror-drawers",
    "title": "Two-Door Wooden Wardrobe with Mirror & Drawers",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/3-2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/3-2.webp",
    "alt": "Two-Door Wooden Wardrobe with Mirror & Drawers",
    "specs": [
      "Key Features & Specifications",
      "Model / SKU: NAD-7728",
      "Dimensions: 200 cm (H) x 100 cm (W) x 55 cm (D)",
      "Weight: 81 kg (sturdy and durable build)",
      "Material: Particle Board & Engineered Wood",
      "Country of Origin: Made in UAE"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "two-door-multiuse-wooden-wardrobe",
    "title": "Two-Door Multiuse Wooden Wardrobe",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/4.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/4.webp",
    "alt": "Two-Door Multiuse Wooden Wardrobe",
    "specs": [
      "Key Features & Specifications",
      "Model: NAD-922",
      "Size: 200x100x50 (cm)",
      "Material: Engineered Wood & Particle Board",
      "Weight: 56 kg",
      "Country of Origin: Made in UAE"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "modern-two-door-wardrobe",
    "title": "Modern Two-Door Wardrobe",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/two-door-wardrobe-1.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/two-door-wardrobe-1.webp",
    "alt": "Modern Two-Door Wardrobe",
    "specs": [
      "Key Features & Specifications",
      "Model: NAD-622",
      "Size: 90x190x55",
      "Material: Quality Particle Board",
      "Weight: 75 kg (solid, stable construction)",
      "Country of Origin: Made in UAE"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "two-door-wardrobe-with-mirror",
    "title": "Two Door Wardrobe with Mirror",
    "category": "wardrobe",
    "categoryLabel": "Wardrobes",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/6.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/6.webp",
    "alt": "Two Door Wardrobe with Mirror",
    "specs": [
      "Product Type: Two-Door Wooden Wardrobe with Full-Length Mirror",
      "Dimensions: (D × W × H): 40 × 80 × 185 cm",
      "Material: Premium Engineered Wood",
      "Key Features: Built-in Full-Length Mirror, Lockable Double Doors, Spacious Bottom Storage Drawer, Smooth Metal Hardware, and Modern Elegant Design."
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const KING_BEDS: ProductItem[] = [
  {
    "id": "king-size-bed-180x200cm-grey",
    "title": "King Size Bed 180×200cm – Grey Panel Design | NAD-74180",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-grey.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-grey.webp",
    "alt": "King Size Bed 180×200cm – Grey Panel Design | NAD-74180",
    "specs": [
      "Model: NAD-74180",
      "Product Type: King Size Bed",
      "Size: 180 × 200 cm",
      "Weight: 90 kg",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-180x200cm-mahogany",
    "title": "King Size Bed 180×200cm – Mahogany Engineered Wood Bed with Storage Headboard",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-Mahogany.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-Mahogany.webp",
    "alt": "King Size Bed 180×200cm – Mahogany Engineered Wood Bed with Storage Headboard",
    "specs": [
      "Product Type: King Size Bed",
      "Model: NAD 706",
      "Bed Size: 180 × 200 cm",
      "Colour: Mahogany",
      "Material: Engineered Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-180x200cm-silver",
    "title": "King Size Bed 180×200cm – Silver Engineered Wood Bed",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed.webp",
    "alt": "King Size Bed 180×200cm – Silver Engineered Wood Bed",
    "specs": [
      "Product Type: King Size Bed",
      "Bed Size: 180 × 200 cm",
      "Model: NAD 706",
      "Colour: Silver",
      "Material: Engineered Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-180x200cm-white",
    "title": "King Size Bed 180×200cm – White Engineered Wood Bed with Storage Headboard",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-white.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-white.webp",
    "alt": "King Size Bed 180×200cm – White Engineered Wood Bed with Storage Headboard",
    "specs": [
      "Product Type: King Size Bed",
      "Model: NAD 706",
      "Bed Size: 180 × 200 cm",
      "Colour: White",
      "Material: Engineered Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-plain-headboard-white",
    "title": "King Size Bed 180×200cm with Plain Headboard – White",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-with-Plain-Headboard-White.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-with-Plain-Headboard-White.webp",
    "alt": "King Size Bed 180×200cm with Plain Headboard – White",
    "specs": [
      "Product: King Size Bed",
      "Model: 9180",
      "Bed Size: 180 × 200 cm",
      "Color: White",
      "Headboard: Plain Headboard"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-storage-headboard-fume",
    "title": "King Size Bed 180×200cm with Storage Headboard – Fume",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-with-Storage-Headboard-Fume.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-with-Storage-Headboard-Fume.webp",
    "alt": "King Size Bed 180×200cm with Storage Headboard – Fume",
    "specs": [
      "Product: King Size Bed",
      "Model: NAD 706",
      "Bed Size: 180 × 200 cm",
      "Color: Fume",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const QUEEN_BEDS: ProductItem[] = [
  {
    "id": "queen-size-bed-plain-headboard-mahogany",
    "title": "Queen Size Bed 160×200cm with Plain Headboard – Mahogany",
    "category": "queen-beds",
    "categoryLabel": "Queen Size Beds (160x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Bed-with-Plain-Headboard-Mahogany.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Bed-with-Plain-Headboard-Mahogany.webp",
    "alt": "Queen Size Bed 160×200cm with Plain Headboard – Mahogany",
    "specs": [
      "Product: Queen Size Bed",
      "Model: NAD-74160",
      "Bed Size: 160 × 200 cm",
      "Weight: 90 kg",
      "Country of Origin: UAE"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "queen-size-wooden-bed-storage-headboard",
    "title": "Queen Size Wooden Bed 160×200cm with Storage Headboard",
    "category": "queen-beds",
    "categoryLabel": "Queen Size Beds (160x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Wooden-Bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Wooden-Bed.webp",
    "alt": "Queen Size Wooden Bed 160×200cm with Storage Headboard",
    "specs": [
      "Product:Queen Size Bed",
      "Model: NAD-704",
      "Bed Size: 160 × 200 cm",
      "Weight: 85 kg",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const DOUBLE_BEDS: ProductItem[] = [
  {
    "id": "double-bed-decorative-headboard-ash",
    "title": "Double Bed 120×190cm with Decorative Headboard – Ash",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-Decorative-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-Decorative-Headboard.webp",
    "alt": "Double Bed 120×190cm with Decorative Headboard – Ash",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 1020",
      "Bed Size: 120 × 190 cm",
      "Color: Ash",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-panel-headboard-walnut",
    "title": "Double Bed 120×190cm with Panel Headboard – Walnut",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-with-Panel-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-with-Panel-Headboard.webp",
    "alt": "Double Bed 120×190cm with Panel Headboard – Walnut",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 608",
      "Bed Size: 120 × 190 cm",
      "Color: Walnut",
      "Headboard: Panel Headboard"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-plain-headboard-mahogany",
    "title": "Double Bed 120×190cm with Plain Headboard – Mahogany",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-120×190cm-with-Plain-Headboard-–-Mahogany.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-120×190cm-with-Plain-Headboard-–-Mahogany.webp",
    "alt": "Double Bed 120×190cm with Plain Headboard – Mahogany",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 74120",
      "Bed Size: 120 × 190 cm",
      "Weight: 65 kg",
      "Color: mahogany"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-storage-headboard-oak",
    "title": "Double Bed 120×190cm with Storage Headboard – Oak",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/double-bed-oak.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/double-bed-oak.webp",
    "alt": "Double Bed 120×190cm with Storage Headboard – Oak",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 720",
      "Bed Size: 120 × 190 cm",
      "Color: Oak / White/ Ash/ Fume/ Maple/ Mahogany/ Cherry",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-140x190-white",
    "title": "Double Bed 140×190cm with Panel Headboard – White",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-140×190cm-with-Panel-Headboard-White.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-140×190cm-with-Panel-Headboard-White.webp",
    "alt": "Double Bed 140×190cm with Panel Headboard – White",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 74140",
      "Bed Size: 140 × 190 cm",
      "Color: White",
      "Headboard: Square Panel Headboard"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const SINGLE_BEDS: ProductItem[] = [
  {
    "id": "heavy-duty-single-steel-folding-bed-in-green",
    "title": "Heavy-Duty Single Steel Folding Bed in Green",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-2.webp",
    "alt": "Heavy-Duty Single Steel Folding Bed in Green",
    "specs": [
      "Model: NAD-SFB-GRN",
      "Item Type: Single Steel Folding Bed",
      "Frame Material: Heavy-Duty Steel",
      "Base Type: Ventilated Metal Slats with Built-in Headboard",
      "Finish: Protective Powder-Coated Coating"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "steel-single-bed",
    "title": "Heavy-Duty Steel Single Bed",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/7.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/7.webp",
    "alt": "Heavy-Duty Steel Single Bed",
    "specs": [
      "Model:- HK1",
      "Size:- 90&#215;190 cm",
      "Weight:- 14kg",
      "Country Origin:- UAE",
      "Item Includes:- Bed Only",
      "Color Available:- Grey, Silver, Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-steel-single-bed",
    "title": "Heavy-Duty Steel Single Bed",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/single-steel-bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/single-steel-bed.webp",
    "alt": "Heavy-Duty Steel Single Bed",
    "specs": [
      "Model: NAD-40-2",
      "Weight: 18 kg",
      "Country Origin: UAE",
      "Item Includes: Bed Only",
      "Color Available: Grey, Silver, Black",
      "Warranty Period: 1 Year"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-decorative-headboard-ash",
    "title": "Single Bed 90×190cm with Decorative Headboard – Ash",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-Decorative-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-Decorative-Headboard.webp",
    "alt": "Single Bed 90×190cm with Decorative Headboard – Ash",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 1090",
      "Bed Size: 90 × 120 cm",
      "Color: Ash",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-decorative-headboard-white",
    "title": "Single Bed 90×190cm with Decorative Headboard – White",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Decorative-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Decorative-Headboard.webp",
    "alt": "Single Bed 90×190cm with Decorative Headboard – White",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 1090",
      "Bed Size: 90 × 190 cm",
      "Color: White",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-panel-headboard-silver",
    "title": "Single Bed 90×190cm with Panel Headboard – Silver",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Panel-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Panel-Headboard.webp",
    "alt": "Single Bed 90×190cm with Panel Headboard – Silver",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 7490",
      "Bed Size: 90 × 190 cm",
      "Color: Silver",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-storage-headboard-mahogany",
    "title": "Single Bed 90×190cm with Storage Headboard – Mahogany",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/single-bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/single-bed.webp",
    "alt": "Single Bed 90×190cm with Storage Headboard – Mahogany",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 808",
      "Bed Size: 90 × 190 cm",
      "Weight: 65 kg",
      "Color: Mahogany"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-storage-headboard-silver",
    "title": "Single Bed 90×190cm with Storage Headboard – Silver",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-with-Storage-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-with-Storage-Headboard.webp",
    "alt": "Single Bed 90×190cm with Storage Headboard – Silver",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 708",
      "Bed Size: 90 × 190 cm",
      "Weight: 65 kg",
      "Color: Silver"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const BEDROOM_BEDS: ProductItem[] = [
  {
    "id": "king-size-bed-180x200cm-grey",
    "title": "King Size Bed 180×200cm – Grey Panel Design | NAD-74180",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-grey.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-grey.webp",
    "alt": "King Size Bed 180×200cm – Grey Panel Design | NAD-74180",
    "specs": [
      "Model: NAD-74180",
      "Product Type: King Size Bed",
      "Size: 180 × 200 cm",
      "Weight: 90 kg",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-180x200cm-mahogany",
    "title": "King Size Bed 180×200cm – Mahogany Engineered Wood Bed with Storage Headboard",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-Mahogany.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-Mahogany.webp",
    "alt": "King Size Bed 180×200cm – Mahogany Engineered Wood Bed with Storage Headboard",
    "specs": [
      "Product Type: King Size Bed",
      "Model: NAD 706",
      "Bed Size: 180 × 200 cm",
      "Colour: Mahogany",
      "Material: Engineered Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-180x200cm-silver",
    "title": "King Size Bed 180×200cm – Silver Engineered Wood Bed",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed.webp",
    "alt": "King Size Bed 180×200cm – Silver Engineered Wood Bed",
    "specs": [
      "Product Type: King Size Bed",
      "Bed Size: 180 × 200 cm",
      "Model: NAD 706",
      "Colour: Silver",
      "Material: Engineered Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-180x200cm-white",
    "title": "King Size Bed 180×200cm – White Engineered Wood Bed with Storage Headboard",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-white.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/king-size-bed-white.webp",
    "alt": "King Size Bed 180×200cm – White Engineered Wood Bed with Storage Headboard",
    "specs": [
      "Product Type: King Size Bed",
      "Model: NAD 706",
      "Bed Size: 180 × 200 cm",
      "Colour: White",
      "Material: Engineered Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-plain-headboard-white",
    "title": "King Size Bed 180×200cm with Plain Headboard – White",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-with-Plain-Headboard-White.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-Bed-with-Plain-Headboard-White.webp",
    "alt": "King Size Bed 180×200cm with Plain Headboard – White",
    "specs": [
      "Product: King Size Bed",
      "Model: 9180",
      "Bed Size: 180 × 200 cm",
      "Color: White",
      "Headboard: Plain Headboard"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "king-size-bed-storage-headboard-fume",
    "title": "King Size Bed 180×200cm with Storage Headboard – Fume",
    "category": "king-beds",
    "categoryLabel": "King Size Beds (180x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-with-Storage-Headboard-Fume.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/King-Size-with-Storage-Headboard-Fume.webp",
    "alt": "King Size Bed 180×200cm with Storage Headboard – Fume",
    "specs": [
      "Product: King Size Bed",
      "Model: NAD 706",
      "Bed Size: 180 × 200 cm",
      "Color: Fume",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "queen-size-bed-plain-headboard-mahogany",
    "title": "Queen Size Bed 160×200cm with Plain Headboard – Mahogany",
    "category": "queen-beds",
    "categoryLabel": "Queen Size Beds (160x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Bed-with-Plain-Headboard-Mahogany.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Bed-with-Plain-Headboard-Mahogany.webp",
    "alt": "Queen Size Bed 160×200cm with Plain Headboard – Mahogany",
    "specs": [
      "Product: Queen Size Bed",
      "Model: NAD-74160",
      "Bed Size: 160 × 200 cm",
      "Weight: 90 kg",
      "Country of Origin: UAE"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "queen-size-wooden-bed-storage-headboard",
    "title": "Queen Size Wooden Bed 160×200cm with Storage Headboard",
    "category": "queen-beds",
    "categoryLabel": "Queen Size Beds (160x200)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Wooden-Bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Queen-Size-Wooden-Bed.webp",
    "alt": "Queen Size Wooden Bed 160×200cm with Storage Headboard",
    "specs": [
      "Product:Queen Size Bed",
      "Model: NAD-704",
      "Bed Size: 160 × 200 cm",
      "Weight: 85 kg",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-decorative-headboard-ash",
    "title": "Double Bed 120×190cm with Decorative Headboard – Ash",
    "category": "double-beds",
    "categoryLabel": "Double Beds (120x190 / 140x190)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-Decorative-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-Decorative-Headboard.webp",
    "alt": "Double Bed 120×190cm with Decorative Headboard – Ash",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 1020",
      "Bed Size: 120 × 190 cm",
      "Color: Ash",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-panel-headboard-walnut",
    "title": "Double Bed 120×190cm with Panel Headboard – Walnut",
    "category": "double-beds",
    "categoryLabel": "Double Beds (120x190 / 140x190)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-with-Panel-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-with-Panel-Headboard.webp",
    "alt": "Double Bed 120×190cm with Panel Headboard – Walnut",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 608",
      "Bed Size: 120 × 190 cm",
      "Color: Walnut",
      "Headboard: Panel Headboard"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-plain-headboard-mahogany",
    "title": "Double Bed 120×190cm with Plain Headboard – Mahogany",
    "category": "double-beds",
    "categoryLabel": "Double Beds (120x190 / 140x190)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-120×190cm-with-Plain-Headboard-–-Mahogany.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-120×190cm-with-Plain-Headboard-–-Mahogany.webp",
    "alt": "Double Bed 120×190cm with Plain Headboard – Mahogany",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 74120",
      "Bed Size: 120 × 190 cm",
      "Weight: 65 kg",
      "Color: mahogany"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-storage-headboard-oak",
    "title": "Double Bed 120×190cm with Storage Headboard – Oak",
    "category": "double-beds",
    "categoryLabel": "Double Beds (120x190 / 140x190)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/double-bed-oak.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/double-bed-oak.webp",
    "alt": "Double Bed 120×190cm with Storage Headboard – Oak",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 720",
      "Bed Size: 120 × 190 cm",
      "Color: Oak / White/ Ash/ Fume/ Maple/ Mahogany/ Cherry",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "double-bed-140x190-white",
    "title": "Double Bed 140×190cm with Panel Headboard – White",
    "category": "double-beds",
    "categoryLabel": "Double Beds (120x190 / 140x190)",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-140×190cm-with-Panel-Headboard-White.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Double-Bed-140×190cm-with-Panel-Headboard-White.webp",
    "alt": "Double Bed 140×190cm with Panel Headboard – White",
    "specs": [
      "Product: Double Bed",
      "Model: NAD 74140",
      "Bed Size: 140 × 190 cm",
      "Color: White",
      "Headboard: Square Panel Headboard"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-single-steel-folding-bed-in-green",
    "title": "Heavy-Duty Single Steel Folding Bed in Green",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/1-2.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/1-2.webp",
    "alt": "Heavy-Duty Single Steel Folding Bed in Green",
    "specs": [
      "Model: NAD-SFB-GRN",
      "Item Type: Single Steel Folding Bed",
      "Frame Material: Heavy-Duty Steel",
      "Base Type: Ventilated Metal Slats with Built-in Headboard",
      "Finish: Protective Powder-Coated Coating"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "steel-single-bed",
    "title": "Heavy-Duty Steel Single Bed",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/7.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/7.webp",
    "alt": "Heavy-Duty Steel Single Bed",
    "specs": [
      "Model:- HK1",
      "Size:- 90&#215;190 cm",
      "Weight:- 14kg",
      "Country Origin:- UAE",
      "Item Includes:- Bed Only",
      "Color Available:- Grey, Silver, Black"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "heavy-duty-steel-single-bed",
    "title": "Heavy-Duty Steel Single Bed",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/07/single-steel-bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/07/single-steel-bed.webp",
    "alt": "Heavy-Duty Steel Single Bed",
    "specs": [
      "Model: NAD-40-2",
      "Weight: 18 kg",
      "Country Origin: UAE",
      "Item Includes: Bed Only",
      "Color Available: Grey, Silver, Black",
      "Warranty Period: 1 Year"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-decorative-headboard-ash",
    "title": "Single Bed 90×190cm with Decorative Headboard – Ash",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-Decorative-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-Decorative-Headboard.webp",
    "alt": "Single Bed 90×190cm with Decorative Headboard – Ash",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 1090",
      "Bed Size: 90 × 120 cm",
      "Color: Ash",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-decorative-headboard-white",
    "title": "Single Bed 90×190cm with Decorative Headboard – White",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Decorative-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Decorative-Headboard.webp",
    "alt": "Single Bed 90×190cm with Decorative Headboard – White",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 1090",
      "Bed Size: 90 × 190 cm",
      "Color: White",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-panel-headboard-silver",
    "title": "Single Bed 90×190cm with Panel Headboard – Silver",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Panel-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-90×190cm-with-Panel-Headboard.webp",
    "alt": "Single Bed 90×190cm with Panel Headboard – Silver",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 7490",
      "Bed Size: 90 × 190 cm",
      "Color: Silver",
      "Material: Engineered Wood & Particle Wood"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-storage-headboard-mahogany",
    "title": "Single Bed 90×190cm with Storage Headboard – Mahogany",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/single-bed.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/single-bed.webp",
    "alt": "Single Bed 90×190cm with Storage Headboard – Mahogany",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 808",
      "Bed Size: 90 × 190 cm",
      "Weight: 65 kg",
      "Color: Mahogany"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  },
  {
    "id": "single-bed-storage-headboard-silver",
    "title": "Single Bed 90×190cm with Storage Headboard – Silver",
    "category": "single-beds",
    "categoryLabel": "Single Beds",
    "image": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-with-Storage-Headboard.webp",
    "fallbackImage": "https://nadfurniture.net/wp-content/uploads/2026/08/Single-Bed-with-Storage-Headboard.webp",
    "alt": "Single Bed 90×190cm with Storage Headboard – Silver",
    "specs": [
      "Product: Single Bed",
      "Model: NAD 708",
      "Bed Size: 90 × 190 cm",
      "Weight: 65 kg",
      "Color: Silver"
    ],
    "price": "Wholesale Quote on Request",
    "minOrder": "Project / Wholesale Supply",
    "inStock": true
  }
];

export const ALL_PRODUCTS: ProductItem[] = [
  ...BUNK_BEDS,
  ...STEEL_LOCKERS,
  ...MATTRESSES,
  ...OFFICE_TABLES,
  ...OFFICE_WORKSTATIONS,
  ...WARDROBES,
  ...BEDROOM_BEDS,
];

export const UAE_LOCATIONS = [
  'Dubai',
  'Abu Dhabi',
  'Sharjah',
  'Ajman',
  'Ras Al Khaimah',
  'Fujairah',
  'Umm Al Quwain',
  'Al Ain',
  'Other',
];
