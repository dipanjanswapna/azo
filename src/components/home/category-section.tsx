
"use client";

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const CATEGORIES = [
  { id: '1', name: 'Audio', slug: 'audio', image: 'https://picsum.photos/seed/cat-audio/400/500' },
  { id: '2', name: 'Wearables', slug: 'wearables', image: 'https://picsum.photos/seed/cat-watch/400/500' },
  { id: '3', name: 'Accessories', slug: 'accessories', image: 'https://picsum.photos/seed/cat-acc/400/500' },
  { id: '4', name: 'Displays', slug: 'monitor', image: 'https://picsum.photos/seed/cat-mon/400/500' },
  { id: '5', name: 'New Arrivals', slug: 'gadget', image: 'https://picsum.photos/seed/cat-new/400/500' },
];

export function CategorySection() {
  return (
    <section className="py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full" />
          <h2 className="text-2xl font-black font-headline uppercase">Categories</h2>
        </div>
        <Link 
          href="/shop" 
          className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
        >
          View All <ChevronRight size={16} />
        </Link>
      </div>

      {/* Cards Scroll Area */}
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/shop/${cat.slug}`}
              className="relative group w-[160px] md:w-[220px] aspect-[4/5] overflow-hidden rounded-xl shadow-soft block shrink-0"
            >
              {/* Background Image */}
              <img 
                src={cat.image} 
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <h3 className="font-black text-lg md:text-xl font-headline tracking-tight leading-tight uppercase">
                  {cat.name}
                </h3>
                <div className="flex items-center gap-1 text-[10px] md:text-xs font-bold opacity-80 group-hover:opacity-100 transition-opacity uppercase tracking-wider">
                  Explore <ChevronRight size={12} strokeWidth={3} />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}
