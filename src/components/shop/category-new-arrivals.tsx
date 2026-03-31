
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

interface CategoryNewArrivalsProps {
  categorySlug: string;
}

export function CategoryNewArrivals({ categorySlug }: CategoryNewArrivalsProps) {
  const motherCategory = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  // Filter products for this mother category to show in "New Arrivals"
  const baseProducts = useMemo(() => {
    if (!motherCategory) return [];
    return PRODUCTS.filter(p => 
      p.motherCategory.toLowerCase() === motherCategory.name.toLowerCase() || 
      p.category.toLowerCase() === categorySlug.toLowerCase()
    );
  }, [categorySlug, motherCategory]);

  // Extract unique sub-categories/brands for the filter pills based on available products
  const filterOptions = useMemo(() => {
    const categories = new Set<string>();
    categories.add('All Products');
    baseProducts.forEach(p => {
      if (p.category) categories.add(p.category);
    });
    return Array.from(categories);
  }, [baseProducts]);

  const [activeFilter, setActiveFilter] = useState('All Products');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Products') return baseProducts;
    return baseProducts.filter(p => p.category === activeFilter);
  }, [baseProducts, activeFilter]);

  if (baseProducts.length === 0) return null;

  return (
    <section className="py-8 space-y-6 relative mt-12 mb-12">
      {/* Signature Red Featured Badge from image reference */}
      <div className="absolute -top-4 left-0 z-10">
        <div className="bg-[#FF3B30] text-white px-8 py-2.5 rounded-full font-black text-sm md:text-base uppercase tracking-tight shadow-xl flex items-center gap-2">
          Featured Products
        </div>
      </div>

      <div className="border border-neutral-100 rounded-[2rem] p-4 md:p-8 pt-14 md:pt-16 bg-white shadow-sm space-y-8">
        {/* Filter Pills - Horizontal Scrollable Row */}
        <div className="space-y-4">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-3 px-1">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setActiveFilter(option)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest border-2 transition-all active:scale-95",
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

        {/* Product Carousel - Exactly 5 Items per Row on Desktop */}
        <div className="relative group px-2 md:px-6">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {filteredProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Professional Navigation Arrows */}
            <CarouselPrevious className="hidden md:flex -left-4 bg-white border-2 border-neutral-100 text-primary hover:bg-primary hover:text-white transition-all shadow-lg h-10 w-10 z-20" />
            <CarouselNext className="hidden md:flex -right-4 bg-white border-2 border-neutral-100 text-primary hover:bg-primary hover:text-white transition-all shadow-lg h-10 w-10 z-20" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
