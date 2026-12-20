import type { CategoryId } from './categories';

import blazerImg from '../assets/images/dizara_prod_blazer_1797758051789.jpg';
import trenchImg from '../assets/images/dizara_prod_trench_1797758053127.jpg';
import hoodieImg from '../assets/images/dizara_prod_hoodie_1797758051108.jpg';
import sportSetImg from '../assets/images/dizara_prod_sport_set_1797758053580.jpg';
import miniBagSvg from '../assets/images/dizara_mini_bag.svg';
import trousersSvg from '../assets/images/dizara_trousers.svg';
import knitSweaterSvg from '../assets/images/dizara_knit_sweater.svg';
import sportBagSvg from '../assets/images/dizara_sport_bag.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-blazer',
    title: 'کت بلیزر',
    coverImage: blazerImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-blz-1',
        headline: 'کت بلیزر اورسایز مشکی',
        caption: 'انتخابی شیک برای استایل رسمی، کژوال و ترکیب با شلوار پارچه‌ای وایدلگ.',
        accentLabel: 'مانتو و کت',
        targetProductId: 'dz-tailored-blazer',
        gradientClass: 'from-[#141416] via-[#222226] to-[#3b0608]',
      },
      {
        id: 'st-blz-2',
        headline: 'انتخاب سایز و رنگ در صفحه محصول',
        caption: 'جزئیات تن‌خور، جدول مشخصات نمونه و سایزهای موجود در صفحه کالا قابل بررسی است.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'dz-tailored-blazer',
        gradientClass: 'from-[#141416] via-[#3d080b] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-sport',
    title: 'دیزارا اسپرت',
    coverImage: sportSetImg,
    badge: 'ورزشی',
    slides: [
      {
        id: 'st-sp-1',
        headline: 'لاین تخصصی dizara_sport',
        caption: 'ست‌های تمرینی دو تکه با پارچه کشسان تنفس‌پذیر مناسب باشگاه و پیلاتس.',
        accentLabel: 'dizara_sport',
        targetProductId: 'dz-sport-seamless-set',
        targetCategory: 'sport',
        gradientClass: 'from-[#141416] via-[#2a0709] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی فصل',
    coverImage: hoodieImg,
    badge: 'ترند',
    slides: [
      {
        id: 'st-hd-1',
        headline: 'هودی اورسایز زرشکی دیزارا',
        caption: 'گرمای دلپذیر، سرشانه افتاده و رنگ شاخص برای استایل‌های کژوال جوان‌پسند.',
        accentLabel: 'بافت و هودی',
        targetProductId: 'dz-crimson-hoodie',
        gradientClass: 'from-[#280609] via-[#5c0b10] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ کت',
    coverImage: trenchImg,
    slides: [
      {
        id: 'st-tr-1',
        headline: 'ترنچ کت کرم کمربنددار',
        caption: 'قطعه کلاسیک و ماندگار کمد کپسولی، مناسب روزهای خنک و استایل شهری.',
        accentLabel: 'استایل فصلی',
        targetProductId: 'dz-sand-trench',
        gradientClass: 'from-[#1f1b17] via-[#2d261f] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-trousers',
    title: 'شلوار واید',
    coverImage: trousersSvg,
    slides: [
      {
        id: 'st-ts-1',
        headline: 'شلوار پارچه‌ای وایدلگ پیلی‌دار',
        caption: 'فاق بلند و افت پارچه روان برای خلق استایلی کشیده و مدرن.',
        accentLabel: 'شلوار و جین',
        targetProductId: 'dz-wide-trousers',
        gradientClass: 'from-[#141416] via-[#26262b] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-knit',
    title: 'بافت کرم',
    coverImage: knitSweaterSvg,
    slides: [
      {
        id: 'st-kn-1',
        headline: 'بافت نیم‌اسکی لطیف',
        caption: 'ایده‌آل برای لایه‌بندی زیر ترنچ‌کت و کت بلیزر در پاییز و زمستان.',
        accentLabel: 'کمد کپسولی',
        targetProductId: 'dz-ribbed-knit',
        gradientClass: 'from-[#221f1c] via-[#1c1c20] to-[#141416]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف مینی',
    coverImage: miniBagSvg,
    slides: [
      {
        id: 'st-bg-1',
        headline: 'کیف دوشی مینی با جزئیات قرمز',
        caption: 'جمع‌وجور، مینیمال و هماهنگ با استایل‌های رسمی و روزمره.',
        accentLabel: 'اکسسوری',
        targetProductId: 'dz-mini-bag',
        gradientClass: 'from-[#141416] via-[#1f1f24] to-[#3a0709]',
      },
    ],
  },
  {
    id: 'story-duffel',
    title: 'ساک باشگاه',
    coverImage: sportBagSvg,
    slides: [
      {
        id: 'st-df-1',
        headline: 'ساک ورزشی دیزارا اسپرت',
        caption: 'جادار، سبک و مقاوم با زیپ قرمز متمایز مخصوص تمرینات روزانه.',
        accentLabel: 'dizara_sport',
        targetProductId: 'dz-sport-duffel',
        gradientClass: 'from-[#141416] via-[#2f080a] to-[#141416]',
      },
    ],
  },
];
