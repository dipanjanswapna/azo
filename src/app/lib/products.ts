export interface ProductVariant {
  sku: string;
  color?: string;
  size?: string;
  model?: string;
  priceModifier: number;
  stock: number;
  image?: string; // Image specific to this SKU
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
  images?: string[]; // Review photos
}

export interface Product {
  id: string;
  name: string;
  description: string;
  motherCategory: string; // e.g., Electronics
  category: string;       // e.g., Audio
  subCategory: string;    // e.g., Wireless Headphones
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
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sync Prime Headphones',
    description: 'Experience crystal clear audio with our flagship wireless headphones. Designed for maximum comfort and acoustic precision, the Sync Prime series sets a new standard for portable audio.',
    motherCategory: 'Electronics',
    category: 'Audio',
    subCategory: 'Over-Ear Headphones',
    price: 249.99,
    oldPrice: 299.99,
    image: 'https://picsum.photos/seed/headphone/600/600',
    features: ['40h Battery', 'Noise Cancellation'],
    rating: 4.8,
    reviewsCount: 128,
    stock: 45,
    discount: 17,
    baseSku: 'SP-H-100',
    variants: [
      { 
        sku: 'SP-H-100-BLK', 
        color: 'Midnight Black', 
        model: 'Pro', 
        priceModifier: 0, 
        stock: 20,
        image: 'https://picsum.photos/seed/hp-black/600/600'
      },
      { 
        sku: 'SP-H-100-WHT', 
        color: 'Arctic White', 
        model: 'Pro', 
        priceModifier: 0, 
        stock: 15,
        image: 'https://picsum.photos/seed/hp-white/600/600'
      },
      { 
        sku: 'SP-H-100-GLD', 
        color: 'Rose Gold', 
        model: 'Elite', 
        priceModifier: 50, 
        stock: 10,
        image: 'https://picsum.photos/seed/hp-gold/600/600'
      },
    ],
    highlights: [
      'Active Noise Cancellation up to 40dB',
      'Lossless Hi-Fi Audio Support',
      'Memory Foam Ear Cushions',
      'Dual Device Pairing'
    ],
    specifications: [
      { label: 'Driver Size', value: '40mm Neodymium' },
      { label: 'Frequency Response', value: '20Hz - 20kHz' },
      { label: 'Bluetooth Version', value: '5.2' },
      { label: 'Charging Type', value: 'USB-C Fast Charge' }
    ],
    warranty: '2 Years Manufacturer Warranty from date of purchase.',
    manufacturerInfo: 'Designed in Silicon Valley. Assembled in Vietnam.',
    deliveryDetails: 'Standard Delivery: 3-5 Business Days. Express Delivery: 1-2 Business Days.',
    reviews: [
      { 
        id: 'r1', 
        user: 'Alex J.', 
        rating: 5, 
        comment: 'Best audio quality I have ever experienced!', 
        date: '2024-02-15',
        images: ['https://picsum.photos/seed/rev1/400/400', 'https://picsum.photos/seed/rev2/400/400']
      },
      { id: 'r2', user: 'Sarah M.', rating: 4, comment: 'Very comfortable for long hours.', date: '2024-02-10' }
    ]
  },
  {
    id: '2',
    name: 'SyncWatch Pro 2',
    description: 'The ultimate companion for your fitness journey. Tracks every move, every heartbeat, and keeps you connected to the world.',
    motherCategory: 'Electronics',
    category: 'Wearables',
    subCategory: 'Smart Watches',
    price: 159.99,
    oldPrice: 199.99,
    image: 'https://picsum.photos/seed/watch/600/600',
    features: ['OLED Display', 'Waterproof'],
    rating: 4.5,
    reviewsCount: 85,
    stock: 12,
    discount: 20,
    baseSku: 'SW-P2-200',
    variants: [
      { sku: 'SW-P2-200-S', size: '40mm', color: 'Silver', priceModifier: 0, stock: 5, image: 'https://picsum.photos/seed/sw-silver/600/600' },
      { sku: 'SW-P2-200-M', size: '44mm', color: 'Space Gray', priceModifier: 20, stock: 7, image: 'https://picsum.photos/seed/sw-gray/600/600' },
    ],
    specifications: [
      { label: 'Display', value: 'LTPO OLED' },
      { label: 'Water Resistance', value: '50m (WR50)' },
      { label: 'Sensors', value: 'Heart Rate, SpO2, ECG' }
    ],
    warranty: '1 Year Limited Hardware Warranty.',
    manufacturerInfo: 'SyncTech Electronics Ltd.',
    deliveryDetails: 'Free doorstep delivery for Prime members.',
    reviews: [
      { id: 'r3', user: 'Mike K.', rating: 5, comment: 'Solid battery life.', date: '2024-01-20', images: ['https://picsum.photos/seed/rev3/400/400'] }
    ]
  }
];