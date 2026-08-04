import raw from './site.json';

export interface ProductColor { name: string; sw: string; img: string | null }
export interface QtyTier { q: number; h: string; badge: string | null; s: string; now: string; was: string | null; unit: string; tipp: boolean }
export interface GalleryImg { src: string; alt: string }
export interface Feature { num: string; h3: string; p: string; img: string | null; alt: string | null; cap: string | null; phLabel: string | null }
export interface CrossItem { slug: string; h3: string; sub: string; price: string; img: string | null; alt: string | null; soon: boolean }

export interface Product {
  slug: string;
  metaTitle: string; metaDescription: string | null; canonical: string | null;
  eyebrow: string | null; h1: string; lead: string | null;
  priceText: string; priceSmall: string | null;
  variantId: string | null; cartName?: string; price?: number;
  colors: ProductColor[];
  tiers: QtyTier[];
  soon: boolean; soonLabel: string | null; colornote: string | null;
  trust: string[]; pays: string[];
  gallery: GalleryImg[]; galleryPlaceholder: boolean;
  video?: { src: string; poster: string; aria: string } | null;
  features: Feature[];
  specsTitle: string | null; specs: string[][];
  faq: { q: string; a: string }[];
  gpsr?: { product: string | null; safety: string | null; title: string | null; eyebrow: string | null };
  extraSections: string[];
  cross: CrossItem[];
}

export interface HomeData {
  heroEyebrow: string; heroH1: string; heroLead: string;
  heroCtas: { text: string; href: string; cls: string }[];
  statementEyebrow: string; statement: string; statementKw: string[];
  quote: string; quoteCite: string;
  spotlight: { eyebrow: string; h2: string; lead: string; price: string; cta: string; href: string; img: string; alt: string };
  values: { b: string; s: string; svg: string }[];
  storyEyebrow: string; storyH2: string; storyPs: string[];
  storySig: { name: string; rolle: string; mail: string };
  storyImg: { src: string; alt: string; srcsetWebp: string | null; sizes: string | null };
  ctaH2: string; ctaP: string; ctaBtn: string; ctaHref: string;
  shopHeadAvailable: string; shopLeadAvailable: string;
  shopHeadSoon: string; shopLeadSoon: string;
  cards: (CrossItem & { tag: string | null; cta: string })[];
}

export interface LegalPage { slug: string; metaTitle: string; metaDescription: string | null; html: string }

interface SiteData { products: Product[]; home: HomeData; legal: LegalPage[] }

const site = raw as unknown as SiteData;

export const products = site.products;
export const home = site.home;
export const legalPages = site.legal;

export const bySlug = (slug: string | undefined) => products.find((p) => p.slug === slug);
export const available = products.filter((p) => !p.soon && p.variantId);
export const comingSoon = products.filter((p) => p.soon);
export const legalBySlug = (slug: string | undefined) => legalPages.find((l) => l.slug === slug);

/** Bildpfad → absolute URL + WebP-Quelle (wie auf den alten Seiten) */
export const imgUrl = (src: string | null | undefined) => (src ? (src.startsWith('/') ? src : `/${src}`) : '');
export const webpUrl = (src: string | null | undefined) => imgUrl(src).replace(/\.jpe?g$/i, '.webp');

export const euro = (n: number) => n.toFixed(2).replace('.', ',') + ' €';
