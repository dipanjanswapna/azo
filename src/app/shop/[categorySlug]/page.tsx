
"use client";

import { useState, useMemo, useCallback, useEffect, Suspense } from 'react';
import { useParams, useRouter, useSearchParams, usePathname } from 'next/navigation';
import { FilterSidebar, type FilterState } from '@/components/shop/filter-sidebar';
import { ProductCard } from '@/components/home/product-card';
import { PRODUCTS } from '@/app/lib/products';
import { CATEGORIES } from '@/app/lib/categories';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { Button } from '@/components/ui/button';
import { Filter, ChevronRight, ChevronLeft, LayoutGrid, RotateCcw } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import { cn } from '@/lib/utils';

function CategoryShopContent() {
  const { categorySlug } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const ITEMS_PER_PAGE = 32;

  // Resolve the category name from slug
  const categoryData = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug) || { name: String(categorySlug).toUpperCase() };
  }, [categorySlug]);

  // Initialize filters from URL and category slug
  const initialFilters = useMemo(() => {
    const minPrice = Number(searchParams.get('minPrice')) || 0;
    const maxPrice = Number(searchParams.get('maxPrice')) || 5000;
    
    const categories: Record<string, string[]> = {};
    const brands = searchParams.get('brand')?.split(',').filter(Boolean) || [];
    const colors = searchParams.get('color')?.split(',').filter(Boolean) || [];

    // Pre-select based on slug
    const matchedMother = CATEGORIES.find(c => c.slug === categorySlug);
    if (matchedMother) {
      categories['Mother Category'] = [matchedMother.name];
    } else {
      // Try to match main category if it's not a mother category slug
      categories['Categories'] = [categoryData.name];
    }

    // Overlay URL selections
    const motherCats = searchParams.get('mother')?.split(',').filter(Boolean) || [];
    const mainCats = searchParams.get('category')?.split(',').filter(Boolean) || [];
    const subCats = searchParams.get('sub')?.split(',').filter(Boolean) || [];

    if (motherCats.length) categories['Mother Category'] = motherCats;
    if (mainCats.length) categories['Categories'] = mainCats;
    if (subCats.length) categories['Sub Category'] = subCats;
    if (brands.length) categories['Brand'] = brands;
    if (colors.length) categories['Color'] = colors;

    return {
      priceRange: [minPrice, maxPrice],
      categories
    };
  }, [searchParams, categorySlug, categoryData.name]);

  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setFilters(initialFilters);
  }, [initialFilters]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // 1. Price Range
      const inPriceRange = product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1];
      if (!inPriceRange) return false;

      // 2. Slug-based constraint (This is a Category-specific page)
      const matchedMother = CATEGORIES.find(c => c.slug === categorySlug);
      if (matchedMother) {
         // If it's a mother category page, it must match or stay within it
         if (product.motherCategory !== matchedMother.name && product.category !== matchedMother.name) return false;
      } else {
         // Specific category matching
         if (product.category.toLowerCase() !== String(categorySlug).toLowerCase()) return false;
      }

      // 3. User selections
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
  }, [filters, categorySlug]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const displayProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const updateUrl = useCallback((newFilters: FilterState) => {
    const params = new URLSearchParams();
    if (newFilters.priceRange[0] > 0) params.set('minPrice', newFilters.priceRange[0].toString());
    if (newFilters.priceRange[1] < 5000) params.set('maxPrice', newFilters.priceRange[1].toString());
    if (newFilters.categories['Mother Category']?.length) params.set('mother', newFilters.categories['Mother Category'].join(','));
    if (newFilters.categories['Categories']?.length) params.set('category', newFilters.categories['Categories'].join(','));
    if (newFilters.categories['Sub Category']?.length) params.set('sub', newFilters.categories['Sub Category'].join(','));
    if (newFilters.categories['Brand']?.length) params.set('brand', newFilters.categories['Brand'].join(','));
    if (newFilters.categories['Color']?.length) params.set('color', newFilters.categories['Color'].join(','));

    const query = params.toString();
    router.push(`${pathname}${query ? `?${query}` : ''}`, { scroll: false });
  }, [pathname, router]);

  const handleFilterChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    updateUrl(newFilters);
    setCurrentPage(1);
  }, [updateUrl]);

  const handlePageChange = (page: number | string) => {
    if (typeof page === 'number') {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 4) pages.push(1, 2, 3, 4, 5, '...', totalPages);
      else if (currentPage >= totalPages - 3) pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      else pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }
    return pages;
  };

  return (
    <div className="balanced-container py-8 md:py-12">
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{categoryData.name}</span>
      </nav>

      <ShopHeroCarousel category={String(categorySlug)} />

      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
        <aside className="hidden md:block w-64 lg:w-72 sticky top-28 h-[calc(100vh-140px)] shrink-0">
          <FilterSidebar onFilterChange={handleFilterChange} initialFilters={filters} />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="bg-primary p-2 rounded-xl text-white shadow-lg">
                  <LayoutGrid size={20} />
                </div>
                <h1 className="text-2xl md:text-4xl font-black font-headline uppercase tracking-tighter text-primary">
                  {categoryData.name}
                </h1>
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
                <FilterSidebar onFilterChange={handleFilterChange} initialFilters={filters} className="rounded-none border-none shadow-none" />
              </SheetContent>
            </Sheet>
          </div>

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
              <h3 className="text-lg font-black uppercase text-primary tracking-tighter">No items found in {categoryData.name}</h3>
              <Button asChild variant="outline" className="rounded-xl border-primary text-primary font-black uppercase text-[10px] tracking-widest">
                <Link href="/shop">Explore All Products</Link>
              </Button>
            </div>
          )}

          {totalPages > 1 && (
            <div className="pt-20 pb-12 border-t mt-12 flex flex-col items-center gap-8 bg-neutral-50/30 rounded-3xl p-8">
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
                <Button variant="outline" size="sm" className="h-11 px-6 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest bg-white shadow-sm" disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>
                  <ChevronLeft size={16} className="mr-1" /> Prev
                </Button>
                <div className="flex items-center gap-1.5">
                  {getPageNumbers().map((p, i) => (
                    <Button key={i} variant={currentPage === p ? "default" : "ghost"} size="sm" className={cn("w-11 h-11 min-w-[44px] rounded-xl font-black text-xs transition-all", currentPage === p ? "bg-primary text-white shadow-lg scale-110" : "text-muted-foreground hover:bg-white hover:text-primary", p === '...' && "cursor-default hover:bg-transparent")} onClick={() => p !== '...' && handlePageChange(p as number)}>
                      {p}
                    </Button>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="h-11 px-6 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest bg-white shadow-sm" disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)}>
                  Next <ChevronRight size={16} className="ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CategoryShopPage() {
  return (
    <Suspense fallback={
      <div className="balanced-container py-20 text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 font-black uppercase tracking-widest text-xs text-primary">Loading Category...</p>
      </div>
    }>
      <CategoryShopContent />
    </Suspense>
  );
}
