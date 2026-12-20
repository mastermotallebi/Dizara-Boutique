export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
  logoBg: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  location: string;
  shippingScope: string;
  sportPageHandle: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const resolvedLogoUrl = `${import.meta.env.BASE_URL}assets/aistudio/817624926_17906355027486545_3448106530385258762_n_8f3b922e.jpg`;

export const BRAND: BrandConfig = {
  id: 'dizara',
  persianName: 'بوتیک دیزارا',
  latinName: 'DIZARA',
  domainTitle: 'پوشاک زنانه و استایل اسپرت',
  slogan: 'استایل خاص، از روزمره تا اسپرت',
  description:
    'بوتیک دیزارا مرجع خرید حضوری و آنلاین انواع پوشاک زنانه، استایل‌های شیک، کژوال و ترند روز در همدان (پاساژ سعیدیه) همراه با پیج تخصصی پوشاک ورزشی دیزارا اسپرت و ارسال به سراسر ایران.',
  location: 'همدان، پاساژ سعیدیه',
  shippingScope: 'ارسال به سراسر ایران',
  sportPageHandle: 'dizara_sport',
  previewNotice:
    'پیش‌نمایش طراحی فروشگاه؛ محصولات، سایزها، موجودی و قیمت‌های نمایش‌داده‌شده نمونه هستند.',
  logoUrl: resolvedLogoUrl,
  palette: {
    primary: '#e60000',
    primaryHover: '#c20000',
    primarySoft: 'rgba(230, 0, 0, 0.08)',
    secondary: '#18181b',
    background: '#f5f4f4',
    surface: '#ffffff',
    surfaceAlt: '#ecebeb',
    text: '#141416',
    muted: '#63636a',
    border: '#e2e0e0',
    dark: '#141416',
    darkElevated: '#202024',
    logoBg: '#e4e4e4',
  },
  searchKeywords: [
    'کت بلیزر',
    'ترنچ کت',
    'هودی اورسایز',
    'ست ورزشی',
    'شلوار واید لگ',
    'کیف دوشی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
  root.style.setProperty('--brand-logo-bg', palette.logoBg);
}
