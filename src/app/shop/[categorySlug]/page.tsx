
"use client";

import { useParams } from 'next/navigation';
import { FilterSidebar } from '@/components/shop/filter-sidebar';
import { ProductCard } from '@/components/home/product-card';
import { PRODUCTS } from '@/app/lib/products';
import { CATEGORIES } from '@/app/lib/categories';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { Button } from '@/components/ui/button';
import { Filter, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';

export default function CategoryShopPage() {
  const { categorySlug } = useParams();
  const categoryData = CATEGORIES.find(c => c.slug === categorySlug);
  
  const filteredProducts = PRODUCTS.filter(p => 
    p.category.toLowerCase() === categorySlug || 
    p.motherCategory.toLowerCase() === categorySlug
  );

  if (!categoryData && filteredProducts.length === 0) {
    return (
      <div className="container py-20 text-center space-y-6">
        <h1 className="text-3xl font-black font-headline uppercase text-primary">Category Not Found</h1>
        <Button asChild className="rounded-full bg-primary hover:bg-primary/90 px-8"><Link href="/shop">Back to Shop</Link></Button>
      </div>
    );
  }

  const title = categoryData?.name || (typeof categorySlug === 'string' ? categorySlug.toUpperCase() : 'Category');

  return (
    <div className="balanced-container py-8 md:py-12">
      {/* breadcrumb */}
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop All</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{title}</span>
      </nav>

      <ShopHeroCarousel category={typeof categorySlug === 'string' ? categorySlug : undefined} />

      <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
        <aside className="hidden md:block w-64 lg:w-72 sticky top-24 shrink-0">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
            <div className="w-1 h-5 bg-primary rounded-full" />
            <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
              <SlidersHorizontal size={14} className="text-primary" /> Filter {title}
            </h2>
          </div>
          <FilterSidebar />
        </aside>

        <div className="flex-1 space-y-8">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <h1 className="text-2xl md:text-4xl font-black font-headline uppercase tracking-tighter text-primary">{title}</h1>
              <p className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest">{filteredProducts.length} Results Available</p>
            </div>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden border-primary/20 text-primary font-black rounded-full h-10 px-6 gap-2 text-[10px] uppercase tracking-widest">
                  <Filter size={14} /> Filter
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-[300px]">
                <FilterSidebar />
              </SheetContent>
            </Sheet>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-primary/5 rounded-xl border border-dashed border-primary/20">
              <p className="font-bold text-muted-foreground">No products found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
