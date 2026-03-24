
"use client";

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { PRODUCTS } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Check, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { RecommendationsSection } from '@/components/product/recommendations-section';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, trackView } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);

  useEffect(() => {
    if (product) {
      trackView(product.name);
    }
  }, [product, trackView]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12 mb-20">
        <div className="space-y-4">
          <div className="aspect-square bg-white rounded-3xl overflow-hidden shadow-lg border">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-square bg-muted rounded-xl overflow-hidden opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <Badge className="bg-accent text-accent-foreground">{product.category}</Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-headline">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
              </div>
              <span className="text-muted-foreground">(4.9/5 from 120 reviews)</span>
            </div>
            <p className="text-3xl font-bold text-primary">${product.price}</p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Key Features</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <div className="p-1 bg-accent/20 text-accent rounded-full">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <Button 
              onClick={() => addToCart(product)} 
              size="lg" 
              className="flex-1 bg-primary hover:bg-primary/90 h-14 text-lg font-bold rounded-2xl shadow-lg"
            >
              <ShoppingCart className="mr-2" /> Add to Shopping Cart
            </Button>
            <Button size="lg" variant="outline" className="flex-1 border-primary text-primary hover:bg-primary/5 h-14 text-lg font-bold rounded-2xl">
              Buy Now
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-8 border-t">
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="p-3 bg-blue-50 text-primary rounded-full"><Truck size={24} /></div>
              <span className="text-xs font-medium">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="p-3 bg-blue-50 text-primary rounded-full"><Shield size={24} /></div>
              <span className="text-xs font-medium">2 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <div className="p-3 bg-blue-50 text-primary rounded-full"><RotateCcw size={24} /></div>
              <span className="text-xs font-medium">30 Day Returns</span>
            </div>
          </div>
        </div>
      </div>

      <RecommendationsSection />
    </div>
  );
}
