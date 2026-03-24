
"use client";

import Link from 'next/link';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Product } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="group border shadow-sm hover:shadow-md transition-all duration-300 bg-white overflow-hidden rounded-xl flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <Badge className="bg-white/90 backdrop-blur-sm text-primary hover:bg-white border-none shadow-sm font-semibold rounded-md px-2 py-0.5 text-[10px]">
            {product.category}
          </Badge>
        </div>
        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart size={14} className="text-muted-foreground" />
        </Button>
      </div>

      <CardContent className="p-3 md:p-4 flex-1 space-y-2">
        <div className="space-y-1">
          <h3 className="font-bold text-sm md:text-base line-clamp-1 group-hover:text-primary transition-colors font-headline">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="flex items-center gap-1 text-yellow-500">
            <div className="flex items-center">
              {[1, 2, 3, 4].map(i => <Star key={i} size={10} fill="currentColor" />)}
              <Star size={10} className="text-muted" />
            </div>
            <span className="text-[10px] font-medium text-muted-foreground">(128)</span>
          </div>
        </div>
        
        <p className="text-muted-foreground text-xs line-clamp-2 leading-tight">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-3 md:p-4 pt-0 flex items-center justify-between gap-2">
        <div className="flex flex-col">
          <span className="text-sm md:text-lg font-bold text-primary font-headline">${product.price}</span>
        </div>
        <Button 
          onClick={() => addToCart(product)} 
          size="sm"
          className="rounded-lg bg-primary hover:bg-primary/90 h-8 px-2 md:px-3 flex items-center justify-center gap-1.5"
        >
          <ShoppingCart size={14} />
          <span className="text-xs font-bold hidden sm:inline">Add</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
