import type {
  BouquetSize,
  BouquetTemplate,
  ColorTheme,
  Flower,
  Occasion,
  RibbonOption,
  WrappingOption,
} from '../types';

export const ASSETS = {
  logo: '/assets/logo-bloomify.jpg',
  bouquetBlush: '/assets/bouquet-blush.jpg',
  bouquetSunflower: '/assets/bouquet-sunflower.jpg',
  bouquetLavender: '/assets/bouquet-lavender.jpg',
  bouquetWhite: '/assets/bouquet-white.jpg',
};

export const OCCASIONS: Occasion[] = ['Wisuda', 'Ulang Tahun', 'Anniversary', 'Hari Ibu'];

export const BUDGET_MIN = 50000;
export const BUDGET_MAX = 300000;
export const BUDGET_STEP = 5000;
export const BUDGET_QUICK_PRESETS = [150000, 200000, 250000];

export const FLOWERS: Flower[] = [
  {
    id: 'rose',
    name: 'Mawar Blush Pink',
    shortName: 'Mawar',
    price: 15000,
    origin: 'Segar Lokal',
    stock: 'Tersedia',
    occasionTag: 'Cocok untuk Wisuda',
    colorGroup: 'Pink',
    swatchHex: '#ebb4c0',
    image: '/assets/flower-rose.jpg',
    bloomScale: 1.0,
    objectPosition: '42% 52%',
  },
  {
    id: 'tulip',
    name: 'Tulip Pastel Peach',
    shortName: 'Tulip',
    price: 22000,
    origin: 'Impor',
    stock: 'Stok Menipis',
    occasionTag: 'Cocok untuk Ulang Tahun',
    colorGroup: 'Peach',
    swatchHex: '#f5be9f',
    image: '/assets/flower-tulip.jpg',
    bloomScale: 0.9,
    objectPosition: '58% 44%',
  },
  {
    id: 'peony',
    name: 'Peony Soft Cream',
    shortName: 'Peony',
    price: 35000,
    origin: 'Impor',
    stock: 'Tersedia',
    occasionTag: 'Cocok untuk Anniversary',
    colorGroup: 'Putih & Krem',
    swatchHex: '#f5ede6',
    image: '/assets/flower-peony.jpg',
    bloomScale: 1.15,
    objectPosition: '50% 48%',
  },
  {
    id: 'lily',
    name: 'Lily Putih Elegan',
    shortName: 'Lily',
    price: 25000,
    origin: 'Segar Lokal',
    stock: 'Tersedia',
    occasionTag: 'Cocok untuk Hari Ibu',
    colorGroup: 'Putih & Krem',
    swatchHex: '#f2f3ec',
    image: '/assets/flower-lily.jpg',
    bloomScale: 1.12,
    objectPosition: '46% 52%',
  },
  {
    id: 'hydrangea',
    name: 'Hydrangea Lavender',
    shortName: 'Hydrangea',
    price: 30000,
    origin: 'Impor',
    stock: 'Stok Menipis',
    occasionTag: 'Cocok untuk Anniversary',
    colorGroup: 'Ungu',
    swatchHex: '#c2a6d4',
    image: '/assets/flower-hydrangea.jpg',
    bloomScale: 1.24,
    objectPosition: '54% 46%',
  },
  {
    id: 'sunflower',
    name: 'Bunga Matahari',
    shortName: 'Matahari',
    price: 18000,
    origin: 'Segar Lokal',
    stock: 'Tersedia',
    occasionTag: 'Cocok untuk Ulang Tahun',
    colorGroup: 'Kuning',
    swatchHex: '#f7c124',
    image: '/assets/flower-sunflower.jpg',
    bloomScale: 1.16,
    objectPosition: '52% 50%',
  },
  {
    id: 'babysbreath',
    name: "Baby's Breath Putih",
    shortName: "Baby's Breath",
    price: 10000,
    origin: 'Segar Lokal',
    stock: 'Tersedia',
    occasionTag: 'Cocok untuk semua momen',
    colorGroup: 'Putih & Krem',
    swatchHex: '#f7f7f2',
    image: '/assets/flower-babysbreath.jpg',
    bloomScale: 0.94,
    isFiller: true,
    objectPosition: '50% 50%',
  },
  {
    id: 'ranunculus',
    name: 'Ranunculus Butter Yellow',
    shortName: 'Ranunculus',
    price: 28000,
    origin: 'Impor',
    stock: 'Stok Habis',
    occasionTag: 'Cocok untuk Ulang Tahun',
    colorGroup: 'Kuning',
    swatchHex: '#f5d26a',
    image: '/assets/flower-ranunculus.jpg',
    bloomScale: 0.95,
    objectPosition: '46% 50%',
  },
  { id: 'rose-merah', name: 'Mawar Merah', shortName: 'Mawar Merah', price: 17000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Anniversary', colorGroup: 'Merah', swatchHex: '#b3203a', image: '/assets/flower-rose-merah.jpg', bloomScale: 1.0, objectPosition: '42% 52%' },
  { id: 'rose-ungu', name: 'Mawar Ungu', shortName: 'Mawar Ungu', price: 19000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Anniversary', colorGroup: 'Ungu', swatchHex: '#9b6bd1', image: '/assets/flower-rose-ungu.jpg', bloomScale: 1.0, objectPosition: '42% 52%' },
  { id: 'rose-oranye', name: 'Mawar Oranye', shortName: 'Mawar Oranye', price: 17000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Ulang Tahun', colorGroup: 'Peach', swatchHex: '#f08a4b', image: '/assets/flower-rose-oranye.jpg', bloomScale: 1.0, objectPosition: '42% 52%' },
  { id: 'rose-kuning', name: 'Mawar Kuning', shortName: 'Mawar Kuning', price: 16000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Wisuda', colorGroup: 'Kuning', swatchHex: '#f2d65c', image: '/assets/flower-rose-kuning.jpg', bloomScale: 1.0, objectPosition: '42% 52%' },
  { id: 'tulip-merah', name: 'Tulip Merah', shortName: 'Tulip Merah', price: 23000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Anniversary', colorGroup: 'Merah', swatchHex: '#c4263a', image: '/assets/flower-tulip-merah.jpg', bloomScale: 0.9, objectPosition: '58% 44%' },
  { id: 'tulip-pink', name: 'Tulip Pink', shortName: 'Tulip Pink', price: 22000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Hari Ibu', colorGroup: 'Pink', swatchHex: '#ee8fb4', image: '/assets/flower-tulip-pink.jpg', bloomScale: 0.9, objectPosition: '58% 44%' },
  { id: 'tulip-ungu', name: 'Tulip Ungu', shortName: 'Tulip Ungu', price: 24000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Wisuda', colorGroup: 'Ungu', swatchHex: '#9a76d0', image: '/assets/flower-tulip-ungu.jpg', bloomScale: 0.9, objectPosition: '58% 44%' },
  { id: 'tulip-kuning', name: 'Tulip Kuning', shortName: 'Tulip Kuning', price: 22000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Ulang Tahun', colorGroup: 'Kuning', swatchHex: '#f3d35a', image: '/assets/flower-tulip-kuning.jpg', bloomScale: 0.9, objectPosition: '58% 44%' },
  { id: 'hydrangea-biru', name: 'Hydrangea Biru', shortName: 'Hydrangea Biru', price: 32000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Wisuda', colorGroup: 'Biru', swatchHex: '#93acd6', image: '/assets/flower-hydrangea-biru.jpg', bloomScale: 1.24, objectPosition: '50% 50%' },
  { id: 'hydrangea-pink', name: 'Hydrangea Pink', shortName: 'Hydrangea Pink', price: 32000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Hari Ibu', colorGroup: 'Pink', swatchHex: '#d9a9c4', image: '/assets/flower-hydrangea-pink.jpg', bloomScale: 1.24, objectPosition: '54% 46%' },
  { id: 'lily-pink', name: 'Lily Pink', shortName: 'Lily Pink', price: 26000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk Hari Ibu', colorGroup: 'Pink', swatchHex: '#f08cb0', image: '/assets/flower-lily-pink.jpg', bloomScale: 1.12, objectPosition: '50% 30%' },
  { id: 'lily-oranye', name: 'Lily Oranye', shortName: 'Lily Oranye', price: 26000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Ulang Tahun', colorGroup: 'Peach', swatchHex: '#f08436', image: '/assets/flower-lily-oranye.jpg', bloomScale: 1.12, objectPosition: '50% 30%' },
  { id: 'lily-kuning', name: 'Lily Kuning', shortName: 'Lily Kuning', price: 25000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Wisuda', colorGroup: 'Kuning', swatchHex: '#f4d24a', image: '/assets/flower-lily-kuning.jpg', bloomScale: 1.12, objectPosition: '50% 30%' },
  { id: 'anggrek-putih', name: 'Anggrek Putih', shortName: 'Anggrek Putih', price: 35000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Hari Ibu', colorGroup: 'Putih & Krem', swatchHex: '#f4f1ea', image: '/assets/flower-anggrek-putih.jpg', bloomScale: 1.1, objectPosition: '50% 30%' },
  { id: 'anggrek-ungu', name: 'Anggrek Ungu', shortName: 'Anggrek Ungu', price: 38000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk Anniversary', colorGroup: 'Ungu', swatchHex: '#a44fbe', image: '/assets/flower-anggrek-ungu.jpg', bloomScale: 1.1, objectPosition: '50% 30%' },
  { id: 'daun-eucalyptus', name: 'Daun Eucalyptus', shortName: 'Daun Eucalyptus', price: 8000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#8fae9c', image: '/assets/flower-daun-eucalyptus.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 50%' },
  { id: 'daun-pakis', name: 'Daun Pakis', shortName: 'Daun Pakis', price: 5000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#4f8a3e', image: '/assets/flower-daun-pakis.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 30%' },
  { id: 'daun-ruscus', name: 'Daun Ruscus', shortName: 'Daun Ruscus', price: 6000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#3f7a3a', image: '/assets/flower-daun-ruscus.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 30%' },
  { id: 'daun-monstera', name: 'Daun Monstera', shortName: 'Daun Monstera', price: 7000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#356b39', image: '/assets/flower-daun-monstera.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 30%' },
  { id: 'peony-coral', name: 'Peony Coral', shortName: 'Peony Coral', price: 38000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Peach', swatchHex: '#f4948f', image: '/assets/flower-peony-coral.jpg', bloomScale: 1.15, objectPosition: '50% 50%' },
  { id: 'lisianthus', name: 'Lisianthus Putih', shortName: 'Lisianthus', price: 20000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Putih & Krem', swatchHex: '#f8f7ee', image: '/assets/flower-lisianthus.jpg', bloomScale: 1.0, objectPosition: '50% 50%' },
  { id: 'dusty-miller', name: 'Dusty Miller', shortName: 'Dusty Miller', price: 11000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#c3cec3', image: '/assets/flower-dusty-miller.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 50%' },
  { id: 'asparagus', name: 'Daun Asparagus', shortName: 'Asparagus', price: 8000, origin: 'Segar Lokal', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#86a65c', image: '/assets/flower-asparagus.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 50%' },
  { id: 'eucalyptus-seeded', name: 'Eucalyptus Berbiji', shortName: 'Euca Biji', price: 14000, origin: 'Impor', stock: 'Tersedia', occasionTag: 'Cocok untuk semua momen', colorGroup: 'Hijau', swatchHex: '#8a9d7e', image: '/assets/flower-eucalyptus-seeded.jpg', bloomScale: 1.0, isLeaf: true, objectPosition: '50% 50%' },
];

/** Mixes a hex colour toward white (amount > 0) or black (amount < 0) */
function shade(hex: string, amount: number): string {
  const target = amount > 0 ? 255 : 0;
  const t = Math.abs(amount);
  const parts = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16);
    return Math.round(v + (target - v) * t).toString(16).padStart(2, '0');
  });
  return `#${parts.join('')}`;
}

function makeWrapping(id: string, name: string, hex: string) {
  return {
    id, name, price: 9000, hex,
    shadowHex: shade(hex, -0.14),
    highlightHex: shade(hex, 0.45),
    borderHex: shade(hex, -0.1),
    stageTint: `linear-gradient(155deg, ${shade(hex, 0.88)} 0%, ${shade(hex, 0.78)} 55%, ${shade(hex, 0.66)} 100%)`,
  };
}

function makeRibbon(id: string, name: string, hex: string) {
  return { id, name, price: 5000, hex, darkHex: shade(hex, -0.3), highlightHex: shade(hex, 0.35) };
}

export const WRAP_STYLES = [
  { id: 'korea', name: 'Korea Lipat', price: 0 },
  { id: 'kerucut', name: 'Kerucut', price: 0 },
  { id: 'bulat', name: 'Bulat Ruffle', price: 3000 },
  { id: 'kipas', name: 'Kipas Lebar', price: 4000 },
  { id: 'kotak', name: 'Kotak Bunga', price: 15000 },
  { id: 'keranjang', name: 'Keranjang', price: 20000 },
];

export const RIBBON_STYLES = [
  { id: 'ganda', name: 'Pita Ganda', price: 0 },
  { id: 'simpul', name: 'Simpul Klasik', price: 0 },
  { id: 'mawar', name: 'Roset', price: 3000 },
  { id: 'panjang', name: 'Ekor Panjang', price: 2000 },
  { id: 'lilit', name: 'Lilit Susun', price: 1000 },
  { id: 'tali', name: 'Tali Tipis', price: 0 },
];

export const WRAPPINGS: WrappingOption[] = [
  {
    id: 'linen-ivory',
    name: 'Linen Ivory',
    price: 8000,
    hex: '#efe6d6',
    shadowHex: '#d5c7af',
    highlightHex: '#fbf7f0',
    borderHex: '#d9cbb4',
    stageTint: 'linear-gradient(155deg, #f3ece2 0%, #e7dccd 55%, #dfd2c0 100%)',
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    price: 8000,
    hex: '#f5c2d1',
    shadowHex: '#d79bb0',
    highlightHex: '#fdeaf0',
    borderHex: '#e3abc0',
    stageTint: 'linear-gradient(155deg, #fcf0f4 0%, #f5dde6 55%, #edd0db 100%)',
  },
  {
    id: 'kraft-beige',
    name: 'Kraft Beige',
    price: 6000,
    hex: '#d4b896',
    shadowHex: '#b2936f',
    highlightHex: '#e8d4bc',
    borderHex: '#bc9f7c',
    stageTint: 'linear-gradient(155deg, #f2ebe2 0%, #e4d7c6 55%, #d6c4ae 100%)',
  },
  {
    id: 'lilac-mist',
    name: 'Lilac Mist',
    price: 9000,
    hex: '#d9c7e3',
    shadowHex: '#b79ec7',
    highlightHex: '#f0e7f6',
    borderHex: '#c2add0',
    stageTint: 'linear-gradient(155deg, #f4eff8 0%, #e6dbef 55%, #d9cbe5 100%)',
  },
  {
    id: 'pearl-white',
    name: 'Pearl White',
    price: 10000,
    hex: '#fbf9f6',
    shadowHex: '#e1dbd2',
    highlightHex: '#ffffff',
    borderHex: '#dfd8ce',
    stageTint: 'linear-gradient(155deg, #faf8f5 0%, #f0ebe4 55%, #e5ded5 100%)',
  },
  makeWrapping('putih-susu', 'Putih Susu', '#f7f3ea'),
  makeWrapping('hitam', 'Hitam Elegan', '#3a3438'),
  makeWrapping('burgundy', 'Burgundy', '#7a2741'),
  makeWrapping('merah', 'Merah Marun', '#b23a48'),
  makeWrapping('peach', 'Peach', '#f6c3a4'),
  makeWrapping('kuning', 'Kuning Lembut', '#f4df95'),
  makeWrapping('sage', 'Sage Green', '#b5c6a8'),
  makeWrapping('mint', 'Mint', '#c3e3d4'),
  makeWrapping('biru-muda', 'Biru Muda', '#bcd5ea'),
  makeWrapping('navy', 'Navy', '#35466b'),
  makeWrapping('abu', 'Abu Mutiara', '#cfcdd1'),
];

export const RIBBONS: RibbonOption[] = [
  {
    id: 'burgundy',
    name: 'Burgundy',
    price: 5000,
    hex: '#4b1228',
    darkHex: '#2f0a18',
    highlightHex: '#7d2647',
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    price: 5000,
    hex: '#f2b8cb',
    darkHex: '#cf8ca3',
    highlightHex: '#fcd8e4',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    price: 5000,
    hex: '#b082c4',
    darkHex: '#7f5493',
    highlightHex: '#d3b2e3',
  },
  {
    id: 'cream',
    name: 'Cream',
    price: 5000,
    hex: '#f4ece0',
    darkHex: '#d4c6b0',
    highlightHex: '#ffffff',
  },
  {
    id: 'sage',
    name: 'Sage',
    price: 5000,
    hex: '#8fa986',
    darkHex: '#637d5b',
    highlightHex: '#b4cba9',
  },
  {
    id: 'champagne',
    name: 'Champagne',
    price: 5000,
    hex: '#c9a66b',
    darkHex: '#9d7c44',
    highlightHex: '#e5ca98',
  },
  makeRibbon('merah', 'Merah', '#c22b3f'),
  makeRibbon('pink', 'Hot Pink', '#e0508a'),
  makeRibbon('peach', 'Peach', '#f4b393'),
  makeRibbon('kuning', 'Kuning', '#efcb52'),
  makeRibbon('hijau', 'Hijau Botol', '#2f6b4f'),
  makeRibbon('mint', 'Mint', '#9fd4bf'),
  makeRibbon('biru', 'Biru Langit', '#86b4e0'),
  makeRibbon('navy', 'Navy', '#2b3a66'),
  makeRibbon('putih', 'Putih', '#fbfaf7'),
  makeRibbon('hitam', 'Hitam', '#2b262a'),
];

export const TEMPLATES: BouquetTemplate[] = [
  {
    id: 'pastel-blush-graduation',
    name: 'Pastel Blush Graduation',
    occasion: 'Wisuda',
    badgeText: 'Template • Wisuda',
    summary: "3 Mawar Blush, 2 Tulip Peach, Baby's Breath, Linen Ivory",
    image: ASSETS.bouquetBlush,
    stems: { rose: 3, tulip: 2, babysbreath: 3 },
    wrappingId: 'linen-ivory',
    ribbonId: 'burgundy',
    size: 'Medium',
  },
  {
    id: 'sunny-cheer-birthday',
    name: 'Sunny Cheer Birthday',
    occasion: 'Ulang Tahun',
    badgeText: 'Template • Ulang Tahun',
    summary: "3 Bunga Matahari, Baby's Breath, Kraft Beige",
    image: ASSETS.bouquetSunflower,
    stems: { sunflower: 3, babysbreath: 3 },
    wrappingId: 'kraft-beige',
    ribbonId: 'cream',
    size: 'Small',
  },
  {
    id: 'sweet-lavender-anniversary',
    name: 'Sweet Lavender Anniversary',
    occasion: 'Anniversary',
    badgeText: 'Template • Anniversary',
    summary: '2 Hydrangea Lavender, 2 Peony Soft Cream, Lilac Mist',
    image: ASSETS.bouquetLavender,
    stems: { hydrangea: 2, peony: 2, babysbreath: 3 },
    wrappingId: 'lilac-mist',
    ribbonId: 'lavender',
    size: 'Small',
  },
  {
    id: 'pure-white-elegance',
    name: 'Pure White Elegance',
    occasion: 'Hari Ibu',
    badgeText: 'Template • Hari Ibu',
    summary: "3 Lily Putih, 2 Mawar Blush, Baby's Breath, Pearl White",
    image: ASSETS.bouquetWhite,
    stems: { lily: 3, rose: 2, babysbreath: 3 },
    wrappingId: 'pearl-white',
    ribbonId: 'dusty-rose',
    size: 'Medium',
  },
];

export const COLOR_THEMES: ColorTheme[] = [
  {
    id: 'wisuda',
    name: 'Tema Wisuda',
    description: 'Lembut dan elegan, cocok untuk merayakan hari kelulusan.',
    ingredientsText: "Mawar Blush, Tulip Peach, Baby's Breath. Kertas Linen Ivory, pita Burgundy.",
    swatches: ['#f5c2d1', '#f5d2be', '#fbf9f6', '#4b1228'],
    recommendedOccasions: ['Wisuda'],
    stems: { rose: 3, tulip: 2, babysbreath: 3 },
    wrappingId: 'linen-ivory',
    ribbonId: 'burgundy',
    referenceImage: ASSETS.bouquetBlush,
  },
  {
    id: 'romantis',
    name: 'Tema Romantis',
    description: 'Hangat dan manis, pas untuk menyampaikan rasa sayang.',
    ingredientsText: "Mawar Blush, Peony Soft Cream, Baby's Breath. Kertas Dusty Rose, pita Burgundy.",
    swatches: ['#d97d9d', '#cf6e8e', '#fcebf0', '#4b1228'],
    recommendedOccasions: ['Anniversary', 'Hari Ibu'],
    stems: { rose: 3, peony: 2, babysbreath: 1 },
    wrappingId: 'dusty-rose',
    ribbonId: 'burgundy',
    referenceImage: ASSETS.bouquetBlush,
  },
  {
    id: 'pastel',
    name: 'Tema Pastel',
    description: 'Ringan dan segar dengan sentuhan lavender yang tenang.',
    ingredientsText: "Hydrangea Lavender, Tulip Peach, Baby's Breath. Kertas Lilac Mist, pita Lavender.",
    swatches: ['#b89cc4', '#cbb7d9', '#f2d9c2', '#fceef2'],
    recommendedOccasions: ['Ulang Tahun'],
    stems: { hydrangea: 2, tulip: 2, babysbreath: 1 },
    wrappingId: 'lilac-mist',
    ribbonId: 'lavender',
    referenceImage: ASSETS.bouquetLavender,
  },
];

export const SIZE_META: Record<
  BouquetSize,
  { label: string; range: string; min: number; max: number; recommendedTarget: number }
> = {
  Small: { label: 'Small', range: '3–7 tangkai', min: 3, max: 7, recommendedTarget: 5 },
  Medium: { label: 'Medium', range: '8–14 tangkai', min: 8, max: 14, recommendedTarget: 10 },
  Large: { label: 'Large', range: '15+ tangkai', min: 15, max: 40, recommendedTarget: 16 },
};

export const GREETING_SAMPLES: Record<Occasion, string[]> = {
  Wisuda: [
    'Selamat wisuda, Nadira! Bangga banget lihat kerja kerasmu selama ini. Semoga langkah-langkah berikutnya semakin menyenangkan.',
    'Akhirnya toga itu milikmu! Selamat atas kelulusannya, semoga ilmunya jadi jalan menuju hal-hal baik.',
    'Selamat wisuda, sahabat! Semua begadang dan perjuanganmu terbayar hari ini.',
  ],
  'Ulang Tahun': [
    'Selamat ulang tahun! Semoga tahun barumu penuh tawa, kesehatan, dan hal-hal kecil yang bikin hati hangat.',
    'Happy birthday! Terima kasih selalu hadir dan membawa warna di setiap hari.',
    'Selamat bertambah usia! Semoga semua doa dan rencana indahmu segera terwujud satu per satu.',
  ],
  Anniversary: [
    'Selamat anniversary, sayang. Terima kasih sudah tumbuh bersama dan selalu jadi tempat pulang paling nyaman.',
    'Setiap hari bersamamu selalu terasa istimewa. Semoga kita terus melangkah dengan penuh cinta.',
    'Happy anniversary! Bunga ini kecil dibanding rasa syukurku memilikimu di hidupku.',
  ],
  'Hari Ibu': [
    'Selamat Hari Ibu. Terima kasih atas kasih sayang tanpa batas, doa tulus, dan pelukan hangat yang selalu ada.',
    'Untuk Ibu tercinta, semoga Ibu selalu sehat, bahagia, dan dikelilingi hal-hal indah setiap hari.',
    'Tidak ada kata cukup untuk membalas kebaikan Ibu. Semoga buket kecil ini membawa senyum hari ini.',
  ],
};

export const COMPARE_PRESETS: { label: string; ids: [string, string] }[] = [
  { label: 'Mawar vs Peony', ids: ['rose', 'peony'] },
  { label: 'Tulip vs Hydrangea', ids: ['tulip', 'hydrangea'] },
  { label: 'Lily vs Matahari', ids: ['lily', 'sunflower'] },
];

export const DELIVERY_SLOTS = ['15.00–17.00', '17.00–19.00', '19.00–21.00'];

export interface FaqItem {
  q: string;
  a: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Cara Memesan',
    q: 'Apakah pesanan bisa diubah setelah dikonfirmasi?',
    a: 'Bisa, selama buket belum mulai dirangkai. Hubungi admin lewat WhatsApp di 0812-3456-7890 secepatnya dan sebutkan nomor pesananmu supaya perubahan langsung kami catat.',
  },
  {
    category: 'Kartu Ucapan',
    q: 'Bagaimana kartu ucapan yang saya tulis dicetak?',
    a: 'Pesan dicetak dengan font yang kamu pilih (Serif, Sans, atau Italic) pada kertas tebal Classic Ivory atau Soft Dusty Rose, lalu diselipkan rapi di dalam rangkaian bunga.',
  },
  {
    category: 'Smart Budget Guard',
    q: 'Apa yang terjadi kalau total melebihi budget?',
    a: 'Bar anggaran berubah merah dan menampilkan selisih harganya. Tekan "Sesuaikan Otomatis" agar sistem mengurangi tangkai paling tinggi nilainya sampai kembali masuk budget.',
  },
  {
    category: 'Pembayaran',
    q: 'Apakah ada biaya tambahan saat checkout?',
    a: 'Tidak ada. Harga yang tampil di Builder sudah termasuk bunga, kertas wrapping, pita satin, dan kartu ucapan. Tidak ada biaya tersembunyi di halaman checkout.',
  },
  {
    category: 'Pengiriman',
    q: 'Bisakah buket dikirim ke alamat orang lain?',
    a: 'Bisa. Isi nama dan nomor penerima di form checkout. Kartu ucapan ikut kami selipkan tanpa mencantumkan harga buket di dalamnya.',
  },
  {
    category: 'Pengiriman',
    q: 'Sampai kapan batas pemesanan untuk pengiriman hari ini?',
    a: 'Pesan sebelum pukul 13.00 WIB untuk pengiriman Same-Day Surabaya dengan jadwal tiba 15.00–17.00 WIB. Pesanan setelah itu dijadwalkan untuk hari berikutnya.',
  },
  {
    category: 'Pilih Bunga',
    q: 'Bagaimana cara memilih ukuran buket yang pas?',
    a: 'Small (3–7 tangkai) cocok untuk hadiah manis harian. Medium (8–14 tangkai) adalah ukuran favorit untuk wisuda dan ulang tahun. Large (15+ tangkai) tampil penuh dan mewah.',
  },
  {
    category: 'Pilih Bunga',
    q: 'Apakah warna bunga di foto sama dengan aslinya?',
    a: 'Kami selalu memilih bunga segar terbaik sesuai palet warna yang kamu pilih. Karena berasal dari alam, sedikit variasi gradasi kelopak justru membuat setiap buket unik.',
  },
  {
    category: 'Lacak Pesanan',
    q: 'Bagaimana cara melacak pesananku?',
    a: 'Buka menu Lacak Pesanan, lalu masukkan nomor pesananmu (misalnya BLM-261219-0042) untuk melihat tahap pengerjaan mulai dari diterima, dirangkai, dikirim, hingga tiba.',
  },
  {
    category: 'Cara Memesan',
    q: 'Bisakah aku membagikan pratinjau buket sebelum membayar?',
    a: 'Bisa! Di halaman Checkout maupun Lacak Pesanan terdapat tombol "Bagikan Pratinjau Buket". Kamu dapat menyembunyikan harga dan memilih apakah kartu ucapan ikut tampil.',
  },
  {
    category: 'Pilih Bunga',
    q: 'Bagaimana cara membandingkan dua bunga?',
    a: 'Di Builder, tekan tombol "Bandingkan" atau centang hingga 2 kartu bunga. Kamu akan melihat perbandingan harga, asal bunga, status stok, dan selisihnya berdampingan.',
  },
];

export const HELP_CATEGORIES = [
  'Cara Memesan',
  'Smart Budget Guard',
  'Pilih Bunga',
  'Kartu Ucapan',
  'Pengiriman',
  'Pembayaran',
  'Lacak Pesanan',
];

export function formatRupiah(value: number): string {
  return `Rp${Math.round(value).toLocaleString('id-ID')}`;
}

export function getFlowerById(id: string): Flower | undefined {
  return FLOWERS.find((f) => f.id === id);
}

export function getWrappingById(id: string): WrappingOption {
  const [colorId, styleId = 'korea'] = id.split('--');
  const color = WRAPPINGS.find((w) => w.id === colorId) ?? WRAPPINGS[0];
  const style = WRAP_STYLES.find((x) => x.id === styleId) ?? WRAP_STYLES[0];
  return {
    ...color,
    id,
    style: style.id,
    name: style.id === 'korea' ? color.name : `${color.name} (${style.name})`,
    price: color.price + style.price,
  };
}

export function getRibbonById(id: string): RibbonOption {
  const [colorId, styleId = 'ganda'] = id.split('--');
  const color = RIBBONS.find((r) => r.id === colorId) ?? RIBBONS[0];
  const style = RIBBON_STYLES.find((x) => x.id === styleId) ?? RIBBON_STYLES[0];
  return {
    ...color,
    id,
    style: style.id,
    name: style.id === 'ganda' ? color.name : `${color.name} (${style.name})`,
    price: color.price + style.price,
  };
}

export function calculateBouquetTotals(
  stems: Record<string, number>,
  wrappingId: string,
  ribbonId: string
) {
  let flowersSubtotal = 0;
  let totalStems = 0;
  const lineItems: {
    id: string;
    name: string;
    qty: number;
    unitPrice: number;
    subtotal: number;
  }[] = [];

  for (const flower of FLOWERS) {
    const qty = stems[flower.id] ?? 0;
    if (qty > 0) {
      const subtotal = qty * flower.price;
      flowersSubtotal += subtotal;
      totalStems += qty;
      lineItems.push({
        id: flower.id,
        name: flower.name,
        qty,
        unitPrice: flower.price,
        subtotal,
      });
    }
  }

  const wrapping = getWrappingById(wrappingId);
  const ribbon = getRibbonById(ribbonId);
  const wrappingPrice = totalStems > 0 ? wrapping.price : 0;
  const ribbonPrice = totalStems > 0 ? ribbon.price : 0;
  const total = totalStems > 0 ? flowersSubtotal + wrappingPrice + ribbonPrice : 0;

  return {
    flowersSubtotal,
    wrappingPrice,
    ribbonPrice,
    total,
    totalStems,
    wrapping,
    ribbon,
    lineItems,
  };
}

export function detectBouquetSize(totalStems: number): BouquetSize {
  if (totalStems <= 7) return 'Small';
  if (totalStems <= 14) return 'Medium';
  return 'Large';
}

export function getReferenceBouquetImage(
  stems: Record<string, number>,
  wrappingId: string
): string {
  const sunflowerQty = stems.sunflower ?? 0;
  const hydrangeaQty = stems.hydrangea ?? 0;
  const lilyQty = stems.lily ?? 0;
  const roseQty = stems.rose ?? 0;
  const tulipQty = stems.tulip ?? 0;

  if (sunflowerQty > 0 && sunflowerQty >= hydrangeaQty && sunflowerQty >= roseQty) {
    return ASSETS.bouquetSunflower;
  }
  if (hydrangeaQty > 0 && (hydrangeaQty >= lilyQty || wrappingId === 'lilac-mist')) {
    return ASSETS.bouquetLavender;
  }
  if (lilyQty > 0 && (lilyQty >= roseQty || wrappingId === 'pearl-white')) {
    return ASSETS.bouquetWhite;
  }
  if (wrappingId === 'kraft-beige' && sunflowerQty > 0) {
    return ASSETS.bouquetSunflower;
  }
  if (wrappingId === 'lilac-mist' && roseQty + tulipQty < hydrangeaQty + 2) {
    return ASSETS.bouquetLavender;
  }
  if (wrappingId === 'pearl-white' && lilyQty >= 1) {
    return ASSETS.bouquetWhite;
  }
  return ASSETS.bouquetBlush;
}

export function getDeliveryDateOptions(): {
  key: 'today' | 'tomorrow' | 'after';
  title: string;
  subtitle: string;
  fullLabel: string;
}[] {
  const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];
  const base = new Date();
  const make = (offset: number, title: string, key: 'today' | 'tomorrow' | 'after') => {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const short = `${dayNames[d.getDay()]}, ${d.getDate()} ${monthNames[d.getMonth()]}`;
    return {
      key,
      title,
      subtitle: short,
      fullLabel: offset === 0 ? 'Hari ini' : offset === 1 ? 'Besok' : `Lusa (${short})`,
    };
  };
  return [
    make(0, 'Hari Ini', 'today'),
    make(1, 'Besok', 'tomorrow'),
    make(2, 'Lusa', 'after'),
  ];
}

export function generateOrderId(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const seq = String(Math.floor(40 + Math.random() * 900)).padStart(4, '0');
  return `BLM-${yy}${mm}${dd}-${seq}`;
}
