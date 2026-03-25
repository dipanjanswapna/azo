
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
  isPreOrder?: boolean;
  isPreBook?: boolean;
  releaseDate?: string;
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
    description: 'The ultimate fitness companion with advanced sensors and 7-day battery life.',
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
    id: 'pre-1',
    name: 'SyncVision VR Max',
    description: 'The future of spatial computing is here. Pre-order now to be the first to experience it.',
    motherCategory: 'Computing',
    category: 'VR',
    subCategory: 'Headsets',
    brand: 'SyncTech',
    price: 3499.99,
    image: 'https://picsum.photos/seed/vr/600/600',
    features: ['8K Display', 'Eye Tracking'],
    rating: 5.0,
    reviewsCount: 0,
    baseSku: 'SV-VR-MAX',
    isPreOrder: true,
    releaseDate: '2024-12-15',
    deliveryDetails: 'Ships on release date: Dec 15, 2024',
    highlights: ['Spatial Audio', 'Mixed Reality Pass-through']
  },
  {
    id: 'book-1',
    name: 'SyncTesla Drone X',
    description: 'Revolutionary autonomous drone with AI-powered flight paths. Pre-book your production slot today.',
    motherCategory: 'Gadget',
    category: 'Drones',
    subCategory: 'Autonomous',
    brand: 'SyncTesla',
    price: 1299.99,
    image: 'https://picsum.photos/seed/drone/600/600',
    features: ['AI Navigation', '40min Flight'],
    rating: 4.9,
    reviewsCount: 12,
    baseSku: 'ST-DRONE-X',
    isPreBook: true,
    deliveryDetails: 'Batch 1 shipping in Q1 2025'
  }
];
