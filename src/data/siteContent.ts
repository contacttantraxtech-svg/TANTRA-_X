export const STUDIO_MEDIA = {
  logo: '/assets/aistudio/WhatsApp_Image_2026-12-21_at_2.58.44_PM_9ac8acfc.jpeg',
  project1: '/assets/aistudio/project-1_97cea7d6.webp',
  project2: '/assets/aistudio/project-2_9a526289.webp',
  project3: '/assets/aistudio/project-3_9de122e1.webp',
} as const;

export const STUDIO_CONTACT = {
  email: 'contacttantraxtech@gmail.com',
  whatsappDisplay: '+91 88381 78638',
  whatsappUrl: 'https://wa.me/8838178638',
  instagramHandle: '@tantrax_pvt_ltd',
  instagramUrl: 'https://www.instagram.com/tantrax_pvt_ltd/',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/contacttantraxtech@gmail.com',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Team', href: '#team' },
];

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  serviceOption: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Website Development',
    description:
      'Clean, responsive websites engineered for speed, accessibility and clear user journeys across mobile and desktop.',
    serviceOption: 'Website Development',
  },
  {
    index: '02',
    title: 'Digital Marketing',
    description:
      'Practical digital campaigns and audience direction designed to bring relevant enquiries to your business.',
    serviceOption: 'Digital Marketing',
  },
  {
    index: '03',
    title: 'SEO Optimization',
    description:
      'Search-friendly site structure, metadata and content foundations that help customers discover your brand organically.',
    serviceOption: 'SEO Optimization',
  },
  {
    index: '04',
    title: 'Social Media Management',
    description:
      'Consistent content planning, scheduling and channel direction to keep your brand active and recognisable.',
    serviceOption: 'Social Media Management',
  },
  {
    index: '05',
    title: 'Branding and Graphic Design',
    description:
      'Cohesive visual identities, digital creatives and campaign graphics tailored to reflect your business clearly.',
    serviceOption: 'Branding and Graphic Design',
  },
  {
    index: '06',
    title: 'E-commerce Website Development',
    description:
      'Structured online stores built to showcase collections, simplify browsing and turn visitors into orders.',
    serviceOption: 'E-commerce Website Development',
  },
  {
    index: '07',
    title: 'Business Website Development',
    description:
      'Purpose-built corporate and service websites that communicate credibility and convert enquiries smoothly.',
    serviceOption: 'Business Website Development',
  },
];

export const SERVICE_OPTIONS = [
  'Website Development',
  'Digital Marketing',
  'SEO Optimization',
  'Social Media Management',
  'Branding and Graphic Design',
  'E-commerce Website Development',
  'Business Website Development',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Starter — ₹3,000+',
  'Growth — ₹8,000+',
  'Premium — ₹12,000+',
  'Custom / Discuss budget',
] as const;

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  discipline: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  previewClassName: string;
  feedbackAuthor: string;
  feedbackQuote: string;
  feedbackNotice: string;
  featured?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'we3-cakes-shop',
    index: '01',
    category: 'E-commerce & business website',
    discipline: 'Website design',
    title: 'We3 Cakes Shop',
    summary:
      'A warm, product-led bakery storefront focused on showcasing cakes clearly and guiding visitors straight to order enquiries.',
    image: STUDIO_MEDIA.project1,
    alt: 'We3 Cakes Shop website project screenshot',
    previewClassName:
      'object-cover object-[center_24%] scale-[1.12] group-hover:scale-[1.16]',
    feedbackAuthor: 'Akash',
    feedbackQuote:
      'The website looks professional, showcases our products beautifully and provides a smooth browsing experience.',
    feedbackNotice:
      'Sample content — not a verified customer testimonial until approved.',
    featured: true,
  },
  {
    id: 'jannu-cakes',
    index: '02',
    category: 'Business website',
    discipline: 'Web design',
    title: 'Jannu Cakes',
    summary:
      'A clean bakery website with a focused hero introduction, visual product highlight and straightforward order actions.',
    image: STUDIO_MEDIA.project2,
    alt: 'Jannu Cakes website project screenshot',
    previewClassName:
      'object-cover object-[center_22%] scale-[1.12] group-hover:scale-[1.16]',
    feedbackAuthor: 'Karthik',
    feedbackQuote:
      'A clean and attractive website that makes our bakery brand look more professional online.',
    feedbackNotice:
      'Sample content — not a verified customer testimonial until approved.',
  },
  {
    id: 'fashion-hub',
    index: '03',
    category: 'Online store',
    discipline: 'E-commerce',
    title: 'Fashion Hub',
    summary:
      'A modern men’s fashion storefront designed to bring collections, categories and promotional highlights together clearly.',
    image: STUDIO_MEDIA.project3,
    alt: 'Fashion Hub online store project screenshot',
    previewClassName:
      'object-cover object-[center_12%] scale-[1.03] group-hover:scale-[1.06]',
    feedbackAuthor: 'Sanjay',
    feedbackQuote:
      'The website has a modern design and makes it easy for customers to explore our collection.',
    feedbackNotice:
      'Sample content — not a verified customer testimonial until approved.',
  },
];

export interface PricingPackage {
  index: string;
  tier: string;
  name: string;
  price: string;
  budgetOption: (typeof BUDGET_OPTIONS)[number];
  planLabel: string;
  description: string;
  features: string[];
  featured?: boolean;
}

export const PACKAGES: PricingPackage[] = [
  {
    index: '01',
    tier: 'Essential',
    name: 'Starter',
    price: '₹3,000',
    budgetOption: 'Starter — ₹3,000+',
    planLabel: 'Starter (₹3,000 starting price)',
    description:
      'Starting package for individuals and small businesses.',
    features: [
      'Single-page responsive website',
      'Mobile-friendly layout',
      'Contact & WhatsApp integration',
      'Basic on-page SEO setup',
    ],
  },
  {
    index: '02',
    tier: 'Recommended',
    name: 'Growth',
    price: '₹8,000',
    budgetOption: 'Growth — ₹8,000+',
    planLabel: 'Growth (₹8,000 starting price)',
    description:
      'Professional website package for growing businesses.',
    features: [
      'Up to 5 website sections or pages',
      'Custom visual direction',
      'Enquiry form email delivery',
      'On-page SEO foundations',
      'Social media & WhatsApp links',
    ],
    featured: true,
  },
  {
    index: '03',
    tier: 'Complete',
    name: 'Premium',
    price: '₹12,000',
    budgetOption: 'Premium — ₹12,000+',
    planLabel: 'Premium (₹12,000 starting price)',
    description:
      'Advanced website package with additional features and customization.',
    features: [
      'Custom multi-section website',
      'Advanced UI and interactions',
      'Custom enquiry & lead workflow',
      'SEO-ready technical structure',
      'Priority launch support',
    ],
  },
];

export interface TeamMember {
  index: string;
  roleLabel: string;
  name: string;
  description: string;
  phoneDisplay: string;
  phoneHref: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    index: '01',
    roleLabel: 'OWNER',
    name: 'P. Praveen',
    description: 'Owner · Client communication & digital projects',
    phoneDisplay: '+91 86106 69460',
    phoneHref: 'tel:8610669460',
  },
  {
    index: '02',
    roleLabel: 'OWNER',
    name: 'Arief',
    description: 'Owner · Project coordination & creative direction',
    phoneDisplay: '+91 99945 00615',
    phoneHref: 'tel:9994500615',
  },
];
