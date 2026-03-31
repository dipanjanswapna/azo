
"use client";

import { useMemo, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { CATEGORIES } from '@/app/lib/categories';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { CategoriesToBag } from '@/components/shop/categories-to-bag';
import { ChevronRight, ArrowRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

function CategoryLandingContent() {
  const { categorySlug } = useParams();

  const categoryData = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug) || { name: String(categorySlug).toUpperCase() };
  }, [categorySlug]);

  return (
    <div className="balanced-container py-6 md:py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{categoryData.name} Landing Hub</span>
      </nav>

      {/* Category Specific Hero Carousel */}
      <ShopHeroCarousel category={String(categorySlug)} />

      {/* Horizontal Scroll Categories Section */}
      <CategoriesToBag categorySlug={String(categorySlug)} />

      {/* Landing Content Section */}
      <div className="mt-8 md:mt-16 space-y-12">
        <div className="bg-primary/5 rounded-3xl p-8 md:p-12 text-center space-y-6 border border-primary/10">
          <div className="inline-flex p-4 bg-white rounded-2xl shadow-sm text-primary mb-2">
            <ShoppingBag size={40} />
          </div>
          <h1 className="text-3xl md:text-6xl font-black font-headline uppercase tracking-tighter text-primary">
            The {categoryData.name} <br className="hidden md:block" /> Experience
          </h1>
          <p className="text-sm md:text-lg text-muted-foreground font-medium leading-relaxed max-w-2xl mx-auto">
            Welcome to the dedicated {categoryData.name} portal. Discover cutting-edge technology and premium inventory curated for performance and lifestyle.
          </p>
          <div className="pt-4">
            <Button asChild className="h-14 px-10 rounded-xl font-black uppercase tracking-widest shadow-lg shadow-primary/20">
              <Link href="/shop" className="flex items-center gap-2">
                Browse Full Catalog <ArrowRight size={20} />
              </Link>
            </Button>
          </div>
        </div>

        {/* Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          <div className="bg-white p-8 rounded-3xl border border-neutral-100 shadow-sm flex flex-col justify-between aspect-[16/9] group hover:border-primary transition-all">
            <div className="space-y-2">
              <div className="w-10 h-1 bg-primary rounded-full mb-4" />
              <h3 className="text-3xl font-black uppercase tracking-tighter text-neutral-800">New Arrivals</h3>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Latest {categoryData.name} Protocol</p>
            </div>
            <Link href="/shop" className="text-primary font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 group-hover:translate-x-1 transition-transform">
              View Collection <ChevronRight size={14} />
            </Link>
          </div>
          <div className="bg-black p-8 rounded-3xl flex flex-col justify-between aspect-[16/9] group shadow-xl">
            <div className="space-y-2">
              <div className="w-10 h-1 bg-white rounded-full mb-4" />
              <h3 className="text-3xl font-black uppercase tracking-tighter text-white">Elite Deals</h3>
              <p className="text-xs font-bold text-white/60 uppercase tracking-widest">Seasonal Discounts Active</p>
            </div>
            <Link href="/shop" className="text-white font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 group-hover:translate-x-1 transition-transform">
              Secure Offer <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>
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
