
export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  features: string[];
  rating: number;
  reviews: number;
  stock?: number;
  discount?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sync Prime Headphones',
    description: 'Experience crystal clear audio with our flagship wireless headphones.',
    category: 'Audio',
    price: 249.99,
    oldPrice: 299.99,
    image: 'https://picsum.photos/seed/headphone/600/600',
    features: ['40h Battery', 'Noise Cancellation'],
    rating: 4.8,
    reviews: 128,
    stock: 45,
    discount: 17
  },
  {
    id: '2',
    name: 'SyncWatch Pro 2',
    description: 'The ultimate companion for your fitness journey.',
    category: 'Wearables',
    price: 159.99,
    oldPrice: 199.99,
    image: 'https://picsum.photos/seed/watch/600/600',
    features: ['OLED Display', 'Waterproof'],
    rating: 4.5,
    reviews: 85,
    stock: 12,
    discount: 20
  },
  {
    id: '3',
    name: 'SonicBoom Mini',
    description: 'Small size, massive sound for any outdoor adventure.',
    category: 'Audio',
    price: 69.99,
    oldPrice: 89.99,
    image: 'https://picsum.photos/seed/speaker/600/600',
    features: ['12h Playtime', 'IPX7 Rated'],
    rating: 4.2,
    reviews: 210,
    stock: 88,
    discount: 22
  },
  {
    id: '4',
    name: 'Precision Mouse X',
    description: 'High-precision sensors for competitive gaming dominance.',
    category: 'Accessories',
    price: 49.99,
    oldPrice: 59.99,
    image: 'https://picsum.photos/seed/mouse/600/600',
    features: ['16k DPI', 'RGB Lighting'],
    rating: 4.7,
    reviews: 56,
    stock: 34,
    discount: 15
  },
  {
    id: '5',
    name: 'Tactile Mechanical K1',
    description: 'Satisfying clicks and lightning-fast response times.',
    category: 'Accessories',
    price: 99.99,
    oldPrice: 129.99,
    image: 'https://picsum.photos/seed/keyboard/600/600',
    features: ['Blue Switches', 'Aluminium Frame'],
    rating: 4.9,
    reviews: 142,
    stock: 15,
    discount: 23
  },
  {
    id: '6',
    name: 'UltraWide 4K Pro',
    description: 'Breathtaking visuals for creative professionals.',
    category: 'Displays',
    price: 399.99,
    oldPrice: 449.99,
    image: 'https://picsum.photos/seed/monitor/600/600',
    features: ['4K Resolution', '144Hz Refresh'],
    rating: 4.6,
    reviews: 93,
    stock: 8,
    discount: 11
  },
  {
    id: '7',
    name: 'Smart Home Hub v3',
    description: 'Control your entire home with one simple device.',
    category: 'Gadget',
    price: 129.00,
    image: 'https://picsum.photos/seed/hub/600/600',
    features: ['Voice Control', 'Zigbee Support'],
    rating: 4.4,
    reviews: 42,
    stock: 25
  },
  {
    id: '8',
    name: 'Portable SSD 2TB',
    description: 'Lightning fast storage for your files and media.',
    category: 'Accessories',
    price: 189.99,
    image: 'https://picsum.photos/seed/ssd/600/600',
    features: ['USB-C', 'Drop Proof'],
    rating: 4.9,
    reviews: 156,
    stock: 18
  },
  {
    id: '9',
    name: 'Pro Camera Lens 50mm',
    description: 'The perfect portrait lens for every photographer.',
    category: 'Camera',
    price: 299.00,
    image: 'https://picsum.photos/seed/lens/600/600',
    features: ['f/1.8 Aperture', 'Fast Focus'],
    rating: 4.7,
    reviews: 78,
    stock: 5
  },
  {
    id: '10',
    name: 'Ergo Desk Chair',
    description: 'Work in comfort all day long.',
    category: 'Office',
    price: 259.00,
    image: 'https://picsum.photos/seed/chair/600/600',
    features: ['Lumbar Support', 'Mesh Back'],
    rating: 4.5,
    reviews: 230,
    stock: 30
  }
];
