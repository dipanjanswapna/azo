
"use client";

import { useEffect, useState } from 'react';
import { personalizedProductRecommendations } from '@/ai/flows/personalized-product-recommendations-flow';
import { useCart } from '@/app/lib/cart-context';
import { PRODUCTS, Product } from '@/app/lib/products';
import { ProductCard } from '@/components/home/product-card';
import { Sparkles } from 'lucide-react';

export function RecommendationsSection() {
  const { cart, browsingHistory } = useCart();
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getRecommendations() {
      if (browsingHistory.length === 0 && cart.length === 0) return;
      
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
    <section className="py-12 bg-primary/5 rounded-3xl px-8 my-12">
      <div className="flex items-center gap-2 mb-8">
        <div className="p-2 bg-accent rounded-lg text-accent-foreground">
          <Sparkles size={24} />
        </div>
        <div>
          <h2 className="text-3xl font-bold font-headline">Just For You</h2>
          <p className="text-muted-foreground">AI-powered recommendations based on your taste</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-80 bg-muted animate-pulse rounded-2xl" />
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
