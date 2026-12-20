import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/dizara_hero_editorial_1797758050501.jpg';
import heroSportImg from '../assets/images/dizara_hero_sport_1797758051011.jpg';
import blazerImg from '../assets/images/dizara_prod_blazer_1797758051789.jpg';
import trenchImg from '../assets/images/dizara_prod_trench_1797758053127.jpg';
import hoodieImg from '../assets/images/dizara_prod_hoodie_1797758051108.jpg';
import sportSetImg from '../assets/images/dizara_prod_sport_set_1797758053580.jpg';
import miniBagSvg from '../assets/images/dizara_mini_bag.svg';
import trousersSvg from '../assets/images/dizara_trousers.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleTagMarqueeItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-boutique',
    eyebrow: 'کالکشن جدید بوتیک دیزارا · همدان، پاساژ سعیدیه',
    title: 'استایل خاص، از روزمره تا مجلسی',
    subtitle:
      'گزیده‌ای از کت‌های بلیزر مزونی، ترنچ‌کت و پوشاک ترند زنانه با خرید حضوری و ارسال به سراسر ایران',
    ctaLabel: 'مشاهده کالکشن',
    targetProductId: 'dz-tailored-blazer',
    image: heroEditorialImg,
    gradientBg: 'from-[#0d0d0f] via-[#141416] to-[#230709]',
  },
  {
    id: 'slide-sport',
    eyebrow: 'پیج تخصصی پوشاک ورزشی · dizara_sport',
    title: 'انرژی و فرم در دیزارا اسپرت',
    subtitle:
      'ست‌های تمرینی سیم‌لس، جاگرهای راحتی و ساک ورزشی برای باشگاه و استایل اسپرت روزانه',
    ctaLabel: 'ورود به دیزارا اسپرت',
    targetCategory: 'sport',
    image: heroSportImg,
    gradientBg: 'from-[#111113] via-[#1c1c20] to-[#30080a]',
  },
  {
    id: 'slide-casual',
    eyebrow: 'کژوال مدرن و جوان‌پسند',
    title: 'هودی‌های اورسایز و بافت فصل',
    subtitle:
      'رنگ‌بندی خاص، تن‌خور راحت و ترکیب آسان با شلوارهای جین استریت و وایدلگ دیزارا',
    ctaLabel: 'مشاهده بافت و هودی',
    targetCategory: 'knitwear',
    image: hoodieImg,
    gradientBg: 'from-[#141416] via-[#2b090c] to-[#141416]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'استایل شیک و رسمی',
    title: 'مانتو و کت بلیزر',
    subtitle: 'برش تمیز و قواره ترند',
    categoryId: 'outerwear',
    image: blazerImg,
    surfaceGradient: 'from-[#141416] via-[#232328] to-[#3a090b]',
  },
  {
    id: 'quad-sport',
    tag: 'dizara_sport',
    title: 'پوشاک دیزارا اسپرت',
    subtitle: 'ست تمرینی و راحتی',
    categoryId: 'sport',
    image: sportSetImg,
    surfaceGradient: 'from-[#18181b] via-[#27272a] to-[#5a0709]',
  },
  {
    id: 'quad-knit',
    tag: 'کژوال و روزمره',
    title: 'هودی و بافت نرم',
    subtitle: 'رنگ‌بندی جوان‌پسند',
    categoryId: 'knitwear',
    image: hoodieImg,
    surfaceGradient: 'from-[#220608] via-[#450a0c] to-[#141416]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل‌کننده استایل',
    title: 'کیف و اکسسوری',
    subtitle: 'مینیمال و کاربردی',
    categoryId: 'accessories',
    image: miniBagSvg,
    surfaceGradient: 'from-[#141416] via-[#1f1f24] to-[#2e2e36]',
  },
];

export const STYLE_LINES_ROW_1: StyleTagMarqueeItem[] = [
  { id: 'l-blazer', name: 'Tailored Chic', subtitle: 'کت بلیزر و استایل رسمی' },
  { id: 'l-sport', name: 'dizara_sport', subtitle: 'پوشاک تخصصی ورزشی' },
  { id: 'l-street', name: 'Street Casual', subtitle: 'هودی اورسایز و جین' },
  { id: 'l-capsule', name: 'Capsule Closet', subtitle: 'رنگ‌های خنثی و کاربردی' },
  { id: 'l-hamedan', name: 'پاساژ سعیدیه', subtitle: 'خرید حضوری در همدان' },
  { id: 'l-iran', name: 'ارسال سراسری', subtitle: 'بسته‌بندی و ارسال به کل ایران' },
];

export const STYLE_LINES_ROW_2: StyleTagMarqueeItem[] = [
  { id: 'l-trench', name: 'Autumn Layers', subtitle: 'ترنچ کت و لایه‌بندی' },
  { id: 'l-wide', name: 'Wide-Leg Fit', subtitle: 'شلوار پارچه‌ای وایدلگ' },
  { id: 'l-seamless', name: 'Seamless Move', subtitle: 'ست ورزشی کشسان' },
  { id: 'l-knit', name: 'Cozy Knits', subtitle: 'بافت‌های لطیف فصلی' },
  { id: 'l-bag', name: 'Mini Bags', subtitle: 'کیف دوشی مینیمال' },
  { id: 'l-red', name: 'DIZARA Red', subtitle: 'هویت پرانرژی و متمایز' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'مانتو، ترنچ کت و بلیزر',
    subtitle: 'ترکیب بی‌نقص با شلوارهای وایدلگ',
    categoryId: 'outerwear',
    image: trenchImg,
  },
  {
    id: 'spot-bottoms',
    title: 'شلوار وایدلگ و جین استریت',
    subtitle: 'قواره‌های آزاد و به‌روز برای استایل روزانه',
    categoryId: 'bottoms',
    image: trousersSvg,
  },
];
