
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
    <Card className="group border-none shadow-sm hover:shadow-2xl transition-all duration-500 bg-white overflow-hidden rounded-[2rem] flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <Badge className="bg-white/80 backdrop-blur-md text-primary hover:bg-white border-none shadow-sm font-semibold rounded-lg px-3 py-1">
            {product.category}
          </Badge>
        </div>
        <Button 
          variant="secondary" 
          size="icon" 
          className="absolute top-4 right-4 rounded-full bg-white/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <Heart size={18} className="text-muted-foreground" />
        </Button>
      </div>

      <CardContent className="p-6 flex-1 space-y-4">
        <div className="space-y-1">
          <h3 className="font-bold text-xl line-clamp-1 group-hover:text-primary transition-colors font-headline">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <div className="flex items-center gap-1.5 text-yellow-500">
            <div className="flex items-center">
              {[1, 2, 3, 4].map(i => <Star key={i} size={14} fill="currentColor" />)}
              <Star size={14} className="text-muted" />
            </div>
            <span className="text-xs font-medium text-muted-foreground">(128 reviews)</span>
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground font-medium">Price</span>
          <span className="text-2xl font-black text-primary font-headline">${product.price}</span>
        </div>
        <Button 
          onClick={() => addToCart(product)} 
          className="rounded-2xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 h-12 w-12 sm:w-auto sm:px-4 flex items-center justify-center gap-2"
        >
          <ShoppingCart size={20} />
          <span className="hidden sm:inline font-bold">Add</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
