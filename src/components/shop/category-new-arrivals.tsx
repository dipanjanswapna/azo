
"use client";

import { useState, useMemo } from 'react';
import { PRODUCTS, Product } from '@/app/lib/products';
import { CATEGORIES } from '@/app/lib/categories';
import { ProductCard } from '@/components/home/product-card';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Zap } from 'lucide-react';

interface CategoryNewArrivalsProps {
  categorySlug: string;
}

export function CategoryNewArrivals({ categorySlug }: CategoryNewArrivalsProps) {
  const motherCategory = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  // Find all products that belong to this mother category or specific category
  const baseProducts = useMemo(() => {
    if (!motherCategory) return [];
    return PRODUCTS.filter(p => 
      p.motherCategory.toLowerCase() === motherCategory.name.toLowerCase() || 
      p.category.toLowerCase() === categorySlug.toLowerCase()
    );
  }, [categorySlug, motherCategory]);

  // Extract unique categories from the products to use as filter pills
  const filterOptions = useMemo(() => {
    const categories = new Set<string>();
    categories.add('All');
    baseProducts.forEach(p => categories.add(p.category));
    return Array.from(categories);
  }, [baseProducts]);

  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All') return baseProducts;
    return baseProducts.filter(p => p.category === activeFilter);
  }, [baseProducts, activeFilter]);

  if (baseProducts.length === 0) return null;

  return (
    <section className="py-8 space-y-6 relative">
      {/* Red Featured Badge - Signature UI Element */}
      <div className="absolute -top-2 left-0 z-10">
        <div className="bg-[#FF3B30] text-white px-6 py-2 rounded-full font-black text-sm uppercase tracking-tight shadow-lg flex items-center gap-2">
          <Zap size={16} fill="white" /> New Arrivals
        </div>
      </div>

      <div className="border border-neutral-100 rounded-[2rem] p-6 pt-12 bg-white shadow-sm space-y-8">
        {/* Filter Pills - Horizontal Scrollable */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground ml-1">Arrivals Protocol</h3>
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setActiveFilter(option)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 transition-all active:scale-95",
                    activeFilter === option 
                      ? "bg-primary/5 border-primary text-primary shadow-sm" 
                      : "bg-white border-neutral-100 text-neutral-500 hover:border-primary/30"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </div>

        {/* Product Carousel - 5 Items per Row on Desktop */}
        <div className="relative group px-2 md:px-4">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {filteredProducts.map((product, idx) => (
                <CarouselItem key={`${product.id}-${idx}`} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Custom Styled Navigation Arrows */}
            <CarouselPrevious className="hidden md:flex -left-4 bg-white border-2 border-neutral-100 text-primary hover:bg-primary hover:text-white transition-all shadow-lg h-10 w-10 z-20" />
            <CarouselNext className="hidden md:flex -right-4 bg-white border-2 border-neutral-100 text-primary hover:bg-primary hover:text-white transition-all shadow-lg h-10 w-10 z-20" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
