import type { CategoryId } from './categories';

import blazerImg from '../assets/images/dizara_prod_blazer_1797758051789.jpg';
import trenchImg from '../assets/images/dizara_prod_trench_1797758053127.jpg';
import hoodieImg from '../assets/images/dizara_prod_hoodie_1797758051108.jpg';
import sportSetImg from '../assets/images/dizara_prod_sport_set_1797758053580.jpg';
import trousersSvg from '../assets/images/dizara_trousers.svg';
import knitSweaterSvg from '../assets/images/dizara_knit_sweater.svg';
import miniBagSvg from '../assets/images/dizara_mini_bag.svg';
import sportCoordSvg from '../assets/images/dizara_sport_coord.svg';
import sportBagSvg from '../assets/images/dizara_sport_bag.svg';
import denimJeansSvg from '../assets/images/dizara_denim_jeans.svg';
import sportCapSvg from '../assets/images/dizara_sport_cap.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'dz-tailored-blazer',
    title: 'کت بلیزر زنانه اورسایز مشکی دیزارا',
    englishModel: 'DIZARA Tailored Blazer',
    brandName: 'DIZARA',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو و کت',
    image: blazerImg,
    gallery: [blazerImg, trousersSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن جدید',
    bestSellerRank: 1,
    shortDescription:
      'کت بلیزر ساختاریافته با برش تمیز، یقه انگلیسی کلاسیک و آستردوزی کامل مناسب استایل رسمی و کژوال.',
    fullDescription:
      'این مدل نمونه برای نمایش جزئیات انتخاب رنگ و سایز در بوتیک دیزارا تنظیم شده است. ایستایی شانه مناسب، دکمه‌های مات هم‌رنگ و دوخت تمیز این کت را برای ست‌کردن با شلوار پارچه‌ای وایدلگ یا جین استریت ایده‌آل می‌کند. اطلاعات قیمت و موجودی نمایشی هستند.',
    variants: [
      {
        id: 'blz-black-s',
        label: 'مشکی کلاسیک · سایز S',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size S (36-38)',
        price: 2680000,
        originalPrice: 2980000,
        stock: 6,
        image: blazerImg,
      },
      {
        id: 'blz-black-m',
        label: 'مشکی کلاسیک · سایز M',
        colorName: 'مشکی کلاسیک',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size M (38-40)',
        price: 2680000,
        originalPrice: 2980000,
        stock: 4,
        image: blazerImg,
      },
      {
        id: 'blz-charcoal-l',
        label: 'ذغالی مات · سایز L',
        colorName: 'ذغالی مات',
        colorHex: '#3f3f46',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size L (42-44)',
        price: 2780000,
        stock: 0,
        image: blazerImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کرپ پشمی ترک با آستر کامل ساتن مات' },
      { label: 'تن‌خور / قواره', value: 'اورسایز ساختاریافته (Relaxed Fit)' },
      { label: 'قد کت (تقریبی)', value: '۷۴ سانتی‌متر' },
      { label: 'نوع بسته شدن', value: 'دکمه دوبل مات هم‌رنگ' },
      { label: 'نحوه شست‌وشو', value: 'خشک‌شویی با دمای پایین توصیه می‌شود' },
    ],
    faqs: [
      {
        question: 'آیا امکان پرو حضوری این مدل وجود دارد؟',
        answer:
          'در اطلاعات واقعی فروشگاه، خرید حضوری در همدان، پاساژ سعیدیه فعال است و همچنین سفارش‌ها به سراسر ایران ارسال می‌شوند.',
      },
      {
        question: 'قواره این کت بلیزر آزاد است یا جذب؟',
        answer:
          'این مدل نمونه با قواره اورسایز طراحی شده است؛ اگر تن‌خور جذب‌تر می‌پسندید می‌توانید یک سایز کوچک‌تر انتخاب کنید.',
      },
    ],
  },
  {
    id: 'dz-sand-trench',
    title: 'ترنچ کت کمربنددار زنانه کرم خاکی دیزارا',
    englishModel: 'DIZARA Sand Trench Coat',
    brandName: 'DIZARA',
    categoryId: 'outerwear',
    categoryLabel: 'مانتو و کت',
    image: trenchImg,
    gallery: [trenchImg, miniBagSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب فصل',
    bestSellerRank: 2,
    shortDescription:
      'ترنچ کت کلاسیک با کمربند قابل تنظیم، دکمه‌های طرح شاخ و ایستایی مرتب برای استایل روزمره و شیک.',
    fullDescription:
      'ترنچ‌کت کرم یکی از پایه‌های اصلی کمد کپسولی بانوان است. این محصول نمونه با بند تنظیم مچ، جیب‌های کناری کاربردی و پارچه گاباردین مقاوم برای روزهای خنک و استایل‌های پاییزی و بهاری معرفی شده است.',
    variants: [
      {
        id: 'trn-sand-m',
        label: 'کرم خاکی · سایز M',
        colorName: 'کرم خاکی',
        colorHex: '#c8b398',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size M (38-40)',
        price: 3150000,
        originalPrice: 3490000,
        stock: 5,
        image: trenchImg,
      },
      {
        id: 'trn-sand-l',
        label: 'کرم خاکی · سایز L',
        colorName: 'کرم خاکی',
        colorHex: '#c8b398',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size L (40-42)',
        price: 3150000,
        stock: 3,
        image: trenchImg,
      },
      {
        id: 'trn-stone-xl',
        label: 'بژ سنگی · سایز XL',
        colorName: 'بژ سنگی',
        colorHex: '#a89a88',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size XL (44)',
        price: 3250000,
        stock: 2,
        image: trenchImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین پنبه‌ای با ایستایی متوسط' },
      { label: 'تن‌خور / قواره', value: 'آزاد همراه با کمربند کمر و سگک فلزی' },
      { label: 'قد کار (تقریبی)', value: '۱۰۵ سانتی‌متر' },
      { label: 'جزئیات', value: 'یقه برگردان پهن، اپل شانه و مچ بنددار' },
    ],
    faqs: [
      {
        question: 'چطور ترنچ کت را نگهداری و اتو کنیم؟',
        answer:
          'استفاده از بخارگر عمودی یا اتوکشی با دمای متوسط از پشت پارچه کمک می‌کند ایستایی یقه و کمربند حفظ شود.',
      },
    ],
  },
  {
    id: 'dz-crimson-hoodie',
    title: 'هودی اورسایز پنبه‌ای زرشکی دیزارا',
    englishModel: 'DIZARA Heavyweight Hoodie',
    brandName: 'DIZARA',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و هودی',
    image: hoodieImg,
    gallery: [hoodieImg, denimJeansSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'استایل کژوال',
    bestSellerRank: 3,
    shortDescription:
      'هودی توکرکی سنگین‌وزن با کلاه دولایه، جیب کانگورویی و رنگ خاص زرشکی هماهنگ با هویت دیزارا.',
    fullDescription:
      'هودی اورسایز پنبه‌ای گزینه‌ای راحت و پرانرژی برای استایل خیابانی، دانشگاه و روزمره است. دوخت تمیز سرشانه افتاده و کشباف باکیفیت مچ و پایین لباس باعث حفظ فرم پس از شست‌وشو می‌شود.',
    variants: [
      {
        id: 'hd-crimson-1',
        label: 'زرشکی · فری‌سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'زرشکی دیزارا',
        colorHex: '#9e1120',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Free Size 1 (36-40)',
        price: 1480000,
        originalPrice: 1690000,
        stock: 9,
        image: hoodieImg,
      },
      {
        id: 'hd-crimson-2',
        label: 'زرشکی · فری‌سایز ۲ (۴۲ تا ۴۶)',
        colorName: 'زرشکی دیزارا',
        colorHex: '#9e1120',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Free Size 2 (42-46)',
        price: 1480000,
        stock: 7,
        image: hoodieImg,
      },
      {
        id: 'hd-black-1',
        label: 'مشکی · فری‌سایز ۱ (۳۶ تا ۴۰)',
        colorName: 'مشکی ذغالی',
        colorHex: '#18181b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Free Size 1 (36-40)',
        price: 1450000,
        stock: 4,
        image: hoodieImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه‌ای توکرکی ضخیم' },
      { label: 'تن‌خور / قواره', value: 'اورسایز و سرشانه افتاده (Oversized)' },
      { label: 'نوع کلاه', value: 'دولایه ساختاریافته بدون بند مزاحم' },
      { label: 'دمای شست‌وشو', value: 'شست‌وشو با آب سرد و به صورت پشت‌ورو' },
    ],
    faqs: [
      {
        question: 'آیا این هودی پرز می‌دهد؟',
        answer:
          'در اطلاعات نمونه این کار با پارچه دورس پنبه‌ای درج شده است؛ شست‌وشوی اولیه جداگانه با آب سرد توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'dz-sport-seamless-set',
    title: 'ست ورزشی زنانه دو تکه زیپ‌دار دیزارا اسپرت',
    englishModel: 'DIZARA SPORT Seamless Set',
    brandName: 'dizara_sport',
    categoryId: 'sport',
    categoryLabel: 'دیزارا اسپرت',
    image: sportSetImg,
    gallery: [sportSetImg, sportBagSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'dizara_sport',
    bestSellerRank: 4,
    shortDescription:
      'ست تمرینی شامل ژاکت کوتاه زیپ‌دار با جای شست و لگ کمر بلند فاق‌دار، مناسب باشگاه و دویدن.',
    fullDescription:
      'محصول شاخص بخش تخصصی دیزارا اسپرت (dizara_sport) با پارچه کشسان و تنفس‌پذیر. طراحی خطوط بدن‌نما و کمر پهن باعث ایستایی مطمئن حین حرکات ورزشی، پیلاتس و تمرینات روزانه می‌شود.',
    variants: [
      {
        id: 'sp-charcoal-s',
        label: 'ذغالی ملانژ · سایز S',
        colorName: 'ذغالی ملانژ',
        colorHex: '#2f3036',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size S (36)',
        price: 1890000,
        originalPrice: 2150000,
        stock: 8,
        image: sportSetImg,
      },
      {
        id: 'sp-charcoal-m',
        label: 'ذغالی ملانژ · سایز M',
        colorName: 'ذغالی ملانژ',
        colorHex: '#2f3036',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size M (38-40)',
        price: 1890000,
        originalPrice: 2150000,
        stock: 6,
        image: sportSetImg,
      },
      {
        id: 'sp-black-l',
        label: 'مشکی مات · سایز L',
        colorName: 'مشکی مات',
        colorHex: '#111113',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size L (42)',
        price: 1950000,
        stock: 3,
        image: sportSetImg,
      },
    ],
    specs: [
      { label: 'لاین تخصصی', value: 'دیزارا اسپرت (dizara_sport)' },
      { label: 'جنس پارچه (نمونه)', value: 'نایلون و اسپندکس کشسان تنفس‌پذیر' },
      { label: 'اجزای ست', value: 'ژاکت کراپ زیپ‌دار + لگ فاق‌بلند بدون دید' },
      { label: 'کاربرد پیشنهادی', value: 'باشگاه، پیلاتس، یوگا و پیاده‌روی' },
    ],
    faqs: [
      {
        question: 'آیا لگ این ست حین تمرین دید دارد؟',
        answer:
          'مدل نمونه از پارچه ورزشی متراکم و مات انتخاب شده است که هنگام کشش فرم خود را حفظ می‌کند.',
      },
      {
        question: 'محصولات بیشتر ورزشی را کجا ببینیم؟',
        answer:
          'تمام کالکشن‌های ورزشی از طریق پیج تخصصی dizara_sport و دسته دیزارا اسپرت معرفی می‌شوند.',
      },
    ],
  },
  {
    id: 'dz-wide-trousers',
    title: 'شلوار پارچه‌ای وایدلگ پیلی‌دار مشکی دیزارا',
    englishModel: 'DIZARA Wide-Leg Trousers',
    brandName: 'DIZARA',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و جین',
    image: trousersSvg,
    gallery: [trousersSvg, blazerImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'شلوار پارچه‌ای فاق‌بلند با پیلی جلو و دمپای گشاد، مناسب ست‌شدن با کت بلیزر و کراپ‌تاپ.',
    fullDescription:
      'شلوار وایدلگ پیلی‌دار با افت پارچه روان و قد بلند، ظاهری کشیده و مدرن می‌سازد و برای استایل‌های نیمه‌رسمی، دانشگاه و مهمانی کاربرد فراوان دارد.',
    variants: [
      {
        id: 'tr-black-38',
        label: 'مشکی · سایز ۳۸',
        colorName: 'مشکی',
        colorHex: '#1c1c20',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size 38',
        price: 1290000,
        stock: 11,
        image: trousersSvg,
      },
      {
        id: 'tr-black-40',
        label: 'مشکی · سایز ۴۰',
        colorName: 'مشکی',
        colorHex: '#1c1c20',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size 40',
        price: 1290000,
        stock: 7,
        image: trousersSvg,
      },
      {
        id: 'tr-slate-42',
        label: 'خاکستری سربی · سایز ۴۲',
        colorName: 'خاکستری سربی',
        colorHex: '#4b5563',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size 42',
        price: 1320000,
        stock: 4,
        image: trousersSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'مازراتی درجه‌یک بدون چروک‌پذیری بالا' },
      { label: 'مدل فاق و پاچه', value: 'فاق بلند با دمپای گشاد (Wide-Leg)' },
      { label: 'قد شلوار (تقریبی)', value: '۱۰۶ سانتی‌متر' },
      { label: 'جیب', value: 'دو جیب مورب کاربردی در جلو' },
    ],
    faqs: [
      {
        question: 'آیا با کت بلیزر مشکی دیزارا ست می‌شود؟',
        answer:
          'بله، در تصویرگالری نمونه می‌توانید هماهنگی فرم وایدلگ با کت بلیزر را مشاهده کنید.',
      },
    ],
  },
  {
    id: 'dz-ribbed-knit',
    title: 'بافت یقه اسکی راه‌راه کرم نباتی دیزارا',
    englishModel: 'DIZARA Ribbed Knit Sweater',
    brandName: 'DIZARA',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و هودی',
    image: knitSweaterSvg,
    gallery: [knitSweaterSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'بافت نرم و لطیف با یقه نیم‌اسکی و بافت عمودی مینیمال برای لایه‌بندی زیر کت و ترنچ‌کت.',
    fullDescription:
      'رنگ کرم نباتی این بافت به‌سادگی با تمام رنگ‌های تیره، جین و زرشکی ترکیب می‌شود و گرمای متعادل و سبکی در فصول خنک ایجاد می‌کند.',
    variants: [
      {
        id: 'kn-cream-f',
        label: 'کرم نباتی · فری‌سایز',
        colorName: 'کرم نباتی',
        colorHex: '#e3ddd5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Free Size (36-42)',
        price: 1180000,
        stock: 10,
        image: knitSweaterSvg,
      },
      {
        id: 'kn-oat-f',
        label: 'نسکافه‌ای روشن · فری‌سایز',
        colorName: 'نسکافه‌ای روشن',
        colorHex: '#c2b29f',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Free Size (36-42)',
        price: 1180000,
        stock: 5,
        image: knitSweaterSvg,
      },
    ],
    specs: [
      { label: 'جنس الیاف (نمونه)', value: 'بافت اکریلیک و ویسکوز نرم ضدحساسیت' },
      { label: 'مدل یقه', value: 'یقه ایستاده نیم‌اسکی (Mock Neck)' },
      { label: 'سایزبندی', value: 'فری‌سایز مناسب ۳۶ تا ۴۲' },
    ],
    faqs: [],
  },
  {
    id: 'dz-sport-coord',
    title: 'ست تیشرت و جاگر راحتی دیزارا اسپرت',
    englishModel: 'DIZARA SPORT Lounge Co-ord',
    brandName: 'dizara_sport',
    categoryId: 'sport',
    categoryLabel: 'دیزارا اسپرت',
    image: sportCoordSvg,
    gallery: [sportCoordSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'ست اسپرت دو تکه شامل تیشرت آزاد و شلوار جاگر دمپاکش طوسی با جزئیات دوخت قرمز.',
    fullDescription:
      'گزینه‌ای عالی برای استایل روزمره اسپرت، سفر، باشگاه و دورهمی‌های دوستانه با آزادی حرکت کامل و پارچه نخی تنفس‌پذیر.',
    variants: [
      {
        id: 'sc-ash-m',
        label: 'طوسی دودی · سایز M',
        colorName: 'طوسی دودی',
        colorHex: '#52525b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size M (38-40)',
        price: 1620000,
        originalPrice: 1850000,
        stock: 6,
        image: sportCoordSvg,
      },
      {
        id: 'sc-ash-l',
        label: 'طوسی دودی · سایز L',
        colorName: 'طوسی دودی',
        colorHex: '#52525b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size L (42-44)',
        price: 1620000,
        stock: 4,
        image: sportCoordSvg,
      },
    ],
    specs: [
      { label: 'لاین تخصصی', value: 'دیزارا اسپرت (dizara_sport)' },
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه سوپر دونخ مناسب چهارفصل' },
      { label: 'اجزای ست', value: 'تیشرت باکسی + شلوار جاگر کمرکش بنددار' },
    ],
    faqs: [],
  },
  {
    id: 'dz-denim-baggy',
    title: 'شلوار جین استریت آبی شسته‌شده دیزارا',
    englishModel: 'DIZARA Straight Denim Jeans',
    brandName: 'DIZARA',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و جین',
    image: denimJeansSvg,
    gallery: [denimJeansSvg],
    hasVariants: true,
    bestSellerRank: 8,
    shortDescription:
      'شلوار جین تمام‌نخ غیرکش با فاق استاندارد و تن‌خور آزاد استریت مناسب استایل جوان‌پسند.',
    fullDescription:
      'جین استریت آبی کلاسیک با دوخت نارنجی-طلایی کنتراست، پایه اصلی ترکیب‌های اسپرت و کژوال در کنار هودی اورسایز یا کت بلیزر است.',
    variants: [
      {
        id: 'dn-blue-36',
        label: 'آبی وینتیج · سایز ۳۶',
        colorName: 'آبی وینتیج',
        colorHex: '#465d78',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size 36',
        price: 1540000,
        stock: 5,
        image: denimJeansSvg,
      },
      {
        id: 'dn-blue-38',
        label: 'آبی وینتیج · سایز ۳۸',
        colorName: 'آبی وینتیج',
        colorHex: '#465d78',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'Size 38',
        price: 1540000,
        stock: 8,
        image: denimJeansSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین ۱۰۰٪ پنبه بدون کشسانی (Rigid Denim)' },
      { label: 'قواره', value: 'راسته و آزاد (Straight / Relaxed)' },
      { label: 'قد شلوار (تقریبی)', value: '۱۰۴ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'dz-mini-bag',
    title: 'کیف دوشی مینی چرم مشکی دیزارا',
    englishModel: 'DIZARA Mini Shoulder Bag',
    brandName: 'DIZARA',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: miniBagSvg,
    gallery: [miniBagSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کیف دوشی ساختاریافته با یراق نقره‌ای مینیمال و خط طراحی قرمز در لبه در کیف.',
    fullDescription:
      'ابعاد جمع‌وجور و فضای داخلی منظم برای قرار دادن موبایل، کارت و وسایل ضروری روزانه؛ تکمیل‌کننده استایل‌های شب، کژوال و اداری.',
    variants: [
      {
        id: 'bag-black-std',
        label: 'مشکی مات · تک‌سایز',
        colorName: 'مشکی مات',
        colorHex: '#18181b',
        optionGroupLabel: 'ابعاد',
        optionValue: '22 × 14 × 7 cm',
        price: 980000,
        originalPrice: 1150000,
        stock: 9,
        image: miniBagSvg,
      },
    ],
    specs: [
      { label: 'متریال (نمونه)', value: 'چرم مصنوعی مات درجه‌یک با آستر داخلی' },
      { label: 'ابعاد تقریبی', value: '۲۲ × ۱۴ × ۷ سانتی‌متر' },
      { label: 'نوع قفل', value: 'قفل چرخشی فلزی نقره‌ای' },
    ],
    faqs: [],
  },
  {
    id: 'dz-sport-duffel',
    title: 'ساک ورزشی مشکی زیپ‌قرمز دیزارا اسپرت',
    englishModel: 'DIZARA SPORT Gym Duffel',
    brandName: 'dizara_sport',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: sportBagSvg,
    gallery: [sportBagSvg],
    hasVariants: false,
    shortDescription:
      'ساک باشگاه سبک و جادار با جیب زیپی جلو، بند دستی تقویت‌شده و زیپ قرمز متمایز.',
    fullDescription:
      'مناسب حمل ست ورزشی، کفش، حوله و قمقمه در تمرینات روزانه و سفرهای کوتاه با پارچه مقاوم در برابر سایش.',
    variants: [
      {
        id: 'duffel-black-std',
        label: 'مشکی / قرمز · تک‌سایز',
        colorName: 'مشکی با زیپ قرمز',
        colorHex: '#18181b',
        optionGroupLabel: 'گنجایش تقریبی',
        optionValue: '28 Liters',
        price: 1120000,
        stock: 6,
        image: sportBagSvg,
      },
    ],
    specs: [
      { label: 'لاین تخصصی', value: 'دیزارا اسپرت (dizara_sport)' },
      { label: 'جنس (نمونه)', value: 'برزنت ورزشی ضدآب سبک' },
      { label: 'محفظه‌ها', value: 'محفظه اصلی بزرگ + جیب زیپی بیرونی' },
    ],
    faqs: [],
  },
  {
    id: 'dz-sport-cap',
    title: 'کلاه کپ اسپرت مشکی نوار قرمز دیزارا اسپرت',
    englishModel: 'DIZARA SPORT Essential Cap',
    brandName: 'dizara_sport',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: sportCapSvg,
    gallery: [sportCapSvg],
    hasVariants: false,
    shortDescription:
      'کلاه کپ ۶ پنلی با نقاب منحنی، لبه قرمز و بند تنظیمی پشت سر مناسب پیاده‌روی و استایل خیابانی.',
    fullDescription:
      'اکسسوری سبک و کاربردی برای کامل‌کردن ست‌های ورزشی و کژوال با قابلیت تنظیم اندازه در پشت سر.',
    variants: [
      {
        id: 'cap-black-red',
        label: 'مشکی نوار قرمز · فری‌سایز',
        colorName: 'مشکی / قرمز',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز',
        optionValue: 'Adjustable Free Size',
        price: 420000,
        stock: 15,
        image: sportCapSvg,
      },
    ],
    specs: [
      { label: 'جنس (نمونه)', value: 'کتان پنبه‌ای تنفس‌پذیر' },
      { label: 'تنظیم سایز', value: 'بند قابل تنظیم پشت سر' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
