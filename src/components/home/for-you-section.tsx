
"use client";

import { useState, useEffect } from 'react';
import { PRODUCTS, Product } from '@/app/lib/products';
import { ProductCard } from './product-card';
import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw } from 'lucide-react';

export function ForYouSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [visibleCount, setVisibleCount] = useState(32);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Shuffle and expand to show variety and meet the "32" product requirement
    const loadProducts = () => {
      // Create a shuffled version of the products
      const shuffledBase = [...PRODUCTS].sort(() => Math.random() - 0.5);
      
      // Expand the list to handle "Load More" and large initial count
      const expanded = Array.from({ length: 160 }, (_, i) => ({
        ...shuffledBase[i % shuffledBase.length],
        id: `fy-${shuffledBase[i % shuffledBase.length].id}-${i}`
      }));
      
      setProducts(expanded);
      setLoading(false);
    };

    // Small timeout to simulate loading and ensure randomization happens on client
    const timer = setTimeout(loadProducts, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 16);
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-muted-foreground flex flex-col items-center gap-2">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="font-bold text-sm uppercase tracking-widest">Loading Your Collection...</p>
      </div>
    );
  }

  return (
    <section className="py-12 space-y-10">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
          <Sparkles size={12} className="animate-pulse" /> Just For You
        </div>
        <h2 className="text-3xl md:text-4xl font-black font-headline text-primary uppercase tracking-tighter">
          Discover More
        </h2>
        <p className="text-muted-foreground text-xs md:text-sm max-w-lg leading-relaxed">
          Our specialized recommendation engine has curated these premium gadgets randomly for your unique discovery journey.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {products.slice(0, visibleCount).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {visibleCount < products.length && (
        <div className="flex justify-center pt-10">
          <Button 
            onClick={handleLoadMore}
            variant="outline" 
            className="h-14 px-12 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-xl font-black uppercase tracking-widest text-xs transition-all duration-300 shadow-lg hover:shadow-primary/20"
          >
            Load More Products
          </Button>
        </div>
      )}
    </section>
  );
}
