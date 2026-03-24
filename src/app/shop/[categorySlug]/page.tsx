
"use client";

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import { FilterSidebar } from '@/components/shop/filter-sidebar';
import { ProductCard } from '@/components/home/product-card';
import { PRODUCTS } from '@/app/lib/products';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { Button } from '@/components/ui/button';
import { Filter, ChevronRight, ChevronLeft } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function CategoryShopPage() {
  const { categorySlug } = useParams();
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 32;
  
  const title = typeof categorySlug === 'string' ? categorySlug.toUpperCase() : 'Category';

  // For simulation, let's assume each category has about 120 products (4 pages)
  const TOTAL_SIMULATED_ITEMS = 128; 
  const totalPages = Math.ceil(TOTAL_SIMULATED_ITEMS / ITEMS_PER_PAGE);

  const displayProducts = useMemo(() => {
    return Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => {
      const baseProduct = PRODUCTS[i % PRODUCTS.length];
      return {
        ...baseProduct,
        id: `cat-${categorySlug}-${currentPage}-${i}`
      };
    });
  }, [currentPage, categorySlug]);

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, '...', totalPages);
      } else if (currentPage >= totalPages - 3) {
        pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }
    return pages;
  };

  const handlePageChange = (page: number | string) => {
    if (typeof page === 'number') {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="balanced-container py-8 md:py-12">
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop All</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{title}</span>
      </nav>

      <ShopHeroCarousel category={typeof categorySlug === 'string' ? categorySlug : undefined} />

      <div className="flex flex-col md:flex-row gap-6 lg:gap-10 items-start">
        <aside className="hidden md:block w-48 lg:w-56 sticky top-24 shrink-0">
          <FilterSidebar />
        </aside>

        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h1 className="text-2xl md:text-3xl font-black font-headline uppercase tracking-tighter text-primary">{title}</h1>
              <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest">
                Showing {ITEMS_PER_PAGE} of {TOTAL_SIMULATED_ITEMS} Results
              </p>
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-primary/20 text-primary font-black rounded-full h-10 px-6 gap-2 text-[10px] uppercase tracking-widest">
                  <Filter size={14} /> Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[280px]">
                <FilterSidebar />
              </SheetContent>
            </Sheet>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {displayProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination Section */}
          <div className="pt-16 pb-8 border-t flex flex-col items-center gap-6">
            <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-3">
              <Button 
                variant="outline" 
                size="sm"
                className="h-9 px-4 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                <ChevronLeft size={14} className="mr-1" /> Previous
              </Button>

              <div className="flex items-center gap-1">
                {getPageNumbers().map((p, i) => (
                  <Button
                    key={i}
                    variant={currentPage === p ? "default" : "ghost"}
                    size="sm"
                    className={cn(
                      "w-9 h-9 min-w-[36px] rounded-xl font-black text-xs",
                      currentPage === p ? "bg-primary text-white shadow-lg" : "text-muted-foreground",
                      p === '...' && "cursor-default hover:bg-transparent"
                    )}
                    onClick={() => p !== '...' && handlePageChange(p as number)}
                  >
                    {p}
                  </Button>
                ))}
              </div>

              <Button 
                variant="outline" 
                size="sm"
                className="h-9 px-4 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest"
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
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
