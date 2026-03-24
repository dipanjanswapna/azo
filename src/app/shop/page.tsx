
"use client";

import { useState } from 'react';
import { FilterSidebar } from '@/components/shop/filter-sidebar';
import { ProductCard } from '@/components/home/product-card';
import { PRODUCTS } from '@/app/lib/products';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { Button } from '@/components/ui/button';
import { Filter, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';

export default function ShopPage() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <div className="balanced-container py-8 md:py-12">
      {/* breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">Shop All</span>
      </nav>

      <ShopHeroCarousel />

      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block w-64 lg:w-72 sticky top-24 shrink-0">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
            <div className="w-1 h-5 bg-primary rounded-full" />
            <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-primary" /> Filter Options
            </h2>
          </div>
          <FilterSidebar />
        </aside>

        {/* Main Product Feed */}
        <div className="flex-1 space-y-8">
          {/* Mobile Filter Toggle & Summary */}
          <div className="flex items-center justify-between md:mb-6">
            <div className="space-y-0.5">
              <h1 className="text-2xl md:text-3xl font-black font-headline uppercase tracking-tighter text-primary">Explore All</h1>
              <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest">{PRODUCTS.length} Premium Products Found</p>
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-primary/20 text-primary font-black rounded-full h-10 px-6 gap-2 text-[10px] uppercase tracking-widest shadow-sm">
                  <Filter size={14} /> Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[300px]">
                <FilterSidebar onClose={() => setIsFilterOpen(false)} />
              </SheetContent>
            </Sheet>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination Placeholder */}
          <div className="pt-12 flex justify-center">
            <Button variant="outline" className="border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full h-12 px-10 font-black uppercase tracking-widest text-[10px] shadow-lg transition-all duration-300">
              Load More Products
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
