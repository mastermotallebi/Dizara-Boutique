export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'knitwear'
  | 'bottoms'
  | 'sport'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک زنانه، استایل روزمره و اسپرت بوتیک دیزارا',
  },
  {
    id: 'outerwear',
    title: 'مانتو و کت',
    shortTitle: 'کت و مانتو',
    description: 'کت‌های بلیزر مزونی، ترنچ‌کت و مدل‌های شیک فصلی',
  },
  {
    id: 'knitwear',
    title: 'بافت و هودی',
    shortTitle: 'بافت و هودی',
    description: 'هودی‌های اورسایز پنبه‌ای و بافت‌های یقه اسکی مینیمال',
  },
  {
    id: 'bottoms',
    title: 'شلوار و جین',
    shortTitle: 'شلوار',
    description: 'شلوارهای پارچه‌ای وایدلگ و جین‌های بگ و استریت',
  },
  {
    id: 'sport',
    title: 'دیزارا اسپرت',
    shortTitle: 'اسپرت',
    description: 'پوشاک تخصصی ورزشی و ست‌های تمرینی (dizara_sport)',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف دوشی مینی، ساک ورزشی و کلاه استایل کژوال',
  },
];
