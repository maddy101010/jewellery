export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'chains' | 'bracelets' | 'sets';
  subcategory: string;
  image: string;
  description: string;
  features: string[];
  materials: string[];
}

export const products: Product[] = [
  {
    id: 'c1',
    name: '12mm Signature Cuban Chain',
    price: 189,
    category: 'chains',
    subcategory: 'Cuban Chains',
    image: 'https://picsum.photos/seed/amou-c1/600/800',
    description: 'A masterpiece of masculine elegance. Our signature 12mm Cuban chain is heavy, bold, and built to last.',
    features: ['Reinforced clasp', 'High-polish finish', 'Scratch resistant'],
    materials: ['316L Stainless Steel', '18K Gold PVD Plating'],
  },
  {
    id: 'c2',
    name: 'Veritas Minimal Chain',
    price: 129,
    category: 'chains',
    subcategory: 'Minimal Chains',
    image: 'https://picsum.photos/seed/amou-c2/600/800',
    description: 'Subtle strength. The Veritas minimal chain is designed for daily wear, providing a touch of class to any outfit.',
    features: ['Ultra-slim design', 'Lightweight comfort', 'Tarnish free'],
    materials: ['316L Stainless Steel'],
  },
  {
    id: 'b1',
    name: 'Viking Steel Bracelet',
    price: 99,
    category: 'bracelets',
    subcategory: 'Steel Bracelets',
    image: 'https://picsum.photos/seed/amou-b1/600/800',
    description: 'Raw power. A rugged steel bracelet that commands attention. Hand-forged aesthetics with modern precision.',
    features: ['Industrial design', 'Secure locking mechanism', 'Heavy duty'],
    materials: ['316L Stainless Steel'],
  },
  {
    id: 'b2',
    name: 'Onyx Leather Wrap',
    price: 89,
    category: 'bracelets',
    subcategory: 'Leather Bracelets',
    image: 'https://picsum.photos/seed/amou-b2/600/800',
    description: 'Natural elegance meets metropolitan style. Premium calfskin leather with a brushed steel magnetic clasp.',
    features: ['Genuine leather', 'Magnetic clasp', 'Adjustable fit'],
    materials: ['Premium Leather', 'Brushed Steel'],
  },
  {
    id: 's1',
    name: 'The Executive Set',
    price: 249,
    category: 'sets',
    subcategory: 'Premium Gift Sets',
    image: 'https://picsum.photos/seed/amou-s1/600/800',
    description: 'The ultimate power move. A perfectly matched Cuban chain and steel bracelet set in our signature luxury packaging.',
    features: ['Matching design', 'Premium gift box included', 'Best value'],
    materials: ['316L Stainless Steel', '18K Gold PVD Plating'],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
