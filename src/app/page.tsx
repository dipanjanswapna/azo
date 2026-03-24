
"use client";

import { PRODUCTS } from '@/app/lib/products';
import { ProductCard } from '@/components/home/product-card';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { CategorySection } from '@/components/home/category-section';
import { FlashSaleSection } from '@/components/home/flash-sale-section';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function Home() {
  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

  return (
    <div className="balanced-container pb-12">
      <HeroCarousel />
      
      <CategorySection />
      
      <FlashSaleSection />
      
      {/* Responsive Section */}
      <div className="py-8 space-y-6">
        <div className="text-center md:text-left">
          <h2 className="text-xl md:text-2xl font-black font-headline text-primary uppercase">
            Product Catalog
          </h2>
          <p className="text-muted-foreground text-[10px] md:text-xs">
            Simple, Accessible, Reliable.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <ScrollArea className="w-full whitespace-nowrap pb-2">
            <TabsList className="inline-flex h-9 items-center justify-center md:justify-start rounded-xl bg-secondary p-1 w-full md:w-auto">
              <TabsTrigger 
                value="all" 
                className="rounded-lg px-6 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-white transition-all text-xs font-bold"
              >
                All
              </TabsTrigger>
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat.toLowerCase()} 
                  className="rounded-lg px-6 py-1.5 data-[state=active]:bg-primary data-[state=active]:text-white transition-all text-xs font-bold"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
          
          <div className="mt-6">
            <TabsContent value="all" className="m-0">
              {/* Grid Layout: 2 items on mobile, 5 items on desktop */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 justify-center">
                {PRODUCTS.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            {categories.map(cat => (
              <TabsContent key={cat} value={cat.toLowerCase()} className="m-0">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6 justify-center">
                  {PRODUCTS.filter(p => p.category === cat).map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>

      <RecommendationsSection />
    </div>
  );
}
