
"use client";

import { useMemo } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/app/lib/categories';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface CategoriesToBagProps {
  categorySlug: string;
}

export function CategoriesToBag({ categorySlug }: CategoriesToBagProps) {
  const categoryData = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  // Extract sub-category items or provide defaults
  const items = useMemo(() => {
    if (!categoryData?.subCategories) {
      return ['New Arrivals', 'Best Sellers', 'Exclusive', 'Discounted', 'Trending'].map(name => ({
        name,
        image: `https://picsum.photos/seed/${categorySlug}-${name}/400/400`
      }));
    }

    // Flatten all items from subcategories for the visual discovery grid
    return categoryData.subCategories.flatMap(sub => 
      sub.items.map(item => ({
        name: item,
        image: `https://picsum.photos/seed/${categorySlug}-${item}/400/400`
      }))
    );
  }, [categoryData, categorySlug]);

  if (items.length === 0) return null;

  return (
    <section className="py-8 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-primary rounded-full" />
        <h2 className="text-xl font-black font-headline uppercase tracking-tighter">Categories To Bag</h2>
      </div>

      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {items.map((item, idx) => (
            <Link 
              key={idx} 
              href={`/shop?mother=${encodeURIComponent(categoryData?.name || '')}&category=${encodeURIComponent(item.name)}`}
              className="group w-[120px] md:w-[150px] shrink-0 space-y-3"
            >
              <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 transition-all duration-300 group-hover:border-primary group-hover:shadow-md">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  data-ai-hint="category item"
                />
              </div>
              <p className="text-[10px] md:text-[11px] font-black uppercase text-center truncate px-1 tracking-tight group-hover:text-primary transition-colors">
                {item.name}
              </p>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}
