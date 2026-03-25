
"use client";

import Link from 'next/link';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const DISCOUNTS = [
  {
    id: '1',
    title: 'Crystal Clear Audio',
    offer: 'Min. 40% Off',
    image: 'https://picsum.photos/seed/disc1/500/600',
    brands: ['Sony', 'JBL'],
    category: 'Audio'
  },
  {
    id: '2',
    title: 'Gaming Excellence',
    offer: 'Min. 50% Off',
    image: 'https://picsum.photos/seed/disc2/500/600',
    brands: ['Razer', 'MSI'],
    category: 'Gaming'
  },
  {
    id: '3',
    title: 'Smart Productivity',
    offer: 'Min. 30% Off',
    image: 'https://picsum.photos/seed/disc3/500/600',
    brands: ['Logitech', 'Dell'],
    category: 'Office'
  },
  {
    id: '4',
    title: 'Elite Wearables',
    offer: 'Min. 25% Off',
    image: 'https://picsum.photos/seed/disc4/500/600',
    brands: ['Apple', 'Samsung'],
    category: 'Wearables'
  },
  {
    id: '5',
    title: 'Visual Masterpieces',
    offer: 'Min. 45% Off',
    image: 'https://picsum.photos/seed/disc5/500/600',
    brands: ['LG', 'ASUS'],
    category: 'Displays'
  }
];

export function CategoryDiscountSection() {
  return (
    <section className="mb-8 overflow-hidden rounded-xl border-y md:border-x shadow-sm bg-white">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-0">
          {DISCOUNTS.map((item) => (
            <div 
              key={item.id} 
              className="relative group w-[150px] md:w-[245px] aspect-[4/5] shrink-0 overflow-hidden border-r last:border-r-0"
            >
              {/* Background Image */}
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-ai-hint="category discount"
              />
              
              {/* White Box Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-white p-3 md:p-5 text-center space-y-1 border-t">
                {/* Brand Placeholder Logos */}
                <div className="flex items-center justify-center gap-2 mb-1">
                  {item.brands.map((brand, bIdx) => (
                    <span key={bIdx} className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 border-x px-1.5">
                      {brand}
                    </span>
                  ))}
                </div>
                
                {/* Title */}
                <p className="text-[9px] md:text-xs font-medium text-neutral-600 truncate uppercase tracking-tight">
                  {item.title}
                </p>
                
                {/* Offer */}
                <p className="text-sm md:text-xl font-black text-black uppercase tracking-tighter">
                  {item.offer}
                </p>
              </div>
              
              {/* Click Layer */}
              <Link href={`/categories/${item.category.toLowerCase()}`} className="absolute inset-0 z-10" aria-label={item.title} />
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}
