
"use client";

import { useMemo, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { CATEGORIES } from '@/app/lib/categories';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { CategoriesToBag } from '@/components/shop/categories-to-bag';
import { CategoryNewArrivals } from '@/components/shop/category-new-arrivals';
import { CategoryFlashSale } from '@/components/shop/category-flash-sale';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

function CategoryLandingContent() {
  const { categorySlug } = useParams();

  const categoryData = useMemo(() => {
    const slug = Array.isArray(categorySlug) ? categorySlug[0] : categorySlug;
    const cat = CATEGORIES.find(c => c.slug === slug);
    return cat || { name: String(slug).toUpperCase(), slug: String(slug) };
  }, [categorySlug]);

  return (
    <div className="balanced-container py-4 md:py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6 md:mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{categoryData.name} Landing Hub</span>
      </nav>

      {/* Main Sections with Tight Spacing */}
      <div className="space-y-12 md:space-y-16">
        {/* Category Specific Hero Carousel */}
        <ShopHeroCarousel category={categoryData.slug} />

        {/* Horizontal Scroll Discovery Grid - "Categories To Bag" */}
        <CategoriesToBag categorySlug={categoryData.slug} />

        {/* Category Specific Flash Sale - Positioned before New Arrivals */}
        <CategoryFlashSale categorySlug={categoryData.slug} />

        {/* New Arrivals Section with Dynamic Filters & 5-per-row Carousel */}
        <CategoryNewArrivals categorySlug={categoryData.slug} />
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
