import { THEME } from '../theme/theme';

export interface BrandProduct {
  name: string;
  category: string;
  note: string;
  image: string;
}

export interface BrandStoryChapter {
  time: string;
  chapterLabel: string;
  title: string;
  shortNote: string;
  description: string;
}

export interface BrandInfo {
  id: 'uvelsa' | 'vyraaa' | 'worio' | 'wilsora';
  pillarNumber: string;
  filterKey: 'fashion' | 'fragrance' | 'tech' | 'kitchen';
  filterLabel: string;
  bentoSpan: 'bento-span-7' | 'bento-span-5';
  name: string;
  tagline: string;
  sector: string;
  shortSector: string;
  marqueeSummary: string;
  url: string;
  domainLabel: string;
  accentColor: string;
  accentSoft: string;
  deepColor: string;
  darkBg: string;
  overlayGradient: string;
  ctaTextColor: string;
  badgeBg: string;
  heroImage: string;
  shortDescription: string;
  detailedDescription: string;
  philosophy: string;
  categories: string[];
  featuredProducts: BrandProduct[];
  story: BrandStoryChapter;
  supportEmail: string;
  supportPhone: string;
}

export const BRANDS: BrandInfo[] = [
  {
    id: 'uvelsa',
    pillarNumber: '01',
    filterKey: 'fashion',
    filterLabel: 'Fashion',
    bentoSpan: 'bento-span-7',
    name: 'Uvelsa',
    tagline: 'The Essence of Slow Luxury',
    sector: 'Clothes, Jewellery & Personal Care',
    shortSector: 'Fashion & Jewellery',
    marqueeSummary: 'Apparel, Fine Jewellery & Signature EDP',
    url: 'https://uvelsa.com/',
    domainLabel: 'uvelsa.com',
    accentColor: THEME.colors.brands.uvelsa.accent,
    accentSoft: THEME.colors.brands.uvelsa.accentSoft,
    deepColor: THEME.colors.brands.uvelsa.deep,
    darkBg: THEME.colors.brands.uvelsa.darkBg,
    overlayGradient: THEME.colors.brands.uvelsa.overlay,
    ctaTextColor: THEME.colors.brands.uvelsa.ctaText,
    badgeBg: THEME.colors.brands.uvelsa.badgeBg,
    heroImage: '/images/brands/uvelsa/artificial-necklace.jpeg',
    shortDescription:
      'Curated fashion silhouettes, statement & everyday jewellery, and signature EDP fragrances crafted for quiet elegance.',
    detailedDescription:
      'At Uvelsa, true elegance requires patience and purpose. Bringing together refined apparel, statement and everyday jewellery, bespoke Eau de Parfum scents, and daily skincare rituals, Uvelsa celebrates the harmony of craft over noise.',
    philosophy:
      'Slow Luxury — timeless silhouettes, jewellery-inspired finishes, and considered formulations designed for effortless everyday and festive styling.',
    categories: ['Clothes & Atelier', 'Jewellery', 'Perfume (EDP)', 'Skincare', 'Accessories'],
    featuredProducts: [
      {
        name: 'Artificial Necklace',
        category: 'Jewellery',
        note: 'Polished, jewellery-inspired statement piece for casual outings and festive occasions.',
        image: '/images/brands/uvelsa/artificial-necklace.jpeg',
      },
      {
        name: 'Elite Moon Perfume',
        category: 'Perfume · EDP',
        note: 'Signature Eau de Parfum crafted for lasting poise and evening presence.',
        image: '/images/brands/uvelsa/elite-moon-perfume.png',
      },
      {
        name: 'London Morning Dew',
        category: 'Perfume · EDP',
        note: 'Fresh perfumed cologne spray with crisp, uplifting floral-citrus notes.',
        image: '/images/brands/uvelsa/london-morning-dew.png',
      },
      {
        name: 'Uvelsa Body Lotion & Grooming',
        category: 'Skincare & Accessories',
        note: 'Nourishing daily body care alongside lifestyle grooming essentials like hair dryers.',
        image: '/images/brands/uvelsa/body-lotion.jpeg',
      },
    ],
    story: {
      time: '09:30 AM',
      chapterLabel: '09:30 AM · CHAPTER 02',
      title: 'Effortless Styling',
      shortNote: 'Curated apparel, statement jewellery & personal care.',
      description:
        'Dress with quiet confidence in curated silhouettes paired with Uvelsa jewellery, nourishing body lotion, and refined Eau de Parfum like Elite Moon and London Morning Dew.',
    },
    supportEmail: 'uvelsa.support@gmail.com',
    supportPhone: '+91 9540956732',
  },
  {
    id: 'vyraaa',
    pillarNumber: '02',
    filterKey: 'fragrance',
    filterLabel: 'Fragrance',
    bentoSpan: 'bento-span-5',
    name: 'VYRAAA',
    tagline: 'An Expression of Identity',
    sector: 'Perfumes, Car Perfumes & Home Fragrance',
    shortSector: 'Perfumes & Car Scents',
    marqueeSummary: 'Luxury Perfumes, Car Scents & Home Diffusers',
    url: 'https://vyraaa.com/',
    domainLabel: 'vyraaa.com',
    accentColor: THEME.colors.brands.vyraaa.accent,
    accentSoft: THEME.colors.brands.vyraaa.accentSoft,
    deepColor: THEME.colors.brands.vyraaa.deep,
    darkBg: THEME.colors.brands.vyraaa.darkBg,
    overlayGradient: THEME.colors.brands.vyraaa.overlay,
    ctaTextColor: THEME.colors.brands.vyraaa.ctaText,
    badgeBg: THEME.colors.brands.vyraaa.badgeBg,
    heroImage: '/images/brands/vyraaa/luxe-drive.png',
    shortDescription:
      'Sophisticated signature perfumes, luxury car fragrances, and ambient home scents engineered for lasting presence everywhere you go.',
    detailedDescription:
      'At VYRAAA, a truly exceptional fragrance is more than a scent — it is an expression of identity. From personal Pure Fragrances to dedicated On-The-Go Car Perfumes and serene Home Fragrances, each blend balances depth, longevity, and modern luxury.',
    philosophy:
      'Timeless olfactory craft — formulated for personal wear, refined cabin atmospheres, and calm living sanctuaries.',
    categories: ['Fragrance', 'Car Perfumes', 'Home Fragrance', 'Pure Fragrance'],
    featuredProducts: [
      {
        name: 'VYRAAA Luxe Drive',
        category: 'Car Fragrance',
        note: 'Rich, long-lasting cabin aroma tailored for executive commutes and highway drives.',
        image: '/images/brands/vyraaa/luxe-drive.png',
      },
      {
        name: 'VYRAAA Voyage',
        category: 'Fragrance',
        note: 'Adventurous, crisp fragrance profile built for all-day freshness on the move.',
        image: '/images/brands/vyraaa/voyage.png',
      },
      {
        name: 'VYRAAA Urban Aura',
        category: 'Fragrance',
        note: 'Contemporary city-inspired scent with balanced woody and aromatic undertones.',
        image: '/images/brands/vyraaa/urban-aura.png',
      },
      {
        name: 'VYRAAA Road Mist & Drive Essence',
        category: 'Car Fragrance',
        note: 'Clean, refreshing automotive mists designed to keep every journey inviting.',
        image: '/images/brands/vyraaa/road-mist.png',
      },
    ],
    story: {
      time: '10:15 AM',
      chapterLabel: '10:15 AM · CHAPTER 03',
      title: 'The Signature Drive',
      shortNote: 'Pure fragrances, Luxe Drive & Road Mist car scents.',
      description:
        'Step out wearing VYRAAA Urban Aura or Voyage, and transform every commute with long-lasting cabin fragrances like Luxe Drive, Road Mist, and Drive Essence.',
    },
    supportEmail: 'vyraaa.support@gmail.com',
    supportPhone: '+91 9540956624',
  },
  {
    id: 'worio',
    pillarNumber: '03',
    filterKey: 'tech',
    filterLabel: 'Tech',
    bentoSpan: 'bento-span-5',
    name: 'Worio',
    tagline: 'Modern Tech, Everyday Sound',
    sector: 'Electronics, Earbuds, Cables & Wearables',
    shortSector: 'Daily Electronics',
    marqueeSummary: 'Wireless Earbuds, Fast Cables & Smart Watches',
    url: 'https://worio.in/',
    domainLabel: 'worio.in',
    accentColor: THEME.colors.brands.worio.accent,
    accentSoft: THEME.colors.brands.worio.accentSoft,
    deepColor: THEME.colors.brands.worio.deep,
    darkBg: THEME.colors.brands.worio.darkBg,
    overlayGradient: THEME.colors.brands.worio.overlay,
    ctaTextColor: THEME.colors.brands.worio.ctaText,
    badgeBg: THEME.colors.brands.worio.badgeBg,
    heroImage: '/images/brands/worio/earbuds.jpeg',
    shortDescription:
      'Dependable consumer electronics, wireless earbuds, fast-charging cables, neckbands, smartwatches, and Bluetooth speakers for modern living.',
    detailedDescription:
      'Worio delivers everyday electronics, personal audio, and mobile accessories that combine practical reliability with sleek contemporary form — keeping you powered, connected, and immersed wherever you go.',
    philosophy:
      'Accessible performance — durable cables, crisp wireless audio, and smart wearables curated for daily work, fitness, and entertainment.',
    categories: [
      'Earbuds',
      'Cables',
      'Smart Watches',
      'Neckbands',
      'Speakers',
      'HeadPhones',
      'Covers',
    ],
    featuredProducts: [
      {
        name: 'Wireless Earbuds Collection',
        category: 'Earbuds',
        note: 'Compact true-wireless earbuds including Boat Earbuds for clear calls and bass-rich audio.',
        image: '/images/brands/worio/earbuds.jpeg',
      },
      {
        name: 'High-Speed Charging Cables',
        category: 'Cables',
        note: 'Durable data and charging cables built for reliable everyday power delivery.',
        image: '/images/brands/worio/cables.jpeg',
      },
      {
        name: 'Smart Watches & Wearables',
        category: 'Smart Watches',
        note: 'Connected wristwear featuring fitness tracking and crisp displays.',
        image: '/images/brands/worio/smartwatch.jpeg',
      },
      {
        name: 'Headphones, Neckbands & Speakers',
        category: 'Audio & Accessories',
        note: 'Over-ear headphones, Boat NeckBands, and Zebronics Bluetooth speakers.',
        image: '/images/brands/worio/headphones.jpeg',
      },
    ],
    story: {
      time: '11:30 AM',
      chapterLabel: '11:30 AM · CHAPTER 04',
      title: 'Deep Work & Sound',
      shortNote: 'Wireless earbuds, smart watches & fast-charging cables.',
      description:
        'Lock into uninterrupted focus with crisp wireless earbuds, headphones, and neckbands — while staying powered all day with Worio charging cables and smart wearables.',
    },
    supportEmail: 'support.worio@gmail.com',
    supportPhone: '+91 9540951539',
  },
  {
    id: 'wilsora',
    pillarNumber: '04',
    filterKey: 'kitchen',
    filterLabel: 'Kitchen',
    bentoSpan: 'bento-span-7',
    name: 'Wilsora',
    tagline: 'Master The Kitchen',
    sector: 'Cookware, Dishes, Knives & Culinary Essentials',
    shortSector: 'Kitchen & Dining',
    marqueeSummary: 'Induction Cookware, Ceramic Dishes & Glassware',
    url: 'https://wilsora.com/',
    domainLabel: 'wilsora.com',
    accentColor: THEME.colors.brands.wilsora.accent,
    accentSoft: THEME.colors.brands.wilsora.accentSoft,
    deepColor: THEME.colors.brands.wilsora.deep,
    darkBg: THEME.colors.brands.wilsora.darkBg,
    overlayGradient: THEME.colors.brands.wilsora.overlay,
    ctaTextColor: THEME.colors.brands.wilsora.ctaText,
    badgeBg: THEME.colors.brands.wilsora.badgeBg,
    heroImage: '/images/brands/wilsora/ceramic-platter.jpeg',
    shortDescription:
      'Premium cookware, ceramic serving dishes, borosilicate glassware, precision knives & cutlery, and everyday culinary essentials.',
    detailedDescription:
      'Wilsora merges modern luxury with architectural home craftsmanship. From forged multi-ply cookware and induction-friendly casseroles to ceramic serving platters, borosilicate glass pots, and chef-approved tools & cutlery, every piece is made for cooking, sharing, and lasting memories.',
    philosophy:
      'Chef-approved culinary precision — food-grade materials, multi-ply durability, and thoughtful serveware that elevate everyday meals.',
    categories: ['Cookware', 'Bakeware & Dishes', 'Glassware', 'Tools & Cutlery', 'Home Appliances'],
    featuredProducts: [
      {
        name: 'Ceramic Serving Platter Set',
        category: 'Bakeware & Serveware',
        note: '4 leaf-shaped ceramic dishes paired with a sturdy wooden tray for sweets and snacks.',
        image: '/images/brands/wilsora/ceramic-platter.jpeg',
      },
      {
        name: 'Deluxe 3mm Induction Casserole Set',
        category: 'Cookware',
        note: '3-piece (2.5L, 3.5L, 4.5L) induction-bottom non-stick cookware for low-oil cooking.',
        image: '/images/brands/wilsora/induction-casserole.jpeg',
      },
      {
        name: 'Zeno Borosilicate Glass Cookware & Jug',
        category: 'Glassware',
        note: 'Heat-resistant 1.45L glass saucepan and 1.1L AGARO elegant beverage carafe with lid.',
        image: '/images/brands/wilsora/borosilicate-cookware.jpeg',
      },
      {
        name: 'Stainless Steel Saucepan, Kadahi & Tope',
        category: 'Cookware & Cutlery',
        note: 'Heavy-gauge 1.5L induction saucepans, 5-piece steel tope sets, and spice jar organizers.',
        image: '/images/brands/wilsora/steel-saucepan.jpeg',
      },
    ],
    story: {
      time: '08:00 AM',
      chapterLabel: '08:00 AM · CHAPTER 01',
      title: 'Morning Brew & Prep',
      shortNote: 'Borosilicate cookware, ceramic platters & kitchen tools.',
      description:
        'Begin the morning with Zeno borosilicate glass cookware, heavy-gauge stainless steel saucepans, and tactile ceramic serving platters that turn daily cooking into a calm ritual.',
    },
    supportEmail: 'support.wilsora@gmail.com',
    supportPhone: '+91 9540957623',
  },
];

export const STORY_ORDER: BrandInfo['id'][] = ['wilsora', 'uvelsa', 'vyraaa', 'worio'];

export const ORG_INFO = {
  name: 'VYRAAA',
  legalName: 'VYRAA ORG',
  domain: 'vyraa.org',
  logo: '/images/logov.png',
  tagline: 'A Curated House of Lifestyle, Fragrance, Tech & Culinary Brands',
  twitterUrl: 'https://x.com/vyraaa_official?s=11',
  primaryEmail: 'vyraaa.support@gmail.com',
  primaryPhone: '+91 9540956624',
};
