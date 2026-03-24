
export interface ProductVariant {
  sku: string;
  color?: string;
  size?: string;
  model?: string;
  priceModifier: number;
  stock: number;
  image?: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
  motherCategory: string;
  category: string;
  subCategory: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  features: string[];
  rating: number;
  reviewsCount: number;
  stock?: number;
  discount?: number;
  baseSku: string;
  variants?: ProductVariant[];
  specifications?: Specification[];
  highlights?: string[];
  warranty?: string;
  manufacturerInfo?: string;
  deliveryDetails?: string;
  reviews?: Review[];
  color?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sync Prime Headphones',
    description: 'Experience crystal clear audio with our flagship wireless headphones.',
    motherCategory: 'Electronics',
    category: 'Audio',
    subCategory: 'Over-Ear Headphones',
    brand: 'Sony',
    price: 249.99,
    oldPrice: 299.99,
    image: 'https://picsum.photos/seed/headphone/600/600',
    features: ['40h Battery', 'Noise Cancellation'],
    rating: 4.8,
    reviewsCount: 128,
    stock: 45,
    discount: 17,
    baseSku: 'SP-H-100',
    color: 'Midnight Black',
    variants: [
      { sku: 'SP-H-100-BLK', color: 'Midnight Black', model: 'Pro', priceModifier: 0, stock: 20, image: 'https://picsum.photos/seed/hp-black/600/600' },
      { sku: 'SP-H-100-WHT', color: 'Arctic White', model: 'Pro', priceModifier: 0, stock: 15, image: 'https://picsum.photos/seed/hp-white/600/600' },
    ],
    highlights: ['Active Noise Cancellation', 'Hi-Fi Audio', 'Memory Foam'],
    specifications: [{ label: 'Driver Size', value: '40mm' }],
    warranty: '2 Years Manufacturer Warranty',
    deliveryDetails: 'Standard Delivery: 3-5 Business Days',
    reviews: [{ id: 'r1', user: 'Alex J.', rating: 5, comment: 'Best quality!', date: '2024-02-15' }]
  },
  {
    id: '2',
    name: 'SyncWatch Pro 2',
    description: 'The ultimate fitness companion.',
    motherCategory: 'Electronics',
    category: 'Wearables',
    subCategory: 'Smart Watches',
    brand: 'Samsung',
    price: 159.99,
    oldPrice: 199.99,
    image: 'https://picsum.photos/seed/watch/600/600',
    features: ['OLED Display', 'Waterproof'],
    rating: 4.5,
    reviewsCount: 85,
    stock: 12,
    discount: 20,
    baseSku: 'SW-P2-200',
    color: 'Silver',
    specifications: [{ label: 'Display', value: 'LTPO OLED' }],
    warranty: '1 Year Limited Warranty',
    deliveryDetails: 'Free doorstep delivery',
    reviews: [{ id: 'r3', user: 'Mike K.', rating: 5, comment: 'Solid battery.', date: '2024-01-20' }]
  },
  {
    id: '3',
    name: 'SyncBook Air 13',
    description: 'Power meets portability.',
    motherCategory: 'Computing',
    category: 'Laptop',
    subCategory: 'Ultrabook',
    brand: 'Apple',
    price: 999.99,
    oldPrice: 1099.99,
    image: 'https://picsum.photos/seed/laptop/600/600',
    features: ['M2 Chip', 'Liquid Retina'],
    rating: 4.9,
    reviewsCount: 240,
    stock: 30,
    discount: 10,
    baseSku: 'SB-A13-M2',
    color: 'Space Gray',
    specifications: [{ label: 'Processor', value: 'M2' }],
    warranty: '1 Year Warranty',
    deliveryDetails: '2-3 Business Days'
  },
  {
    id: '4',
    name: 'SyncDisplay Ultra',
    description: 'Beautify your workstation.',
    motherCategory: 'Computing',
    category: 'Monitor',
    subCategory: '4K Display',
    brand: 'LG',
    price: 349.99,
    oldPrice: 399.99,
    image: 'https://picsum.photos/seed/monitor/600/600',
    features: ['4K UHD', 'HDR10'],
    rating: 4.7,
    reviewsCount: 156,
    stock: 18,
    discount: 12,
    baseSku: 'SD-U27-4K',
    color: 'Black',
    specifications: [{ label: 'Resolution', value: '3840 x 2160' }],
    warranty: '3 Years Warranty',
    deliveryDetails: 'Express Shipping Available'
  }
];
