export type BookCategory =
  | 'الرواية'
  | 'الأدب العالمي'
  | 'المقال والسيرة'
  | 'الشعر والطبيعة';

export type BookFormat = 'غلاف مقوّى' | 'غلاف ورقي';

export interface EditionOption {
  format: BookFormat;
  price: number;
  isbn: string;
  pages: number;
  inStock: boolean;
  copiesLeft: number;
}

export interface BookJacketStyle {
  clothColor: string;
  textColor: string;
  accentColor: string;
  spineBandColor: string;
  motif: 'leaf' | 'wave' | 'horizon' | 'lines' | 'arch' | 'botanical' | 'frame';
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  translator?: string;
  category: BookCategory;
  publisher: string;
  year: number;
  synopsis: string;
  staffPick: boolean;
  staffPickBy?: string;
  staffNote?: string;
  featuredOnShelf?: boolean;
  imageUrl?: string;
  jacket: BookJacketStyle;
  editions: EditionOption[];
  tags: string[];
  readingListIds: string[];
}

export interface CartItem {
  bookId: string;
  format: BookFormat;
  quantity: number;
}

export interface ReadingList {
  id: string;
  title: string;
  curator: string;
  season: string;
  description: string;
  bookIds: string[];
  coverImage?: string;
  accentTone: string;
}

export interface BookshopEvent {
  id: string;
  title: string;
  speaker: string;
  dateLabel: string;
  timeLabel: string;
  kind: 'أمسية قراءة' | 'نادي كتاب' | 'أمسية شعرية' | 'ورشة حِرفية';
  description: string;
  seatsTotal: number;
  seatsTaken: number;
  featuredBookId?: string;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  fulfillment: 'pickup' | 'delivery';
  customerName: string;
  customerEmail: string;
  address?: string;
  giftNote?: string;
  items: Array<{
    title: string;
    author: string;
    format: BookFormat;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
