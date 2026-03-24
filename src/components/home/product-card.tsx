
"use client";

import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Product } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { Badge } from '@/components/ui/badge';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="group border-none shadow-lg hover:shadow-xl transition-all duration-300 bg-white overflow-hidden rounded-2xl">
      <Link href={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-muted">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2 flex flex-col gap-2">
          <Badge className="bg-accent text-accent-foreground hover:bg-accent border-none">{product.category}</Badge>
        </div>
      </Link>
      <CardContent className="p-4 space-y-2">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
        </div>
        <div className="flex items-center gap-1 text-yellow-500">
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
          <Star size={14} fill="currentColor" />
          <Star size={14} className="text-gray-300" />
          <span className="text-xs text-muted-foreground ml-1">(120)</span>
        </div>
        <p className="text-2xl font-bold text-primary">${product.price}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={() => addToCart(product)} 
          className="w-full bg-primary hover:bg-primary/90 rounded-xl flex gap-2 h-11"
        >
          <ShoppingCart size={18} /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
