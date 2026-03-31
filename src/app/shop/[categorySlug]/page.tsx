
"use client";

import { useMemo, Suspense } from 'react';
import { useParams } from 'next/navigation';
import { CATEGORIES } from '@/app/lib/categories';
import { ShopHeroCarousel } from '@/components/shop/shop-hero-carousel';
import { ChevronRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

function CategoryLandingContent() {
  const { categorySlug } = useParams();

  const categoryData = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug) || { name: String(categorySlug).toUpperCase() };
  }, [categorySlug]);

  return (
    <div className="balanced-container py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-8 text-[10px] md:text-xs font-black uppercase tracking-widest overflow-x-auto no-scrollbar whitespace-nowrap">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={12} className="text-muted-foreground/40 shrink-0" />
        <span className="text-primary">{categoryData.name} Landing Hub</span>
      </nav>

      {/* Category Specific Hero Carousel */}
      <ShopHeroCarousel category={String(categorySlug)} />

      {/* Landing Content Section */}
      <div className="mt-12 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-black font-headline uppercase tracking-tighter text-primary">
            Explore {categoryData.name}
          </h1>
          <p className="text-sm md:text-base text-muted-foreground font-medium leading-relaxed">
            Welcome to the dedicated {categoryData.name} portal. Discover cutting-edge technology and premium inventory curated for performance and lifestyle.
          </p>
          <div className="pt-4">
            <Button asChild className="h-14 px-8 rounded-xl font-black uppercase tracking-widest shadow-lg">
              <Link href="/shop" className="flex items-center gap-2">
                Visit Master Shop <ArrowRight size={18} />
              </Link>
            </Button>
          </div>
        </div>

        {/* Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
          <div className="bg-primary/5 p-8 rounded-3xl border border-primary/10 flex flex-col justify-between aspect-[16/9]">
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-primary">New Arrivals</h3>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Latest {categoryData.name} Protocol</p>
            </div>
            <Link href="/shop" className="text-primary font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 hover:underline">
              View Collection <ChevronRight size={14} />
            </Link>
          </div>
          <div className="bg-neutral-50 p-8 rounded-3xl border border-neutral-200 flex flex-col justify-between aspect-[16/9]">
            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-neutral-800">Elite Deals</h3>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Seasonal Discounts Active</p>
            </div>
            <Link href="/shop" className="text-neutral-800 font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-2 hover:underline">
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
