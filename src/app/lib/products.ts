
export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'ShopSync Prime Headphones',
    description: 'Experience crystal clear audio with our flagship wireless headphones featuring active noise cancellation.',
    category: 'Audio',
    price: 299.99,
    image: 'https://picsum.photos/seed/headphone/600/600',
    features: ['40h Battery', 'Noise Cancellation', 'Bluetooth 5.2']
  },
  {
    id: '2',
    name: 'SyncWatch Pro',
    description: 'The ultimate companion for your fitness journey. Track heart rate, sleep, and workouts in style.',
    category: 'Wearables',
    price: 199.99,
    image: 'https://picsum.photos/seed/watch/600/600',
    features: ['OLED Display', 'Waterproof', 'GPS Tracking']
  },
  {
    id: '3',
    name: 'SonicBoom Portable Speaker',
    description: 'Small size, massive sound. This rugged speaker is perfect for any outdoor adventure.',
    category: 'Audio',
    price: 89.99,
    image: 'https://picsum.photos/seed/speaker/600/600',
    features: ['12h Playtime', 'IPX7 Rated', 'Rich Bass']
  },
  {
    id: '4',
    name: 'Precision Gaming Mouse',
    description: 'Ultra-lightweight design with high-precision sensors for competitive gaming dominance.',
    category: 'Accessories',
    price: 59.99,
    image: 'https://picsum.photos/seed/mouse/600/600',
    features: ['16k DPI', 'RGB Lighting', '6 Buttons']
  },
  {
    id: '5',
    name: 'Tactile Mechanical Keyboard',
    description: 'Satisfying clicks and lightning-fast response times for work and play.',
    category: 'Accessories',
    price: 129.99,
    image: 'https://picsum.photos/seed/keyboard/600/600',
    features: ['Blue Switches', 'Aluminium Frame', 'Hot Swappable']
  },
  {
    id: '6',
    name: 'UltraWide 4K Monitor',
    description: 'Breathtaking visuals with color-accurate display for creative professionals.',
    category: 'Displays',
    price: 449.99,
    image: 'https://picsum.photos/seed/monitor/600/600',
    features: ['4K Resolution', '144Hz Refresh', 'HDR10 Support']
  }
];
