"use client";

import { useState } from 'react';
import { FilterSidebar } from '@/components/shop/filter-sidebar';
import { ProductCard } from '@/components/home/product-card';
import { PRODUCTS } from '@/app/lib/products';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { Button } from '@/components/ui/button';
import { Filter, ChevronRight, ChevronLeft } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ShopPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 32;
  const totalPages = 166; // Simulated for prototype

  return (
    <div className="balanced-container py-8 md:py-12">
      {/* breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">Shop All</span>
      </nav>

      <ShopHeroCarousel />

      <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-start">
        {/* Desktop Sidebar Filters - Thinner */}
        <aside className="hidden md:block w-48 lg:w-56 sticky top-24 shrink-0">
          <FilterSidebar onFilterChange={(f) => console.log('Auto-apply filters:', f)} />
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
              <SheetContent side="left" className="p-0 w-[280px]">
                <FilterSidebar onFilterChange={(f) => console.log('Auto-apply:', f)} />
              </SheetContent>
            </Sheet>
          </div>

          {/* Grid - 4 Columns on Desktop, 2 Columns on Mobile (Matches Reference) */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {/* Show 32 products (simulated expanded list) */}
            {Array.from({ length: 32 }).map((_, i) => {
              const product = PRODUCTS[i % PRODUCTS.length];
              return <ProductCard key={`${product.id}-${i}`} product={product} />;
            })}
          </div>

          {/* Professional Pagination Footer - Fully Responsive */}
          <div className="pt-16 pb-8 border-t flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-3">
              <Button 
                variant="outline" 
                size="sm"
                className="h-9 px-4 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              >
                <ChevronLeft size={14} className="mr-1" /> Previous
              </Button>

              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[200px] sm:max-w-none">
                {[1, 2, 3, 4, 5].map(p => (
                  <Button
                    key={p}
                    variant={currentPage === p ? "default" : "ghost"}
                    size="sm"
                    className={cn(
                      "w-9 h-9 min-w-[36px] rounded-xl font-black text-xs transition-all",
                      currentPage === p ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:text-primary"
                    )}
                    onClick={() => setCurrentPage(p)}
                  >
                    {p}
                  </Button>
                ))}
                <span className="px-1 text-muted-foreground">...</span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-10 h-9 min-w-[40px] rounded-xl font-black text-xs text-muted-foreground" 
                  onClick={() => setCurrentPage(166)}
                >
                  166
                </Button>
              </div>

              <Button 
                variant="outline" 
                size="sm"
                className="h-9 px-4 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest hover:bg-primary hover:text-white transition-all"
                onClick={() => setCurrentPage(p => Math.min(166, p + 1))}
              >
                Next <ChevronRight size={14} className="ml-1" />
              </Button>
            </div>

            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
              Page <span className="text-primary">{currentPage}</span> of <span className="text-primary">{totalPages}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
