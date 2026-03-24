
"use client";

import { useEffect, useState, useRef } from 'react';
import { personalizedProductRecommendations } from '@/ai/flows/personalized-product-recommendations-flow';
import { useCart } from '@/app/lib/cart-context';
import { PRODUCTS, Product } from '@/app/lib/products';
import { ProductCard } from '@/components/home/product-card';
import { Sparkles } from 'lucide-react';

export function RecommendationsSection() {
  const { cart, browsingHistory } = useCart();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const lastInputs = useRef({ cartLength: 0, historyLength: 0 });

  useEffect(() => {
    async function getRecommendations() {
      // Avoid infinite loops by checking if lengths actually changed
      if (browsingHistory.length === lastInputs.current.historyLength && 
          cart.length === lastInputs.current.cartLength) return;
      
      if (browsingHistory.length === 0 && cart.length === 0) return;
      
      lastInputs.current = { cartLength: cart.length, historyLength: browsingHistory.length };
      setLoading(true);

      try {
        const result = await personalizedProductRecommendations({
          browsingHistory,
          cartItems: cart.map(item => ({ id: item.id, name: item.name, quantity: item.quantity })),
          availableProducts: PRODUCTS.map(p => ({ 
            id: p.id, 
            name: p.name, 
            description: p.description, 
            category: p.category, 
            price: p.price 
          }))
        });

        const recommendedProducts = result.recommendations
          .map(name => PRODUCTS.find(p => p.name === name))
          .filter((p): p is Product => !!p);

        setRecommendations(recommendedProducts);
      } catch (error) {
        console.error("Failed to get recommendations", error);
      } finally {
        setLoading(false);
      }
    }

    getRecommendations();
  }, [cart, browsingHistory]);

  if (recommendations.length === 0 && !loading) return null;

  return (
    <section className="py-8 md:py-12 bg-primary/5 rounded-2xl px-4 md:px-8 my-8 md:my-12 border border-primary/10">
      <div className="flex items-center gap-2 mb-6 md:mb-8">
        <div className="p-2 bg-primary rounded-lg text-white">
          <Sparkles size={20} className="md:w-6 md:h-6" />
        </div>
        <div>
          <h2 className="text-xl md:text-3xl font-bold font-headline text-primary">Just For You</h2>
          <p className="text-xs md:text-sm text-primary/60 font-medium">AI-powered recommendations</p>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-6">
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="aspect-[4/5] bg-primary/5 animate-pulse rounded-xl border border-primary/10" />
          ))
        ) : (
          recommendations.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </div>
    </section>
  );
}
