
"use client";

import { useState, useMemo } from 'react';
import { PRODUCTS, Product } from '@/app/lib/products';
import { CATEGORIES } from '@/app/lib/categories';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { ProductCard } from '@/components/home/product-card';
import { cn } from '@/lib/utils';

interface CategoryNewArrivalsProps {
  categorySlug: string;
}

export function CategoryNewArrivals({ categorySlug }: CategoryNewArrivalsProps) {
  const motherCategory = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  const baseProducts = useMemo(() => {
    if (!motherCategory) return [];
    // Filter products by their mother category name
    return PRODUCTS.filter(p => 
      p.motherCategory.toLowerCase() === motherCategory.name.toLowerCase()
    );
  }, [motherCategory]);

  const filterOptions = useMemo(() => {
    const categories = new Set<string>();
    categories.add('All Products');
    baseProducts.forEach(p => {
      if (p.category) categories.add(p.category.toUpperCase());
    });
    return Array.from(categories);
  }, [baseProducts]);

  const [activeFilter, setActiveFilter] = useState('All Products');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Products') return baseProducts;
    return baseProducts.filter(p => p.category.toUpperCase() === activeFilter);
  }, [baseProducts, activeFilter]);

  if (baseProducts.length === 0) return null;

  return (
    <section className="py-2 space-y-4 relative mt-4 mb-12 animate-in fade-in duration-500">
      {/* Corner Sticker Badge - Lifted higher as requested */}
      <div className="absolute -top-5 left-0 z-20">
        <div className="bg-primary text-white px-6 py-2 rounded-r-full rounded-tl-lg font-black text-xs md:text-sm uppercase tracking-widest shadow-xl border-b-2 border-white/20">
          New Arrivals
        </div>
      </div>

      {/* Main Container with Red Border and Standard XL Corners */}
      <div className="border-2 border-primary rounded-xl p-4 md:p-8 pt-12 md:pt-14 bg-white shadow-sm space-y-6">
        {/* Filter Pills */}
        <div className="space-y-4">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2 px-1">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setActiveFilter(option)}
                  className={cn(
                    "px-5 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest border-2 transition-all active:scale-95",
                    activeFilter === option 
                      ? "bg-primary border-primary text-white shadow-md" 
                      : "bg-white border-primary/10 text-primary hover:border-primary/50"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </div>

        {/* Product Carousel - Responsive Layout: 2 Mobile, 3 Tablet, 5 Desktop */}
        <div className="relative group px-1 md:px-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {filteredProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <div className="h-full py-1">
                    <ProductCard product={product} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <CarouselPrevious className="hidden md:flex -left-6 bg-white border-2 border-primary shadow-lg text-primary hover:bg-primary/5 h-10 w-10 z-20 rounded-full" />
            <CarouselNext className="hidden md:flex -right-6 bg-white border-2 border-primary shadow-lg text-primary hover:bg-primary/5 h-10 w-10 z-20 rounded-full" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
