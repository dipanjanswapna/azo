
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
      
      <div className="py-8 md:py-16 space-y-8 md:space-y-12">
        <div className="space-y-3">
          <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary tracking-tight">
            Explore Catalog
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl">
            Premium gear curated for modern tech enthusiasts. Filter by category to find exactly what you need.
          </p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <ScrollArea className="w-full whitespace-nowrap pb-4">
            <TabsList className="inline-flex h-12 items-center justify-start rounded-2xl bg-secondary p-1 text-muted-foreground w-auto">
              <TabsTrigger 
                value="all" 
                className="rounded-xl px-6 py-2 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
              >
                All Products
              </TabsTrigger>
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat.toLowerCase()} 
                  className="rounded-xl px-6 py-2 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
            <ScrollBar orientation="horizontal" className="invisible" />
          </ScrollArea>
          
          <div className="mt-8">
            <TabsContent value="all" className="m-0">
              <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
                {PRODUCTS.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>

            {categories.map(cat => (
              <TabsContent key={cat} value={cat.toLowerCase()} className="m-0">
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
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
