
"use client";

import { useMemo, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { CATEGORIES } from '@/app/lib/categories';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { CategoriesToBag } from '@/components/shop/categories-to-bag';
import { CategoryNewArrivals } from '@/components/shop/category-new-arrivals';
import { CategoryFlashSale } from '@/components/shop/category-flash-sale';
import { ChevronRight, LayoutGrid, Zap, Sparkles } from 'lucide-react';
import Link from 'next/link';

function CategoryLandingContent() {
  const { categorySlug } = useParams();

  const categoryData = useMemo(() => {
    const slug = Array.isArray(categorySlug) ? categorySlug[0] : categorySlug;
    return CATEGORIES.find(c => c.slug === slug);
  }, [categorySlug]);

  if (!categoryData) {
    return (
      <div className="balanced-container py-20 text-center space-y-6">
        <h1 className="text-4xl font-black uppercase tracking-tighter text-primary">Category Not Found</h1>
        <Link href="/shop">
          <button className="bg-primary text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-xs">Return to Shop All</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="balanced-container py-4 md:py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6 md:mb-10 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{categoryData.name} Landing Hub</span>
      </nav>

      {/* Header Info */}
      <div className="mb-8 md:mb-12 space-y-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-2.5 rounded-2xl text-primary">
            <LayoutGrid size={24} />
          </div>
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-neutral-900 leading-none">
            {categoryData.name} <span className="text-primary">Ecosystem</span>
          </h1>
        </div>
        <p className="text-sm md:text-lg font-bold text-muted-foreground max-w-2xl leading-relaxed">
          {categoryData.description}
        </p>
      </div>

      {/* Main Sections with Standardized Tight Spacing */}
      <div className="space-y-12 md:space-y-20">
        {/* Category Specific Hero Carousel */}
        <ShopHeroCarousel category={categoryData.slug} />

        {/* Horizontal Scroll Discovery Grid - "Categories To Bag" */}
        <CategoriesToBag categorySlug={categoryData.slug} />

        {/* Category Specific Flash Sale */}
        <div className="relative">
          <div className="absolute -left-4 top-0 bottom-0 w-1 bg-orange-500 rounded-full opacity-20" />
          <CategoryFlashSale categorySlug={categoryData.slug} />
        </div>

        {/* New Arrivals Section with Dynamic Filters & 5-per-row Carousel */}
        <div className="relative">
          <div className="absolute -left-4 top-0 bottom-0 w-1 bg-primary rounded-full opacity-20" />
          <CategoryNewArrivals categorySlug={categoryData.slug} />
        </div>
      </div>
      
      {/* Bottom spacing for aesthetics */}
      <div className="h-12 md:h-20" />
    </div>
  );
}

export default function CategoryLandingPage() {
  return (
    <Suspense fallback={<div className="balanced-container py-20 text-center"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" /></div>}>
      <CategoryLandingContent />
    </Suspense>
  );
}
