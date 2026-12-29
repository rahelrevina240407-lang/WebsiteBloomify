export type RoutePage =
  | 'home'
  | 'builder'
  | 'card'
  | 'checkout'
  | 'payment'
  | 'compare'
  | 'track'
  | 'help';

export type BuilderTab = 'flowers' | 'wrapping' | 'themes';

export type Occasion = 'Wisuda' | 'Ulang Tahun' | 'Anniversary' | 'Hari Ibu';

export type BouquetSize = 'Small' | 'Medium' | 'Large';

export type StockStatus = 'Tersedia' | 'Stok Menipis' | 'Stok Habis';

export type FlowerOrigin = 'Segar Lokal' | 'Impor';

export type FlowerColorGroup = 'Pink' | 'Putih & Krem' | 'Kuning' | 'Ungu' | 'Peach' | 'Merah' | 'Biru' | 'Hijau';

export type PaymentMethod = 'QRIS' | 'Transfer Bank' | 'COD';

export type CardPaper = 'Classic Ivory' | 'Soft Dusty Rose';

export type CardFont = 'Serif' | 'Sans' | 'Italic';

export interface Flower {
  id: string;
  name: string;
  shortName: string;
  price: number;
  origin: FlowerOrigin;
  stock: StockStatus;
  occasionTag: string;
  colorGroup: FlowerColorGroup;
  swatchHex: string;
  image: string;
  /** Diameter ratio for live visual composer */
  bloomScale: number;
  /** Whether flower is airy filler placed behind/around focal blooms */
  isFiller?: boolean;
  /** Foliage, placed around the outside of the bouquet */
  isLeaf?: boolean;
  /** Subtle focal crop position inside circular bloom mask */
  objectPosition?: string;
}

export interface WrappingOption {
  id: string;
  name: string;
  price: number;
  hex: string;
  shadowHex: string;
  highlightHex: string;
  borderHex: string;
  stageTint: string;
  style?: string;
}

export interface RibbonOption {
  id: string;
  name: string;
  price: number;
  hex: string;
  darkHex: string;
  highlightHex: string;
  style?: string;
}

export interface BouquetTemplate {
  id: string;
  name: string;
  occasion: Occasion;
  badgeText: string;
  summary: string;
  image: string;
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  size: BouquetSize;
}

export interface ColorTheme {
  id: string;
  name: string;
  description: string;
  ingredientsText: string;
  swatches: string[];
  recommendedOccasions: Occasion[];
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  referenceImage: string;
}

export interface GreetingCardState {
  to: string;
  from: string;
  message: string;
  paper: CardPaper;
  font: CardFont;
}

export interface OrderCustomerState {
  senderName: string;
  senderPhone: string;
  senderEmail: string;
  recipientName: string;
  recipientPhone: string;
  address: string;
  deliveryDateKey: 'today' | 'tomorrow' | 'after';
  deliveryTimeSlot: string;
  paymentMethod: PaymentMethod;
}

export interface ConfirmedOrder {
  orderId: string;
  createdAt: string;
  occasion: Occasion;
  size: BouquetSize;
  targetBudget: number;
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  card: GreetingCardState;
  customer: OrderCustomerState;
  total: number;
  flowersSubtotal: number;
  wrappingPrice: number;
  ribbonPrice: number;
  totalStems: number;
  deliveryLabel: string;
  statusStep: number; // 0..3
}
