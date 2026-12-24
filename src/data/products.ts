export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currencySymbol: string;
  image: string;
  imageAlt: string;
  taste: string;
  ingredients: string;
  packCount: number;
  volume: string;
  soldOut: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

/**
 * Reusable product catalog. Replace bracketed placeholders when final
 * flavour notes, ingredients, and volumes are ready.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'cheeky-lychee',
    name: 'Cheeky Lychee',
    description: '6-pack assorted box',
    price: 420,
    currencySymbol: '₹',
    image: '/assets/products/cheeky-lychee.png',
    imageAlt: 'NoKlu Cheeky Lychee vitamin jelly pouch',
    taste: '[product taste]',
    ingredients: '[product ingredients]',
    packCount: 6,
    volume: '[volume]',
    soldOut: false,
  },
  {
    id: 'pulp-fiction',
    name: 'Pulp Fiction',
    description: '6-pack assorted box',
    price: 420,
    currencySymbol: '₹',
    image: '/assets/products/pulp-fiction.png',
    imageAlt: 'NoKlu Pulp Fiction hydration jelly pouch',
    taste: '[orange taste line]',
    ingredients: '[ingredient list]',
    packCount: 6,
    volume: '[150 ml]',
    soldOut: false,
  },
  {
    id: 'electric-currant',
    name: 'Electric Currant',
    description: '6-pack assorted box',
    price: 420,
    currencySymbol: '₹',
    image: '/assets/products/electric-currant.png',
    imageAlt: 'NoKlu Electric Currant energy jelly pouch',
    taste: '[product taste]',
    ingredients: '[product ingredients]',
    packCount: 6,
    volume: '[volume]',
    soldOut: true,
  },
];

export const formatPrice = (price: number, currencySymbol: string = '₹'): string =>
  `${currencySymbol}${price}`;

/**
 * Frontend integration hook placeholder for back-in-stock signups.
 * Wire this to your backend endpoint when available.
 */
export interface RestockSubscription {
  productId: string;
  email: string;
  createdAt: string;
}
