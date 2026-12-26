import React, { useState, useRef, useEffect } from 'react';
import { BrowserRouter, useLocation, useNavigate } from 'react-router-dom';
import {
  Warehouse,
  Truck,
  Boxes,
  LifeBuoy,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Building2,
  Wrench,
  Users,
  Landmark,
  HardHat,
  Building,
  Play,
} from 'lucide-react';
import {
  SITE_IMAGES,
  ProductItem,
  ProductCategory,
  WHATSAPP_NUMBER,
} from './data/catalog';
import { ProductCard } from './components/ProductCard';
import { BulkQuoteModal } from './components/BulkQuoteModal';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { OwnerControlBar } from './components/OwnerControlBar';
import { OwnerPortalModal } from './components/OwnerPortalModal';
import { ProductEditorModal } from './components/ProductEditorModal';
import { OwnerCatalogManagerModal } from './components/OwnerCatalogManagerModal';
import { EditableSitePage } from './components/EditableSitePage';
import { EditableAboutPage } from './components/EditableAboutPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { SeoCategoryPage, SeoCategoryConfig } from './components/SeoCategoryPage';

type FilterTab = 'all' | ProductCategory | 'sofas' | 'safe-box' | 'home-living';

const SEO_CATEGORY_PAGES: Record<string, SeoCategoryConfig> = {
  "/steel-bunk-beds-uae": {
    "slug": "steel-bunk-beds-uae",
    "title": "Steel Bunk Beds UAE | NAD Furniture",
    "h1": "Steel Bunk Beds Supplier in UAE",
    "description": "NAD Furniture supplies heavy-duty steel bunk beds for staff accommodation, labour camps, hostels and bulk projects across Dubai and the UAE.",
    "intro": "NAD Furniture supplies durable steel and metal bunk beds for staff accommodation, labour camps, hostels and commercial projects. Explore available models, sizes and specifications, then request a wholesale quotation for delivery across the UAE.",
    "sections": [
      { "heading": "Steel Bunk Beds for Staff Accommodation and Labour Camps", "body": "Steel bunk beds help accommodation operators make practical use of shared rooms where floor space and sleeping capacity both matter. NAD Furniture lists heavy-duty bunk bed models for staff accommodation, labour camps, hostels and other shared spaces. Buyers can compare the available models and request quantities for UAE projects." },
      { "heading": "Bunk Bed Sizes, Frame Weights and Colours", "body": "Listed models include 190 x 90 cm sleeping dimensions, with model weights shown at 27 kg, 28 kg and 36 kg. Grey, silver and black finishes are listed for selected models. Specifications vary by product, so confirm the exact dimensions, frame weight, colour and included items on the individual product before ordering." },
      { "heading": "Bulk Steel Bunk Bed Supply Across Dubai and the UAE", "body": "For bulk orders, share the required quantity, preferred model, delivery location and project timeline when requesting a quotation. This helps the team confirm model availability and provide the relevant product specifications for staff housing, hostels and commercial accommodation projects." }
    ],
    "faqs": [
      { "question": "What sizes are available for NAD steel bunk beds?", "answer": "Listed models include 190 x 90 cm sleeping dimensions. Other models may have different dimensions, so check the individual product specification before ordering." },
      { "question": "What are the listed bunk bed frame weights?", "answer": "The current catalogue lists several model weights, including 26 kg, 27 kg, 28 kg and 36 kg. Other listed models differ. Confirm the exact model and weight with the team." },
      { "question": "Can I request a bulk quotation for staff accommodation?", "answer": "Yes. Share the model, quantity, delivery location and required timeline through the quotation or WhatsApp enquiry option. Availability and delivery details will be confirmed for your project." },
      { "question": "Do bunk beds come in different colours?", "answer": "Grey, silver and black are listed for selected models. Colour availability depends on the chosen model and should be confirmed before placing an order." }
    ],
    "categories": [
      "bunk-beds"
    ]
  },
  "/steel-lockers-uae": {
    "slug": "steel-lockers-uae",
    "title": "Steel Lockers UAE | NAD Furniture",
    "h1": "Steel Lockers & Metal Storage Cabinets in UAE",
    "description": "NAD Furniture supplies steel lockers and metal storage cabinets for offices, staff accommodation and commercial facilities across the UAE.",
    "intro": "Find practical steel lockers and metal storage cabinets for staff facilities, workplaces and commercial environments. NAD Furniture offers a range of storage and filing solutions for bulk and project requirements across Dubai and the UAE.",
    "sections": [
      { "heading": "Steel Lockers for Offices, Staff Accommodation and Schools", "body": "Steel lockers provide individual storage for uniforms, bags, personal belongings and workplace items. NAD Furniture lists metal locker cabinets and filing storage for offices, staff accommodation, hostels and commercial facilities. Selected locker models are also suitable for school, gym and shared changing-area storage; confirm the intended use and model specifications before ordering." },
      { "heading": "Locker Configurations and Product Specifications", "body": "The catalogue includes multi-compartment locker configurations such as 4-door, 6-door and 9-door models, as well as steel storage cabinets and metal filing cabinets. Dimensions, locking arrangements, ventilation features and finishes vary by model. Review the individual product specifications to select a configuration that fits the available room space and number of users." },
      { "heading": "Bulk Steel Locker Supply in Dubai and the UAE", "body": "For project quotations, provide the required number of users, preferred locker configuration, approximate room dimensions and delivery location. NAD Furniture can then help identify relevant listed models and confirm availability and current specifications for your office, staff accommodation or institutional requirement." }
    ],
    "faqs": [
      { "question": "Which steel locker configurations are listed?", "answer": "The catalogue includes selected 4-door, 6-door and 9-door locker cabinets, along with other steel storage and filing cabinets. Confirm the exact model and configuration before ordering." },
      { "question": "What dimensions are available for steel lockers?", "answer": "Several listed multi-door locker models show dimensions around 185 x 90 x 45 cm. Dimensions vary by product, so use the selected product's specification as the final reference." },
      { "question": "What material are NAD steel lockers made from?", "answer": "Product specifications identify heavy-duty steel or cold-rolled steel on selected models. Materials and finishes vary by item and should be checked on the individual product page." },
      { "question": "Can I order lockers for an office or staff accommodation project?", "answer": "You can request a bulk quotation by sharing the required configuration, quantity, delivery location and project timeline. The team can confirm model availability and specifications." }
    ],
    "categories": [
      "steel-lockers"
    ]
  },
  "/mattresses-uae": {
    "slug": "mattresses-uae",
    "title": "Mattresses UAE | NAD Furniture",
    "h1": "Mattresses for Staff Accommodation in UAE",
    "description": "Explore single and semi-medicated mattresses from NAD Furniture for staff accommodation, hostels and bulk supply requirements across the UAE.",
    "intro": "NAD Furniture supplies mattress options for staff accommodation, hostels and institutional requirements. Review the available product details and contact our team for bulk quantities and UAE project quotations.",
    "categories": [
      "mattress"
    ]
  },
  "/beds-uae": {
    "slug": "beds-uae",
    "title": "Double Beds UAE | King Size & Queen Size Beds | NAD Furniture",
    "h1": "Double Beds",
    "description": "Explore all King Size Beds (180x200) and Queen Size Beds (160x200) from NAD Furniture in the UAE, with product details and bulk enquiry options.",
    "intro": "Browse all available King Size Beds and Queen Size Beds from NAD Furniture. Explore product designs and specifications, and contact our team for bulk orders across the UAE.",
    "categories": ["king-beds", "queen-beds"]
  },
  "/king-size-beds-uae": {
    "slug": "king-size-beds-uae",
    "title": "King Size Beds UAE | NAD Furniture",
    "h1": "King Size Beds",
    "description": "Browse King Size Beds from NAD Furniture with product details and bulk enquiry options across the UAE.",
    "intro": "Explore King Size Beds from NAD Furniture. Review available products and specifications, and contact our team for bulk orders across the UAE.",
    "categories": ["king-beds"]
  },
  "/queen-size-beds-160x200-uae": {
    "slug": "queen-size-beds-160x200-uae",
    "title": "Queen Size Beds (160x200) UAE | NAD Furniture",
    "h1": "Queen Size Beds (160x200)",
    "description": "Browse Queen Size Beds (160x200) from NAD Furniture with product details and bulk enquiry options across the UAE.",
    "intro": "Explore Queen Size Beds (160x200) from NAD Furniture. Review available products and specifications, and contact our team for bulk orders across the UAE.",
    "categories": ["queen-beds"]
  },
  "/office-furniture-uae": {
    "slug": "office-furniture-uae",
    "title": "Office & Home Desks UAE | Office Desks, Workstations & Gaming Tables | NAD Furniture",
    "h1": "Office & Home Desks",
    "description": "Explore office desks, workstations, office tables and gaming tables from NAD Furniture for home and commercial workspaces across the UAE.",
    "intro": "Browse Office Desk products including office table models, followed by Workstations and Gaming Tables.",
    "categories": ["office-tables", "office-workstation"],
    "subcategorySections": [
      { "href": "#office-desk", "label": "Office Desk", "category": "office-tables", "group": "office-desk" },
      { "href": "#workstations", "label": "Workstations", "category": "office-workstation", "group": "workstations" },
      { "href": "#gaming-tables", "label": "Gaming Tables", "category": "office-tables", "group": "gaming-tables" }
    ]
  },
  "/wardrobes-uae": {
    "slug": "wardrobes-uae",
    "title": "Wardrobes UAE | NAD Furniture",
    "h1": "Wardrobes & Bedroom Storage in UAE",
    "description": "Explore wooden wardrobes and bedroom storage solutions from NAD Furniture, with options for homes and bulk furnishing projects across the UAE.",
    "intro": "Browse wardrobe and bedroom storage options for homes, staff accommodation and furnishing projects. Contact NAD Furniture for available models, specifications and bulk quotations across the UAE.",
    "categories": [
      "wardrobe"
    ]
  },
};


Object.assign(SEO_CATEGORY_PAGES, {
  "/sofas-uae": {
    slug: "sofas-uae", title: "Sofas UAE | NAD Furniture", h1: "Sofas",
    description: "Explore sofa options from NAD Furniture for homes and furnishing projects across the UAE.",
    intro: "Browse sofa options and contact NAD Furniture for product details, availability and bulk quotations.",
    categories: ["sofas"]
  },
  "/safe-boxes-uae": {
    slug: "safe-boxes-uae", title: "Safe Boxes UAE | NAD Furniture", h1: "Safe Box",
    description: "Explore safe boxes and secure storage solutions from NAD Furniture in the UAE.",
    intro: "Find safe box options for offices and commercial spaces. Contact NAD Furniture to confirm available models and specifications.",
    categories: ["safe-box"]
  },
  "/home-living-uae": {
    slug: "home-living-uae", title: "Home & Living UAE | NAD Furniture", h1: "Home & Living",
    description: "Explore home and living furniture from NAD Furniture across the UAE.",
    intro: "Browse home and living furniture options and contact NAD Furniture for availability and bulk enquiries.",
    categories: ["home-living"]
  },
  "/office-chairs-uae": {
    slug: "office-chairs-uae", title: "Office Chairs UAE | NAD Furniture", h1: "Office Chairs",
    description: "Explore office chairs from NAD Furniture for workplaces and commercial projects across the UAE.",
    intro: "Browse office chair options and contact NAD Furniture for product details, availability and bulk quotations.",
    categories: ["office-chairs"]
  },
  "/general-office-furniture-uae": {
    slug: "general-office-furniture-uae", title: "General Office Furniture UAE | NAD Furniture", h1: "General Office Furniture",
    description: "Explore general office furniture from NAD Furniture for commercial workplaces across the UAE.",
    intro: "Browse general office furniture and contact NAD Furniture for product details, availability and project quotations.",
    categories: ["office-furniture"]
  },
  "/single-beds-uae": {
    slug: "single-beds-uae", title: "Single Beds UAE | NAD Furniture", h1: "Single Beds",
    description: "Explore single beds from NAD Furniture for homes, staff accommodation and bulk projects across the UAE.",
    intro: "Browse single bed options and contact NAD Furniture for product details, availability and bulk quotations.",
    categories: ["single-beds"]
  }
});


const NadBrandMark: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({
  className = '',
  size = 'md',
}) => {
  const [imgError, setImgError] = useState(false);
  const heightClass =
    size === 'sm' ? 'h-7' : size === 'lg' ? 'h-11 sm:h-12' : 'h-8 sm:h-9';

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      {!imgError ? (
        <img
          src="/assets/nad-logo-clean.png"
          alt="NAD Furniture"
          className={`${heightClass} w-auto object-contain`}
          loading="eager"
          decoding="async"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="inline-flex items-center gap-2">
          <span
            className="text-[32px] font-black uppercase text-[#c2171a] leading-none tracking-[-0.02em]"
            style={{ fontFamily: "'Anton', 'Impact', 'Arial Black', sans-serif" }}
          >
            NAD
          </span>
          <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-white border-l-2 border-[#c2171a] pl-2 leading-none">
            Furniture
          </span>
        </span>
      )}
    </span>
  );
};

function MainAppContent() {
  const { products, openLoginModal } = useCatalog();
  const location = useLocation();
  const navigate = useNavigate();
  // Normalize trailing slashes so direct visits to /about/ etc. select the
  // correct page on the first render (not only after a client-side effect).
  const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
  const getViewFromPath = (path: string): 'home' | 'about' | 'projects' | 'manufacturing' | 'services' => {
    if (path === '/about') return 'about';
    if (path === '/projects') return 'projects';
    if (path === '/manufacturing' || path === '/career') return 'manufacturing';
    if (path === '/services') return 'services';
    return 'home';
  };
  const [currentView, setCurrentView] = useState<'home' | 'about' | 'projects' | 'manufacturing' | 'services'>(() => getViewFromPath(normalizedPath));
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const productId = new URLSearchParams(location.search).get('product');
  const detailProduct = products.find((item) => item.id === productId) || null;
  const categoryPage = SEO_CATEGORY_PAGES[normalizedPath] || null;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopFurnitureMenuOpen, setDesktopFurnitureMenuOpen] = useState(false);
  const [emailOptionsOpen, setEmailOptionsOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
const openEmailOptions = () => {
  setEmailOptionsOpen(true);
};
 useEffect(() => {
  setCurrentView(getViewFromPath(normalizedPath));

  if (normalizedPath === '/quote') {
    setQuoteModalOpen(true);
  } else {
    setQuoteModalOpen(false);
  }
}, [normalizedPath]);
  const toggleVideoPlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  };

  const openBulkQuote = (productTitle = '') => {
    setQuoteProduct(productTitle);
    setQuoteModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleQuoteClick = () => {
  navigate('/quote');
  setMobileMenuOpen(false);
  };

  const handleCategorySelect = (category: FilterTab) => {
    setMobileMenuOpen(false);
    setDesktopFurnitureMenuOpen(false);
    const categoryRoutes: Partial<Record<FilterTab, string>> = {
      'steel-lockers': '/steel-lockers-uae/',
      'sofas': '/sofas-uae/',
      'safe-box': '/safe-boxes-uae/',
      'home-living': '/home-living-uae/',
      'mattress': '/mattresses-uae/',
      'office-chairs': '/office-chairs-uae/',
      'wardrobe': '/wardrobes-uae/',
      'single-beds': '/single-beds-uae/',
      'office-furniture': '/general-office-furniture-uae/',
      'bunk-beds': '/steel-bunk-beds-uae/',
      'beds': '/beds-uae/',
      'office-desks': '/office-furniture-uae/',
    };
    const categoryRoute = categoryRoutes[category];
    if (categoryRoute) {
      navigate(categoryRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (category === 'office-desks') {
      navigate('/office-furniture-uae/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    // When a visitor selects another category while on an SEO category page,
    // return to the homepage catalogue before applying that category filter.
    if (categoryPage || currentView !== 'home') {
      navigate('/');
      setCurrentView('home');
    }
    setActiveFilter(category);
    window.setTimeout(() => {
      const el = document.getElementById('featured-items');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, categoryPage || currentView !== 'home' ? 120 : 0);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

 const handleAboutUsClick = () => {
  navigate('/about');
  setCurrentView('about');
  setMobileMenuOpen(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

   const handleProjectGalleryClick = () => {
    navigate('/projects');
    setCurrentView('projects');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleManufacturingClick = () => {
    navigate('/manufacturing');
    setCurrentView('manufacturing');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServicesClick = () => {
    navigate('/services');
    setCurrentView('services');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = () => {
  navigate('/');
  setCurrentView('home');
  setMobileMenuOpen(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

  // Build category sections and filters from the products currently in the catalog.
  // This means newly-added categories (for example Chairs) appear automatically.
  const categoryGroups = Array.from(
    products.reduce((groups, product) => {
      const key = String(product.category || 'other');
      const current = groups.get(key) || {
        id: key,
        label: key === 'single-beds' ? 'Single Beds' : (product.categoryLabel || key.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())),
        products: [],
      };
      current.products.push(product);
      if (!current.label && product.categoryLabel) current.label = product.categoryLabel;
      groups.set(key, current);
      return groups;
    }, new Map<string, { id: string; label: string; products: ProductItem[] }>()).values()
  );

  // Merge King Size and Queen Size into one Double Beds section on the home page.
  // Keep every product and its original category intact; only group them for display.
  const homeCategoryGroups = [
    ...categoryGroups.filter((group) => !['king-beds', 'queen-beds'].includes(group.id)),
    {
      id: 'beds',
      label: 'Double Beds',
      products: categoryGroups
        .filter((group) => ['king-beds', 'queen-beds'].includes(group.id))
        .flatMap((group) => group.products),
    },
  ].filter((group) => group.id !== 'beds' || group.products.length > 0);

  // Keep the main Double Beds category visible; its five former products now belong to Single Beds.
  const categoryTabs = [
    ...categoryGroups
      .filter((group) => !['king-beds', 'queen-beds', 'office-tables', 'office-workstation'].includes(group.id))
      .map((group) => ({
        id: group.id as FilterTab,
        label: group.label,
      })),
    { id: 'beds' as FilterTab, label: 'Double Beds' },
    { id: 'office-desks' as FilterTab, label: 'Office & Home Desks' },
  ];

  // Keep the top Furniture Categories menu in sync with the category filters shown below.
  const furnitureCategoryLinks: { id: FilterTab; label: string }[] = [
    { id: 'steel-lockers', label: 'Steel Lockers & Cabinets' },
    { id: 'sofas', label: 'Sofas' },
    { id: 'safe-box', label: 'Safe Box' },
    { id: 'home-living', label: 'Home & Living' },
    { id: 'mattress', label: 'Medical & Camp Mattresses' },
    { id: 'office-chairs', label: 'Office Chairs' },
    { id: 'wardrobe', label: 'Wardrobes' },
    { id: 'single-beds', label: 'Single Beds' },
    { id: 'office-furniture', label: 'General Office Furniture' },
    { id: 'bunk-beds', label: 'Bunk Beds' },
    { id: 'beds', label: 'Double Beds' },
    { id: 'office-desks', label: 'Office & Home Desks' },
  ];

  // Furniture menu is built only from categories and product images already present in the live catalogue.
  const furnitureMenuGroups = [
    {
      title: 'Staff & Accommodation',
      items: [
        { label: 'Bunk Beds', category: 'bunk-beds' as FilterTab },
        { label: 'Medical & Camp Mattresses', category: 'mattress' as FilterTab },
        { label: 'Steel Lockers & Cabinets', category: 'steel-lockers' as FilterTab },
      ],
    },
    {
      title: 'Office Furniture',
      items: [
        { label: 'Office Tables & Desks', category: 'office-tables' as FilterTab },
        { label: 'Office Workstations', category: 'office-workstation' as FilterTab },
      ],
    },
    {
      title: 'Bedroom Furniture',
      items: [
        { label: 'Single Beds', category: 'single-beds' as FilterTab },
        { label: 'Double Beds', category: 'beds' as FilterTab },
        { label: 'Wardrobes', category: 'wardrobe' as FilterTab },
      ],
    },
  ];
  const furnitureMenuImages: Record<string, string> = {
    'Staff & Accommodation': products.find((item) => item.category === 'bunk-beds')?.image || SITE_IMAGES.catBunkBed,
    'Office Furniture': products.find((item) => item.category === 'office-tables')?.image || SITE_IMAGES.officeFurniture,
    'Bedroom Furniture': products.find((item) => item.category === 'single-beds')?.image || SITE_IMAGES.kingBed1,
  };

  const filteredProducts = activeFilter === 'all'
    ? products
    : products.filter((item) => {
        if (activeFilter === 'beds') {
          return ['king-beds', 'queen-beds'].includes(item.category);
        }
        if (activeFilter === 'office-desks') {
          return ['office-tables', 'office-workstation'].includes(item.category);
        }
        if (activeFilter === 'office-furniture') {
          const isGamingTable = /gaming|game table/i.test(item.title + ' ' + item.id);
          return ['office-tables', 'office-chairs', 'office-workstation', 'office-furniture'].includes(item.category) && !isGamingTable;
        }
        return item.category === activeFilter;
      });

 return (
  <>
    {emailOptionsOpen && (
      <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 p-4">
        <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-2xl">
          <div className="mb-4 text-lg font-bold text-gray-900">
            Choose Email Service
          </div>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=info%40nad.furniture"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 block rounded-lg bg-red-600 px-4 py-3 text-center font-semibold text-white"
          >
            Open Gmail
          </a>

          <a
            href="https://outlook.office.com/mail/deeplink/compose?to=info%40nad.furniture"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white"
          >
            Open Outlook
          </a>

          <button
            type="button"
            onClick={() => setEmailOptionsOpen(false)}
            className="mt-4 w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700"
          >
            Close
          </button>
        </div>
      </div>
    )}

    <div id="wrapper" className="min-h-screen flex flex-col bg-white text-[#2D3748]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1A202C] focus:shadow-md"
      >
        Skip to content
      </a>

      {/* Header */}
      <header id="masthead" className="sticky top-0 w-full bg-[#000000] text-white z-40 shadow-[0_2px_10px_rgba(0,0,0,0.18)]">
        {/* Top Utility Bar (Desktop) */}
        <div
          className="hidden lg:block bg-[#131313]"
          style={{
            backgroundImage: `url(${SITE_IMAGES.subtlePattern})`,
            backgroundPosition: '0% 56%',
          }}
        >
          <div className="mx-auto flex max-w-[1290px] items-center justify-between px-6 py-2 text-[14px] text-[#EDF2F7]">
            <nav aria-label="Secondary" className="flex items-center gap-5">
              <button
                type="button"
                onClick={handleAboutUsClick}
                className="hover:text-[#b82105] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                About Us
              </button>
              <div className="relative py-1" onMouseEnter={() => setDesktopFurnitureMenuOpen(true)} onMouseLeave={() => setDesktopFurnitureMenuOpen(false)}>
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={desktopFurnitureMenuOpen}
                  onClick={() => setDesktopFurnitureMenuOpen((open) => !open)}
                  className="inline-flex items-center gap-1 hover:text-[#b82105] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Furniture Categories
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <div className={`${desktopFurnitureMenuOpen ? "visible opacity-100" : "invisible opacity-0"} transition-all duration-150 absolute left-0 top-full w-[520px] max-w-[90vw] rounded-b-xl bg-white p-4 text-[#1A202C] shadow-2xl ring-1 ring-black/10 z-50`}>
                  <div className="grid grid-cols-2 gap-1">
                    {furnitureCategoryLinks.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => { setDesktopFurnitureMenuOpen(false); handleCategorySelect(item.id); }}
                        className="block w-full rounded px-3 py-2.5 text-left text-[13px] font-semibold normal-case text-[#1A202C] hover:bg-[#f7f1e5] hover:text-[#9b1c1c]"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleProjectGalleryClick}
                className="hover:text-[#b82105] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Project Gallery
              </button>
              <button
                type="button"
                onClick={handleManufacturingClick}
                className="hover:text-[#b82105] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                  Manufacturing
                </button>
              <button
                type="button"
                onClick={handleServicesClick}
                className="hover:text-[#b82105] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Services
              </button>
            </nav>


          </div>
        </div>

        {/* Main Header Bar */}
        <div className="bg-[#000000]">
          <div className="mx-auto flex min-h-[80px] max-w-[1290px] items-center justify-between px-6">
            {/* Brand and contact details */}
            <div className="flex min-w-0 flex-col items-center lg:items-start">
              <button
                type="button"
                onClick={handleHomeClick}
                className="flex items-center py-1 whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="NAD Furniture Home"
              >
                <NadBrandMark />
              </button>
              <div className="mt-1.5 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium text-[#D7DCE2]">
                <button
                  type="button"
                  onClick={openEmailOptions}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 hover:text-white hover:border-white/30 transition-colors"
                >
                  <span aria-hidden="true" className="text-[13px]">✉</span>
                  <span>info@NAD.furniture</span>
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 hover:text-[#25D366] hover:border-[#25D366]/50 transition-colors"
                >
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#25D366] text-[10px] font-bold text-black">W</span>
                  <span>WhatsApp: <span className="tabular-nums">+971 50 631 6560</span></span>
                </a>
              </div>
            </div>

            {/* Center: Primary Navigation (Desktop) */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-7 text-[15px] xl:text-[16px] font-semibold tracking-wide uppercase text-[#EDF2F7]"
            >
              {/* Labour Camp Furniture Dropdown */}
              <div className="relative group py-3">
                <button
                  type="button"
                  onClick={() => handleCategorySelect('bunk-beds')}
                  className="inline-flex items-center gap-1 hover:text-[#cf251d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>LABOUR CAMP FURNITURE</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-[220px] bg-[#1A202C] shadow-[0_2px_13px_0_rgba(0,0,0,0.1)] z-40">
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('bunk-beds')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] border-b border-white/10 cursor-pointer"
                  >
                    Bunk Bed
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('steel-lockers')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] border-b border-white/10 cursor-pointer"
                  >
                    Steel Locker Cabinets
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('mattress')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] cursor-pointer"
                  >
                    Mattress
                  </button>
                </div>
              </div>

              {/* Office Furniture Dropdown */}
              <div className="relative group py-3">
                <button
                  type="button"
                  onClick={() => handleCategorySelect('office-furniture')}
                  className="inline-flex items-center gap-1 hover:text-[#cf251d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>OFFICE FURNITURE</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-[200px] bg-[#1A202C] shadow-[0_2px_13px_0_rgba(0,0,0,0.1)] z-40">
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('office-tables')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] border-b border-white/10 cursor-pointer"
                  >
                    Office Tables
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('office-chairs')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] border-b border-white/10 cursor-pointer"
                  >
                    Office Chairs
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('office-workstation')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] cursor-pointer"
                  >
                    Office Workstation
                  </button>
                </div>
              </div>

              {/* Bedroom Furniture Dropdown */}
              <div className="relative group py-3">
                <button
                  type="button"
                  onClick={() => handleCategorySelect('wardrobe')}
                  className="inline-flex items-center gap-1 hover:text-[#cf251d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>BEDROOM FURNITURE</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-[220px] bg-[#1A202C] shadow-[0_2px_13px_0_rgba(0,0,0,0.1)] z-40">
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('wardrobe')}
                    className="block w-full px-4 py-3 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] border-b border-white/10 cursor-pointer"
                  >
                    Wardrobe
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('beds')}
                    className="block w-full px-4 py-3 text-left text-[14px] font-semibold text-[#F7FAFC] hover:bg-[#2D3748] border-b border-white/10 cursor-pointer"
                  >
                    Double Beds
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('single-beds')}
                    className="block w-full px-4 py-2.5 text-left text-[14px] capitalize text-[#F7FAFC] hover:bg-[#2D3748] cursor-pointer"
                  >
                    Single Beds
                  </button>
                </div>
              </div>
            </nav>

            {/* Right spacer on desktop / Mobile Menu Toggle */}
            <div className="flex items-center shrink-0">
              <div className="hidden lg:block w-[120px]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md text-[#F7FAFC] hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-black/70">
          <div
            className="fixed inset-0"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#131313] text-white h-full flex flex-col justify-between overflow-y-auto p-6">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <NadBrandMark />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-md text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="mt-4 divide-y divide-white/10 text-sm">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu(mobileSubmenu === 'camp' ? null : 'camp')
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                  >
                    <span>LABOUR CAMP FURNITURE</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSubmenu === 'camp' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileSubmenu === 'camp' && (
                    <div className="pl-4 pb-3 space-y-2 text-xs text-[#CBD5E0]">
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('bunk-beds')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Bunk Bed
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('steel-lockers')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Steel Locker Cabinets
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('mattress')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Mattress
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu(mobileSubmenu === 'office' ? null : 'office')
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                  >
                    <span>OFFICE FURNITURE</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSubmenu === 'office' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileSubmenu === 'office' && (
                    <div className="pl-4 pb-3 space-y-2 text-xs text-[#CBD5E0]">
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('office-tables')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Office Tables
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('office-chairs')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Office Chairs
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('office-workstation')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Office Workstation
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSubmenu(mobileSubmenu === 'bedroom' ? null : 'bedroom')
                    }
                    className="flex w-full items-center justify-between py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                  >
                    <span>BEDROOM FURNITURE</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileSubmenu === 'bedroom' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileSubmenu === 'bedroom' && (
                    <div className="pl-4 pb-3 space-y-2 text-xs text-[#CBD5E0]">
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('wardrobe')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Wardrobe
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('beds')}
                        className="block py-1.5 font-semibold hover:text-white cursor-pointer"
                      >
                        Double Beds
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategorySelect('single-beds')}
                        className="block py-1.5 hover:text-white cursor-pointer"
                      >
                        Single Beds
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAboutUsClick}
                  className="block w-full py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                >
                  About Us
                </button>
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileSubmenu(mobileSubmenu === 'furniture-categories' ? null : 'furniture-categories')}
                    className="flex w-full items-center justify-between py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                    aria-expanded={mobileSubmenu === 'furniture-categories'}
                  >
                    <span>Furniture Categories</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${mobileSubmenu === 'furniture-categories' ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileSubmenu === 'furniture-categories' && (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 pb-3 pl-4 text-xs text-[#CBD5E0]">
                      {furnitureCategoryLinks.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleCategorySelect(item.id)}
                          className="block py-2 text-left hover:text-white cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleProjectGalleryClick}
                  className="block w-full py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                >
                  Project Gallery
                </button>
                <button
                  type="button"
                  onClick={handleManufacturingClick}
                  className="block w-full py-3.5 text-left font-medium text-[#F7FAFC] cursor-pointer"
                >
                  Manufacturing
                </button>
                <button
                  type="button"
                  onClick={handleServicesClick}
                  className="block w-full py-3.5 text-left font-semibold text-[#cf251d] cursor-pointer"
                >
                  Services
                </button>
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3 text-xs text-[#CBD5E0]">
              <p><a href="https://share.google/OyvQlcsWlBCoUDVdL" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">📍 25 Al Musalla Rd - Naif - Deira - Dubai</a></p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] py-3 px-4 text-sm font-bold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>+971 50 631 6560</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main id="main" className="flex-1">
        {detailProduct ? (
          <ProductDetailPage product={detailProduct} onBack={() => navigate('/')} onRequestQuote={openBulkQuote} />
        ) : categoryPage ? (
          <SeoCategoryPage config={categoryPage} products={products} />
        ) : <>
        {currentView === 'about' && <EditableAboutPage />}

        {currentView === 'projects' && <EditableSitePage pageKey="projects" />}
        {currentView === 'manufacturing' && <EditableSitePage pageKey="manufacturing" />}
        {currentView === 'services' && <EditableSitePage pageKey="services" onQuoteClick={() => openBulkQuote()} />}

        {currentView === 'home' && (
          <>
            {/* 1. Hero Section */}
            <section
              className="w-full bg-[#000000] text-white relative overflow-hidden"
              style={{
                backgroundImage: `url(${SITE_IMAGES.subtlePattern})`,
                backgroundSize: 'contain',
                backgroundPosition: '0% 34%',
                backgroundRepeat: 'no-repeat',
              }}
            >
              <div className="mx-auto max-w-[1290px] px-6 py-10 sm:py-12 md:py-14 lg:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-4 lg:pr-8">
                    <h1 className="text-[28px] sm:text-[34px] md:text-[38px] lg:text-[42px] xl:text-[46px] font-bold leading-[1.2] text-white">
                      Direct-from-Factory Accommodation Furniture at Unbeatable Wholesale Rates
                    </h1>
                    <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#CBD5E0] max-w-2xl">
                      Cut out the middleman. We manufacture and supply heavy-duty bunk beds,
                      staff housing furniture, and bulk accommodation solutions across the
                      UAE.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => openBulkQuote()}
                        className="inline-flex items-center gap-3 rounded-[6px] border-2 border-[#b82105] bg-[#191919] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#b82105] transition-colors cursor-pointer"
                      >
                        <span>Request a Bulk Quote</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-4 relative flex justify-center items-center">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/aistudio/image_49ef6ff0.png`}
                      alt="NAD Heavy Duty Bunk Beds"
                      width={500}
                      height={400}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.src !== SITE_IMAGES.heroBunkBedsFallback) {
                          target.src = SITE_IMAGES.heroBunkBedsFallback;
                        }
                      }}
                      className="w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[450px] aspect-auto object-contain relative -translate-y-5 sm:-translate-y-8 lg:-translate-y-12 drop-shadow-2xl transition-transform"
                    />

                  </div>
                </div>
              </div>
            </section>

        {/* 2. 4-Column Feature Strip */}
        <section className="w-full bg-[#191919] text-white py-5">
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div className="flex flex-col items-center">
                <Warehouse className="h-[24px] w-[24px] text-white mb-2" aria-hidden="true" />
                <h2 className="font-sans text-[17px] font-bold text-white">
                  UAE Manufactured
                </h2>
                <p className="text-[14px] text-[#CBD5E0]">Quality furniture made locally</p>
              </div>

              <div className="flex flex-col items-center">
                <Truck className="h-[24px] w-[24px] text-white mb-2" aria-hidden="true" />
                <h2 className="font-sans text-[17px] font-bold text-white">
                  Fast UAE Delivery
                </h2>
                <p className="text-[14px] text-[#CBD5E0]">Direct to your site or project</p>
              </div>

              <div className="flex flex-col items-center">
                <Boxes className="h-[24px] w-[24px] text-white mb-2" aria-hidden="true" />
                <h2 className="font-sans text-[17px] font-bold text-white">
                  Bulk Order Supply
                </h2>
                <p className="text-[14px] text-[#CBD5E0]">For projects of all sizes</p>
              </div>

              <div className="flex flex-col items-center">
                <LifeBuoy className="h-[24px] w-[24px] text-white mb-2" aria-hidden="true" />
                <h2 className="font-sans text-[17px] font-bold text-white">
                  24/7 Customer Service
                </h2>
                <p className="text-[14px] text-[#CBD5E0]">Contact us anytime</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. About Us & Company Overview */}
        <section id="about-us" className="w-full pt-12 md:pt-16 pb-6 bg-white">
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div>
                <h2 className="text-[32px] sm:text-[36px] font-bold text-[#1A202C]">About Us</h2>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#2D3748]">
                  NAD Furniture is a leading{' '}
                  <span className="underline font-medium text-[#1A202C]">
                    UAE furniture manufacturer
                  </span>{' '}
                  and wholesale supplier, delivering factory-direct furniture for labour
                  camps, offices, schools, accommodation projects and commercial
                  facilities.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {[
                    '5,000+ Products',
                    'UAE Manufacturer',
                    'Factory Direct Pricing',
                    'Bulk Project Supply',
                    'Fast Delivery Across UAE',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-[15px] sm:text-[16px] text-[#2D3748]"
                    >
                      <span className="text-[#cf251d] text-base select-none leading-none" aria-hidden="true">
                        👉
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-1">
                <div className="overflow-hidden rounded-[8px] border border-[#2D3748] bg-[#131313] shadow-md">
                  <div className="relative aspect-video w-full overflow-hidden bg-[#000000] flex items-center justify-center group">
                    <video
                      ref={videoRef}
                      controls
                      playsInline
                      preload="metadata"
                      poster="./videos/nad_video_poster.jpg"
                      onPlay={() => setIsVideoPlaying(true)}
                      onPause={() => setIsVideoPlaying(false)}
                      onEnded={() => setIsVideoPlaying(false)}
                      aria-label="NAD Furniture UAE Manufacturing & Accommodation Facility Tour"
                      className="h-full w-full object-contain bg-black cursor-pointer"
                    >
                      <source src="/videos/nad_furniture_tour.mp4?v=nad-email-v3" type="video/mp4" />
                      <source src="./videos/nad_furniture_tour.mp4?v=nad-email-v3" type="video/mp4" />
                      <source src="/videos/nad_furniture_optimized.mp4?v=nad-email-v3" type="video/mp4" />
                      <source src="/assets/aistudio/1107__2__a1ee38c1.mp4?v=nad-email-v3" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>

                    {/* Persistent Video Tour Top Banner with clickable email */}
<div className="absolute top-2.5 sm:top-3.5 left-1/2 -translate-x-1/2 z-20 select-none">
  <div className="rounded-[14px] sm:rounded-[18px] bg-white px-3.5 sm:px-5 py-1.5 sm:py-2 shadow-xl text-center border border-white/90">
    <p className="text-[12px] sm:text-[14px] md:text-[15px] font-bold text-[#c2171a] leading-tight whitespace-nowrap">
      For Orders: +971 50 631 6560
    </p>
    <button
  type="button"
  onClick={openEmailOptions}
  className="block text-[12px] sm:text-[14px] md:text-[15px] font-bold text-[#c2171a] leading-tight whitespace-nowrap hover:underline cursor-pointer"
>
  info@NAD.furniture
</button>
  </div>
</div>

                    {!isVideoPlaying && (
                      <button
                        type="button"
                        onClick={toggleVideoPlay}
                        aria-label="Play NAD Furniture UAE Tour"
                        className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#b82105] text-white shadow-2xl hover:bg-[#8a1803] hover:scale-105 transition-all cursor-pointer z-10"
                      >
                        <Play className="h-8 w-8 ml-1 fill-white" />
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-[#191919] px-4 py-3 text-sm text-white border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="text-[#CBD5E0]">For orders:</span>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#25D366] hover:text-[#1ebe5d] transition-colors tabular-nums"
                      >
                        +971 50 631 6560
                      </a>
                    </div>
                    <button
  type="button"
  onClick={openEmailOptions}
  className="inline-flex items-center gap-1.5 font-medium text-[#EDF2F7] hover:text-[#cf251d] transition-colors"
>
  <span aria-hidden="true">✉</span>
  <span>info@NAD.furniture</span>
</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 4-Column Category Showcase (1fr 1fr 1fr 2fr) */}
        <section id="category-showcase" className="w-full py-12 md:py-16 bg-white">
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 items-center">
              <button
                type="button"
                onClick={() => handleCategorySelect('bunk-beds')}
                className="group text-center cursor-pointer"
              >
                <h3 className="text-[20px] md:text-[22px] font-bold text-[#1A202C] mb-3 pb-2 border-b border-[#d1d5db] group-hover:text-[#b82105] transition-colors">
                  Bunk Beds
                </h3>
                <div className="aspect-square w-full overflow-hidden bg-white">
                  <img
                    src={SITE_IMAGES.catBunkBed}
                    alt="bunk bed"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.catBunkBedFallback) {
                        target.src = SITE_IMAGES.catBunkBedFallback;
                      }
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleCategorySelect('wardrobe')}
                className="group text-center cursor-pointer"
              >
                <h3 className="text-[20px] md:text-[22px] font-bold text-[#1A202C] mb-3 pb-2 border-b border-[#d1d5db] group-hover:text-[#b82105] transition-colors">
                  Wardrobes
                </h3>
                <div className="aspect-square w-full overflow-hidden bg-white">
                  <img
                    src={SITE_IMAGES.catWardrobe}
                    alt="two door wardrobe"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.catWardrobeFallback) {
                        target.src = SITE_IMAGES.catWardrobeFallback;
                      }
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleCategorySelect('steel-lockers')}
                className="group text-center cursor-pointer"
              >
                <h3 className="text-[20px] md:text-[22px] font-bold text-[#1A202C] mb-3 pb-2 border-b border-[#d1d5db] group-hover:text-[#b82105] transition-colors">
                  Lockers
                </h3>
                <div className="aspect-square w-full overflow-hidden bg-white">
                  <img
                    src={SITE_IMAGES.catLockers}
                    alt="steel lockers"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.catLockersFallback) {
                        target.src = SITE_IMAGES.catLockersFallback;
                      }
                    }}
                    className="h-full w-full object-contain"
                  />
                </div>
              </button>

              <div className="sm:col-span-2 lg:col-span-2 lg:pl-6 space-y-3.5">
                <h2 className="text-[26px] md:text-[30px] font-bold text-[#1A202C]">
                  Bedroom Furniture
                </h2>
                <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#2D3748]">
                  Create comfortable and practical bedrooms with furniture designed for
                  homes across the UAE. Explore beds, wardrobes and coordinated bedroom
                  solutions for master bedrooms, guest rooms and everyday spaces.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('wardrobe')}
                    className="inline-flex items-center gap-2.5 rounded-[6px] bg-[#b82105] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#8a1803] transition-colors cursor-pointer"
                  >
                    <span>Explore Bedroom Furniture</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Featured Items Catalog */}
        <section id="featured-items" className="w-full pb-16 md:pb-20 bg-white">
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="text-center max-w-[580px] mx-auto">
              <h2 className="text-[26px] md:text-[30px] font-bold text-[#1A202C]">Featured Items</h2>
              <p className="mt-2 text-[15px] sm:text-[16px] leading-relaxed text-[#2D3748]">
                As a trusted UAE manufacturer of steel bunk beds and single beds, NAD
                Furniture combines durable construction, modern designs, and exceptional
                value to meet the needs of homes, staff accommodations, hostels, schools,
                and commercial projects.
              </p>
            </div>

            {/* Category Filter Bar */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              {([
                { id: 'all' as FilterTab, label: 'All Categories' },
                ...categoryTabs,
              ]).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id === 'beds') {
                      navigate('/beds-uae/');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (tab.id === 'office-desks') {
                      navigate('/office-furniture-uae/');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      setActiveFilter(tab.id);
                    }
                  }}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-[6px] transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    activeFilter === tab.id
                      ? 'bg-[#b82105] text-white shadow-sm'
                      : 'bg-[#EDF2F7] text-[#2D3748] hover:bg-[#E2E8F0]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeFilter === 'all' ? (
              <div className="mt-10 space-y-12">
                {homeCategoryGroups.map((group) => (
                  <div key={group.id}>
                    <div className="flex items-center justify-between border-b border-[#EDF2F7] border-l-[5px] border-l-[#b82105] px-4 py-2 mb-5">
                      <div>
                        <h3 className="text-[22px] font-bold text-[#1A202C]">{group.label}</h3>
                        <p className="text-xs text-gray-500">{group.products.length} products</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveFilter(group.id as FilterTab)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#000000] hover:text-[#cf251d] transition-colors cursor-pointer"
                      >
                        <span>View All ({group.products.length})</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                      {group.products.slice(0, 5).map((product) => (
                        <ProductCard key={product.id} product={product} onSelect={(product) => navigate('/?product=' + encodeURIComponent(product.id))} />
                      ))}
                    </div>
                  </div>
                ))}
                {homeCategoryGroups.length === 0 && (
                  <p className="py-10 text-center text-sm text-gray-500">No products have been added yet.</p>
                )}
              </div>
            ) : (
              <div className="mt-8">
                <div className="flex flex-wrap items-center justify-between border-b border-[#EDF2F7] border-l-[5px] border-l-[#b82105] px-4 py-2.5 mb-6">
                  <div>
                    <h3 className="text-[22px] font-bold text-[#1A202C]">
                      {categoryGroups.find((group) => group.id === activeFilter)?.label || String(activeFilter).replace(/[-_]/g, ' ')}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Showing {filteredProducts.length} products</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('all')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b82105] hover:text-[#8a1803] transition-colors cursor-pointer"
                  >
                    <span>View All Categories</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onSelect={(product) => navigate('/?product=' + encodeURIComponent(product.id))} />
                  ))}
                  {filteredProducts.length === 0 && (
                    <p className="col-span-full py-10 text-center text-sm text-gray-500">No products in this category yet.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </section> 
                   
            {/* 6. Parallax / Full-Width Highlight Banner */}
        <section
          className="w-full relative bg-cover bg-center py-28"
          style={{
            backgroundImage: `url(${SITE_IMAGES.parallaxBg}), url(${SITE_IMAGES.parallaxBgFallback})`,
          }}
        >
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <button
                  type="button"
                  onClick={() => handleCategorySelect('bunk-beds')}
                  className="group flex w-[240px] items-center rounded-[100px] bg-[#EDF2F7] p-2 hover:bg-[#b82105] hover:shadow-[0_0_14px_0_rgba(0,0,0,0.2)] transition-all cursor-pointer"
                >
                  <img
                    src={SITE_IMAGES.bestSellerThumb}
                    alt="Bunk Beds"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.catBunkBedFallback) {
                        target.src = SITE_IMAGES.catBunkBedFallback;
                      }
                    }}
                    className="h-[45px] w-[45px] rounded-full object-cover mx-[15px] shrink-0"
                  />
                  <h3 className="font-sans text-[20px] font-bold text-[#1A202C] group-hover:text-white transition-colors">
                    Bunk Beds
                  </h3>
                </button>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleCategorySelect('steel-lockers')}
                  className="group flex w-[240px] items-center rounded-[100px] bg-[#EDF2F7] p-2 hover:bg-[#b82105] hover:shadow-[0_0_14px_0_rgba(0,0,0,0.2)] transition-all cursor-pointer"
                >
                  <img
                    src={SITE_IMAGES.newArrivalsThumb}
                    alt="Steel Lockers"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.catLockersFallback) {
                        target.src = SITE_IMAGES.catLockersFallback;
                      }
                    }}
                    className="h-[45px] w-[45px] rounded-full object-cover mx-[15px] shrink-0"
                  />
                  <h3 className="font-sans text-[20px] font-bold text-[#1A202C] group-hover:text-white transition-colors">
                    Steel Lockers
                  </h3>
                </button>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => handleCategorySelect('office-furniture')}
                  className="group flex w-[240px] items-center rounded-[100px] bg-[#EDF2F7] p-2 hover:bg-[#b82105] hover:shadow-[0_0_14px_0_rgba(0,0,0,0.2)] transition-all cursor-pointer"
                >
                  <img
                    src={SITE_IMAGES.onSaleThumb}
                    alt="Office Furniture"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.officeFallback) {
                        target.src = SITE_IMAGES.officeFallback;
                      }
                    }}
                    className="h-[45px] w-[45px] rounded-full object-cover mx-[15px] shrink-0"
                  />
                  <h3 className="font-sans text-[20px] font-bold text-[#1A202C] group-hover:text-white transition-colors">
                    Office Furniture
                  </h3>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Beds & Accommodation Furniture Split Section */}
        <section className="w-full py-12 md:py-16 bg-white">
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="lg:pr-12 space-y-3.5">
                <h2 className="text-[26px] md:text-[30px] font-bold text-[#1A202C]">
                  Beds &amp; Accommodation Furniture
                </h2>
                <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#2D3748]">
                  Durable beds, bunk beds and accommodation furniture for homes, labour
                  camps, staff housing, hotels and commercial projects across the UAE.
                  Available for individual orders and bulk project supply.
                </p>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('beds')}
                    className="inline-flex items-center gap-2.5 rounded-[6px] bg-[#b82105] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#9e1c06] transition-colors cursor-pointer"
                  >
                    <span>Shop Beds</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 md:gap-0 items-start">
                <div className="md:mt-[40px] md:-mr-[20px] md:ml-[20px] relative z-10 overflow-hidden rounded-[8px] border border-[#2D3748] bg-white shadow-sm">
                  <img
                    src={SITE_IMAGES.kingBed2}
                    alt="king size bed"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.bedroomFallback) {
                        target.src = SITE_IMAGES.bedroomFallback;
                      }
                    }}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[8px] border border-[#2D3748] bg-white shadow-sm">
                  <img
                    src={SITE_IMAGES.kingBed1}
                    alt="king size bed"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (target.src !== SITE_IMAGES.bedroomFallback) {
                        target.src = SITE_IMAGES.bedroomFallback;
                      }
                    }}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Who We Serve */}
        <section id="who-we-serve" className="w-full py-8 md:py-10 bg-white">
          <div className="mx-auto max-w-[1290px] px-6">
            <div className="text-center mb-6">
              <h2 className="text-[26px] md:text-[30px] font-bold text-[#1A202C]">Who We Serve</h2>
              <p className="mt-2 text-[15px] sm:text-[16px] text-[#2D3748]">
                We deliver end-to-end staff accommodation furnishings—outfitting thousands
                of units every month for:
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {[
                { label: 'Construction Companies', Icon: Building2 },
                { label: 'Facility Management', Icon: Wrench },
                { label: 'Manpower Agencies', Icon: Users },
                { label: 'Real Estate Developers', Icon: Landmark },
                { label: 'Labour Camps', Icon: HardHat },
                { label: 'Government Housing Projects', Icon: Building },
              ].map(({ label, Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center border border-[#1A202C] p-3.5 text-center"
                >
                  <Icon
                    className="h-[52px] w-[52px] text-[#b82105] mb-2 stroke-[1.5]"
                    aria-hidden="true"
                  />
                  <p className="text-[14px] sm:text-[15px] text-[#2D3748] leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Office Furniture for Modern Workspaces in UAE */}
        <section className="w-full py-12 md:py-16 bg-white overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div
              className="min-h-[240px] md:min-h-[320px] lg:min-h-[440px] bg-cover bg-center lg:rounded-r-[60px]"
              style={{
                backgroundImage: `url(${SITE_IMAGES.homeFurniture}), url(${SITE_IMAGES.bedroomFallback})`,
                backgroundPosition: '50% 90%',
              }}
              aria-label="Home furniture"
            />

            <div className="p-6 lg:p-10 space-y-3.5">
              <h2 className="text-[26px] md:text-[30px] font-bold text-[#1A202C]">
                Office Furniture for Modern Workspaces in UAE
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#2D3748]">
                Create productive and professional workspaces with durable office furniture
                for corporate offices, staff areas and commercial projects. Explore office
                desks, workstations, ergonomic chairs, storage solutions and more, with bulk
                supply available across Dubai and the UAE.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => handleCategorySelect('office-furniture')}
                  className="inline-flex items-center gap-2.5 rounded-[6px] bg-[#b82105] px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-[#8f1a05] transition-colors cursor-pointer"
                >
                  <span>Shop Office Furniture</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className="min-h-[240px] md:min-h-[320px] lg:min-h-[440px] bg-cover bg-center lg:rounded-l-[60px]"
              style={{
                backgroundImage: `url(${SITE_IMAGES.officeFurniture}), url(${SITE_IMAGES.officeFallback})`,
              }}
              aria-label="Office furniture"
            />
          </div>
        </section>
        </>
        )}
        </>}
      </main>

      {/* Footer */}
      <footer id="colophon" className="w-full bg-[#131313] text-white">
        <div className="mx-auto max-w-[1290px] px-6 pt-16 md:pt-20 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Col 1: Brand & Social */}
            <div className="space-y-3.5">
              <div className="mb-2">
                <NadBrandMark />
              </div>
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#CBD5E0]">
                NAD Group of Companies is a trusted UAE manufacturer of office furniture
                and steel furniture, delivering quality craftsmanship, innovative designs,
                and reliable solutions for businesses, institutions, and commercial
                projects.
              </p>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href="https://www.facebook.com/nadfurniturellc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  title="Facebook"
                  className="text-white hover:text-[#cf251d] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7v-7h-2v-3h2V9.5A3.5 3.5 0 0 1 15.5 6H18v3h-2a1 1 0 0 0-1 1v1h3l-.5 3H15v7h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/nadfurnituredubai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className="text-white hover:text-[#cf251d] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.pinterest.com/nadfurniture/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                  title="Pinterest"
                  className="text-white hover:text-[#cf251d] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                    aria-hidden="true"
                  >
                    <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm-6.8 14.2c-.9 0-1.7-.4-2.1-.9l-.6 2.3c-.2.7-.6 1.5-1 2-.1.1-.2.1-.2-.1-.1-.7-.1-1.7.1-2.5l.8-3.3s-.2-.4-.2-1c0-.9.5-1.6 1.2-1.6.6 0 .8.4.8 1 0 .6-.4 1.5-.6 2.3-.2.7.3 1.2 1 1.2 1.2 0 2.1-1.3 2.1-3.1 0-1.6-1.2-2.8-2.9-2.8-2 0-3.1 1.5-3.1 3 0 .6.2 1.2.5 1.6.1.1.1.2 0 .3l-.2.7c0 .1-.1.2-.3.1-1-.5-1.6-1.9-1.6-3.1 0-2.5 1.8-4.8 5.2-4.8 2.7 0 4.9 2 4.9 4.6 0 2.7-1.7 4.9-4.1 4.9z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Col 2: Company */}
            <div>
              <div className="text-[19px] sm:text-[20px] font-bold text-white mb-3">Company</div>
              <ul className="space-y-2 text-[14px] sm:text-[15px] text-[#E2E8F0]">
                <li>
                  <button
                    type="button"
                    onClick={handleAboutUsClick}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleProjectGalleryClick}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Project Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleManufacturingClick}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Manufacturing
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleQuoteClick}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Services
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Shop */}
            <div>
              <div className="text-[19px] sm:text-[20px] font-bold text-white mb-3">Shop</div>
              <ul className="space-y-2 text-[14px] sm:text-[15px] text-[#E2E8F0]">
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('bunk-beds')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Bunk Bed
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('steel-lockers')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Steel Lockers &amp; Cabinets
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('office-furniture')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Office Tables
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('office-chairs')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Office Chairs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('office-workstation')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Office Workstations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('wardrobe')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Wardrobe
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleCategorySelect('beds')}
                    className="hover:text-[#cf251d] transition-colors cursor-pointer"
                  >
                    ▸ Beds
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact NAD Furniture */}
            <div className="space-y-3">
              <div className="text-[19px] sm:text-[20px] font-bold text-white mb-3">
                Contact NAD Furniture
              </div>
              <p className="text-[14px] sm:text-[15px] text-[#E2E8F0]">
                📍 <a href="https://share.google/OyvQlcsWlBCoUDVdL" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">25 Al Musalla Rd - Naif - Deira - Dubai</a>
              </p>
              <p className="text-[14px] text-[#E2E8F0]">
                ☎ <strong>Call:</strong> +971 50 631 6560
                <br />
                ✉️ <strong>Email:</strong>{' '}
                <button
  type="button"
  onClick={openEmailOptions}
  className="hover:text-[#cf251d] transition-colors cursor-pointer"
>
  info@NAD.furniture
</button>
              </p>
            </div>
          </div>

          <div className="mt-10 pt-6 pb-2 text-[14px] text-[#A0AEC0] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="select-none">
              &copy; 2026 NAD Furniture UAE. All rights reserved.
            </p>
            <button
              type="button"
              onClick={openLoginModal}
              className="text-sm text-[#A0AEC0] hover:text-white transition-colors"
            >
              Owner Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Floating 3D WhatsApp Chat Button - detached, lower than PR #9 position */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NAD Furniture on WhatsApp"
        title="Chat with NAD Furniture on WhatsApp"
        className="fixed bottom-[0px] lg:bottom-[70px] right-[16px] z-40 w-[76px] h-[76px] hover:scale-110 transition-transform duration-300"
      >
        <img
          src="/whatsapp-3d-icon.png"
          alt="WhatsApp NAD Furniture"
          className="w-full h-full object-contain drop-shadow-xl"
        />
      </a>
      {/* Modals */}
      <BulkQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => {
  setQuoteModalOpen(false);
  if (location.pathname === '/quote') {
    navigate('/');
  }
}}
        initialProduct={quoteProduct}
      />

      <ProductQuickViewModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={(title) => openBulkQuote(title)}
      />

      {/* Owner-Only Administration & Editing Modals */}
      <OwnerControlBar />
      <OwnerPortalModal />
      <ProductEditorModal />
      <OwnerCatalogManagerModal />
    </div>
  </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CatalogProvider>
        <MainAppContent />
      </CatalogProvider>
    </BrowserRouter>
  );
}
