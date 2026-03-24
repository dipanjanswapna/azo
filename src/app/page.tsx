
"use client";

import { PRODUCTS } from '@/app/lib/products';
import { ProductCard } from '@/components/home/product-card';
import { Hero } from '@/components/home/hero';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function Home() {
  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

  return (
    <div className="responsive-container pb-12">
      <Hero />
      
      <div className="py-8 md:py-12 space-y-6 md:space-y-8">
        <div className="space-y-1">
          <h2 className="text-xl md:text-3xl font-bold font-headline text-primary tracking-tight">
            Our Catalog
          </h2>
          <p className="text-muted-foreground text-xs md:text-sm max-w-2xl">
            Premium tech curated for you.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <ScrollArea className="w-full whitespace-nowrap pb-2">
            <TabsList className="inline-flex h-9 items-center justify-start rounded-xl bg-secondary/50 p-1 text-muted-foreground w-auto">
              <TabsTrigger 
                value="all" 
                className="rounded-lg px-4 py-1.5 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all text-xs"
              >
                All
              </TabsTrigger>
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat.toLowerCase()} 
                  className="rounded-lg px-4 py-1.5 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all text-xs"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
          
          <div className="mt-4">
            <TabsContent value="all" className="m-0">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
                {PRODUCTS.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            {categories.map(cat => (
              <TabsContent key={cat} value={cat.toLowerCase()} className="m-0">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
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
