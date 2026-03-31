"use client";

import { useState, useMemo, useCallback } from 'react';
import { FilterSidebar, type FilterState } from '@/components/shop/filter-sidebar';
import { ProductCard } from '@/components/home/product-card';
import { PRODUCTS, Product } from '@/app/lib/products';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { Button } from '@/components/ui/button';
import { Filter, ChevronRight, ChevronLeft, LayoutGrid } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ShopPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<FilterState | null>(null);
  const ITEMS_PER_PAGE = 32;

  // Memoized filter logic
  const filteredProducts = useMemo(() => {
    if (!filters) return PRODUCTS;

    return PRODUCTS.filter(product => {
      // Price Filter
      const inPriceRange = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
      if (!inPriceRange) return false;

      // Category / Brand Filters
      for (const [section, values] of Object.entries(filters.categories)) {
        if (values.length === 0) continue;

        if (section === 'Mother Category' && !values.includes(product.motherCategory)) return false;
        if (section === 'Categories' && !values.includes(product.category)) return false;
        if (section === 'Sub Category' && !values.includes(product.subCategory)) return false;
        if (section === 'Brand' && !values.includes(product.brand)) return false;
        if (section === 'Color' && product.color && !values.includes(product.color)) return false;
      }

      return true;
    });
  }, [filters]);

  // Handle pagination for filtered results
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  
  const displayProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredProducts.slice(start, end);
  }, [filteredProducts, currentPage]);

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to page 1 on filter change
  }, []);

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
        <span className="text-primary">Shop All Products</span>
      </nav>

      <ShopHeroCarousel />

      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
        {/* Desktop Sidebar - Sticky Card with ScrollArea */}
        <aside className="hidden md:block w-64 lg:w-72 sticky top-28 h-[calc(100vh-140px)] shrink-0">
          <FilterSidebar onFilterChange={handleFilterChange} />
        </aside>

        {/* Main Product Area */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-xl text-white shadow-lg">
                  <LayoutGrid size={20} />
                </div>
                <h1 className="text-2xl md:text-4xl font-black font-headline uppercase tracking-tighter text-primary">Explore All</h1>
              </div>
              <p className="text-[10px] md:text-xs font-black text-muted-foreground uppercase tracking-[0.2em] pl-14">
                Showing {filteredProducts.length} Results
              </p>
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-primary/20 text-primary font-black rounded-xl h-12 px-6 gap-2 text-[10px] uppercase tracking-widest shadow-lg bg-white">
                  <Filter size={14} /> Filter Options
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[300px] border-none">
                <FilterSidebar onFilterChange={handleFilterChange} className="rounded-none border-none shadow-none" />
              </SheetContent>
            </Sheet>
          </div>

          {/* Product Grid */}
          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center space-y-4 bg-neutral-50 rounded-3xl border border-dashed border-primary/20">
              <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Filter className="text-primary/20" size={40} />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black uppercase text-primary tracking-tighter">No items found</h3>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Try adjusting your filters to find what you need.</p>
              </div>
              <Button onClick={() => window.location.reload()} variant="outline" className="rounded-xl border-primary text-primary font-black uppercase text-[10px] tracking-widest">Clear All Filters</Button>
            </div>
          )}

          {/* Pagination Section */}
          {totalPages > 1 && (
            <div className="pt-20 pb-12 border-t mt-12 flex flex-col items-center gap-8 bg-neutral-50/30 rounded-3xl p-8">
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="h-11 px-6 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest bg-white shadow-sm"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  <ChevronLeft size={16} className="mr-1" /> Prev
                </Button>

                <div className="flex items-center gap-1.5">
                  {getPageNumbers().map((p, i) => (
                    <Button
                      key={i}
                      variant={currentPage === p ? "default" : "ghost"}
                      size="sm"
                      className={cn(
                        "w-11 h-11 min-w-[44px] rounded-xl font-black text-xs transition-all",
                        currentPage === p ? "bg-primary text-white shadow-lg scale-110" : "text-muted-foreground hover:bg-white hover:text-primary",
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
                  className="h-11 px-6 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest bg-white shadow-sm"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  Next <ChevronRight size={16} className="ml-1" />
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-px bg-primary/20" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                  Protocol {currentPage} OF {totalPages}
                </p>
                <div className="w-8 h-px bg-primary/20" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
