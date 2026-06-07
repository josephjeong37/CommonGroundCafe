/**
 * Shared Type Definitions for L'Artisan Café
 */

export type Category = 'all' | 'coffee' | 'pastry' | 'tea' | 'signature';

export interface MenuItemOption {
  temperatures: ('Hot' | 'Iced')[];
  sweetnessLevels?: ('Sugar-free' | 'Less sweet' | 'Standard' | 'Extra sweet')[];
  milkTypes?: ('Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'No Milk')[];
  extras?: { name: string; price: number }[];
}

export interface MenuItem {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  descriptionEn: string;
  price: number;
  category: Category;
  tag?: 'Best Seller' | 'Freshly Baked' | 'Seasonal Special' | 'Limited Offer' | 'Barista Choice';
  image: string;
  origin?: string;
  options: MenuItemOption;
}

export interface CartItem {
  cartId: string; // Unique ID for distinct customizations of the same item
  item: MenuItem;
  quantity: number;
  temperature: 'Hot' | 'Iced';
  sweetness: 'Sugar-free' | 'Less sweet' | 'Standard' | 'Extra sweet';
  milk: 'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'No Milk';
  extras: { name: string; price: number }[];
  pricePerItem: number;
  customNote?: string;
}

export interface GuestbookNote {
  id: string;
  author: string;
  content: string;
  date: string;
  cozyVibeRating: number; // 1 to 5 stars
  timestamp: number;
}

export interface CaféSeat {
  id: string;
  name: string;
  type: 'Window Nook' | 'Library Alcove' | 'Garden Terrace' | 'Mezzanine Lounge';
  cozyPoints: string; // describing why it's nice
  status: 'available' | 'reserved';
  reservedBy?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  questionEn: string;
  options: {
    text: string;
    textEn: string;
    pointsFor: string; // references menu item ID
  }[];
}
