
"use client";

import Link from 'next/link';
import { Plus, Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { cn } from '@/lib/utils';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="group border-none shadow-none hover:shadow-md transition-all duration-300 bg-white rounded-xl overflow-hidden flex flex-col h-full">
      {/* Square Image with Wishlist Icon */}
      <div className="relative aspect-square overflow-hidden bg-secondary/30 rounded-xl">
        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white text-muted-foreground hover:text-red-500 transition-colors"
        >
          <Heart size={16} />
        </Button>
      </div>

      <CardContent className="p-3 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1">
          {/* Product Name */}
          <h3 className="font-semibold text-xs md:text-sm line-clamp-1 group-hover:text-primary transition-colors font-headline">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1">
            <div className="flex items-center text-yellow-500">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-bold ml-0.5 text-foreground">{product.rating}</span>
            </div>
            <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
          </div>
        </div>
        
        {/* Price and Add Icon */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm md:text-base font-bold text-primary">${product.price}</span>
              {product.oldPrice && (
                <span className="text-[10px] text-muted-foreground line-through decoration-muted-foreground/50">
                  ${product.oldPrice}
                </span>
              )}
            </div>
          </div>
          <Button 
            onClick={() => addToCart(product)} 
            size="icon"
            className="h-7 w-7 rounded-lg bg-primary hover:bg-primary/90 shadow-sm"
          >
            <Plus size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
