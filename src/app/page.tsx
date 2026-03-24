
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
      
      <div className="py-8 md:py-16 space-y-6 md:space-y-10">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-bold font-headline text-primary tracking-tight">
            Explore Catalog
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl">
            Premium gear curated for modern tech enthusiasts.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <ScrollArea className="w-full whitespace-nowrap pb-4">
            <TabsList className="inline-flex h-10 items-center justify-start rounded-xl bg-secondary p-1 text-muted-foreground w-auto">
              <TabsTrigger 
                value="all" 
                className="rounded-lg px-4 py-1.5 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all text-xs md:text-sm"
              >
                All Products
              </TabsTrigger>
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat.toLowerCase()} 
                  className="rounded-lg px-4 py-1.5 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all text-xs md:text-sm"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
          
          <div className="mt-6">
            <TabsContent value="all" className="m-0">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {PRODUCTS.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            {categories.map(cat => (
              <TabsContent key={cat} value={cat.toLowerCase()} className="m-0">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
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
