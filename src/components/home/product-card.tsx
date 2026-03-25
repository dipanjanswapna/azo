
"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Star, Heart, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { useToast } from '@/hooks/use-toast';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to Cart!",
      description: `${product.name} has been added to your shopping cart.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    router.push('/checkout');
  };

  return (
    <Card className="group border border-primary/5 hover:border-primary/20 hover:shadow-soft transition-all duration-300 bg-white rounded-xl overflow-hidden flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-primary/5">
        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <button 
          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white shadow-sm flex items-center justify-center text-muted-foreground hover:text-primary transition-colors border"
        >
          <Heart size={14} />
        </button>
        {/* Buy Now Overlay Button */}
        <button 
          onClick={handleBuyNow}
          className="absolute bottom-2 left-2 right-2 bg-primary text-white text-[10px] font-black py-2 rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all flex items-center justify-center gap-1 uppercase tracking-widest shadow-lg"
        >
          <Zap size={10} fill="currentColor" /> Buy Now
        </button>
      </div>

      <CardContent className="p-3 flex-1 flex flex-col justify-between gap-1">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-bold text-foreground">{product.rating || '4.8'}</span>
            </div>
            {product.stock !== undefined && (
              <span className="text-[9px] font-black text-primary uppercase tracking-tighter">
                {product.stock} LEFT
              </span>
            )}
          </div>
          <h3 className="font-bold text-xs md:text-sm line-clamp-1 group-hover:text-primary transition-colors text-neutral-800">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
        </div>
        
        <div className="flex items-center justify-between gap-2 mt-2">
          <div className="flex flex-col leading-tight">
            <span className="text-sm md:text-base font-black text-primary">${product.price}</span>
            {product.oldPrice && (
              <span className="text-[10px] text-muted-foreground line-through font-bold">
                ${product.oldPrice}
              </span>
            )}
          </div>
          <Button 
            onClick={handleAddToCart} 
            size="icon"
            className="h-8 w-8 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-sm shrink-0"
          >
            <Plus size={16} strokeWidth={3} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
