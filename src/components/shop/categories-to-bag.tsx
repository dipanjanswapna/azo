
"use client";

import { useMemo } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/app/lib/categories';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface CategoriesToBagProps {
  categorySlug: string;
}

export function CategoriesToBag({ categorySlug }: CategoriesToBagProps) {
  const categoryData = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  const items = useMemo(() => {
    if (!categoryData?.categories) return [];

    return categoryData.categories.map(cat => ({
      name: cat.name,
      slug: cat.slug,
      image: `https://picsum.photos/seed/${categorySlug}-${cat.slug}/400/400`
    }));
  }, [categoryData, categorySlug]);

  if (items.length === 0) return null;

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-1.5 h-6 bg-primary rounded-full" />
        <h2 className="text-xl font-black font-headline uppercase tracking-tighter">Initialize Category</h2>
      </div>

      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4 px-1">
          {items.map((item, idx) => (
            <Link 
              key={idx} 
              href={`/shop?mother=${encodeURIComponent(categoryData?.name || '')}&category=${encodeURIComponent(item.name)}`}
              className="group w-[140px] md:w-[180px] shrink-0 space-y-4"
            >
              <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-soft border-4 border-white transition-all duration-500 group-hover:border-primary group-hover:shadow-xl group-hover:scale-105">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint="category item"
                />
              </div>
              <div className="text-center space-y-1 px-1">
                <p className="text-[11px] font-black uppercase tracking-tight group-hover:text-primary transition-colors">
                  {item.name}
                </p>
                <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">Explore Node</p>
              </div>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}
