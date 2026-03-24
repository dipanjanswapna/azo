
"use client";

import { PRODUCTS } from '@/app/lib/products';
import { ProductCard } from '@/components/home/product-card';
import { Hero } from '@/components/home/hero';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));

  return (
    <div className="container mx-auto px-4 pb-12">
      <Hero />
      
      <div className="py-12 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div className="space-y-2">
            <h2 className="text-4xl font-bold font-headline text-primary">Explore Our Catalog</h2>
            <p className="text-muted-foreground text-lg">Premium gear for modern enthusiasts.</p>
          </div>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="bg-white p-1 rounded-full border mb-8 h-12">
            <TabsTrigger value="all" className="rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-white">All Products</TabsTrigger>
            {categories.map(cat => (
              <TabsTrigger 
                key={cat} 
                value={cat.toLowerCase()} 
                className="rounded-full px-6 data-[state=active]:bg-primary data-[state=active]:text-white"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value="all">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {PRODUCTS.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </TabsContent>

          {categories.map(cat => (
            <TabsContent key={cat} value={cat.toLowerCase()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {PRODUCTS.filter(p => p.category === cat).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <RecommendationsSection />
    </div>
  );
}
