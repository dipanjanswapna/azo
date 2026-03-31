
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
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface CategoryNewArrivalsProps {
  categorySlug: string;
}

export function CategoryNewArrivals({ categorySlug }: CategoryNewArrivalsProps) {
  const motherCategory = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  const baseProducts = useMemo(() => {
    if (!motherCategory) return [];
    return PRODUCTS.filter(p => 
      p.motherCategory.toLowerCase() === motherCategory.name.toLowerCase() || 
      p.category.toLowerCase() === categorySlug.toLowerCase()
    );
  }, [categorySlug, motherCategory]);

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
    <section className="py-2 space-y-6 relative mt-4 mb-12">
      {/* Red Sticker Badge */}
      <div className="absolute -top-3 left-0 z-20">
        <div className="bg-[#FF3B30] text-white px-6 py-2 rounded-r-full rounded-tl-lg font-black text-xs md:text-sm uppercase tracking-widest shadow-xl border-l-4 border-black/10">
          New Arrivals
        </div>
      </div>

      <div className="border border-neutral-100 rounded-[2rem] p-4 md:p-8 pt-12 md:pt-14 bg-white shadow-sm space-y-8">
        {/* Filter Pills */}
        <div className="space-y-4">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex gap-3 px-1">
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setActiveFilter(option)}
                  className={cn(
                    "px-6 py-2.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest border transition-all active:scale-95",
                    activeFilter === option 
                      ? "bg-white border-[#FF3B30] text-[#FF3B30] shadow-sm" 
                      : "bg-white border-neutral-200 text-neutral-500 hover:border-[#FF3B30]/30"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
        </div>

        {/* Product Carousel - 6 Items per Row on XL */}
        <div className="relative group px-2 md:px-0">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {filteredProducts.map((product) => (
                <CarouselItem key={product.id} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/6">
                  <ArrivalCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <CarouselPrevious className="hidden md:flex -left-6 bg-white border border-neutral-100 shadow-lg text-neutral-400 hover:text-[#FF3B30] transition-all h-10 w-10 z-20" />
            <CarouselNext className="hidden md:flex -right-6 bg-white border border-neutral-100 shadow-lg text-neutral-400 hover:text-[#FF3B30] transition-all h-10 w-10 z-20" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

function ArrivalCard({ product }: { product: Product }) {
  const discount = product.oldPrice 
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) 
    : 0;

  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <div className="bg-white border-2 border-[#FF3B30]/10 group-hover:border-[#FF3B30] rounded-2xl p-3 flex flex-col h-full transition-all duration-300 shadow-sm hover:shadow-md">
        <div className="relative aspect-square mb-4 bg-neutral-50 rounded-xl overflow-hidden flex items-center justify-center">
          {/* Discount Badge */}
          {discount > 0 && (
            <div className="absolute top-2 left-2 z-10 bg-[#22C55E] text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-sm">
              -{discount}%
            </div>
          )}

          {/* Sold Out Label */}
          {product.stock === 0 && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#FF3B30] text-white text-[9px] font-black px-3 py-1 rounded-full shadow-lg uppercase tracking-widest whitespace-nowrap">
              Sold Out
            </div>
          )}

          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex-1 space-y-2 text-center">
          <h3 className="text-[11px] md:text-xs font-black text-neutral-800 line-clamp-2 uppercase tracking-tight h-8 leading-tight group-hover:text-[#FF3B30] transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-center gap-2 pt-1">
            {product.oldPrice && (
              <span className="text-[10px] md:text-xs text-neutral-400 line-through font-bold">
                {product.oldPrice.toLocaleString()}৳
              </span>
            )}
            <span className="text-xs md:text-sm font-black text-[#FF3B30]">
              {product.price.toLocaleString()}৳
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
