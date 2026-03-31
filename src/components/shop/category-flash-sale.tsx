
"use client";

import { useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Zap, ChevronRight, Plus, Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { PRODUCTS, Product } from '@/app/lib/products';
import { CATEGORIES } from '@/app/lib/categories';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface CategoryFlashSaleProps {
  categorySlug: string;
}

export function CategoryFlashSale({ categorySlug }: CategoryFlashSaleProps) {
  const motherCategory = useMemo(() => {
    return CATEGORIES.find(c => c.slug === categorySlug);
  }, [categorySlug]);

  const filteredProducts = useMemo(() => {
    if (!motherCategory) return [];
    // Only show products from this mother category that have a discount
    return PRODUCTS.filter(p => 
      p.motherCategory.toLowerCase() === motherCategory.name.toLowerCase() &&
      p.discount !== undefined && p.discount > 0
    ).slice(0, 8);
  }, [motherCategory]);

  if (filteredProducts.length === 0) return null;

  return (
    <section className="space-y-6">
      {/* Header Standardized to vertical bar style */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-8 bg-primary rounded-full" />
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-black font-headline uppercase tracking-tighter">Flash Sale</h2>
            <Badge className="bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest flex items-center gap-1">
              <Zap size={10} fill="currentColor" /> Active
            </Badge>
          </div>
        </div>
        <Link 
          href={`/shop/${categorySlug}`} 
          className="text-primary font-black text-[10px] uppercase tracking-widest flex items-center gap-1 hover:underline"
        >
          View All <ChevronRight size={14} strokeWidth={3} />
        </Link>
      </div>

      {/* Campaign Banner - Auto-Filtered Aspect Ratio */}
      <div className="w-full aspect-[12/3] md:aspect-[12/2.5] rounded-xl overflow-hidden shadow-soft border border-primary/5">
        <img 
          src={`https://picsum.photos/seed/flash-${categorySlug}/1200/300`} 
          alt={`${motherCategory?.name} Flash Sale Banner`} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Horizontal Scroll with Buy Now Cards */}
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-4">
          {filteredProducts.map((product) => (
            <FlashSaleCard key={product.id} product={product} />
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </section>
  );
}

function FlashSaleCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Flash Item Added!",
      description: `${product.name} is now in your cart.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    router.push('/checkout');
  };

  return (
    <Card className="group border border-primary/5 hover:border-primary/20 hover:shadow-soft transition-all duration-300 bg-white rounded-xl overflow-hidden flex flex-col h-full w-[170px] md:w-[210px] shrink-0">
      <div className="relative aspect-square overflow-hidden bg-secondary/30">
        {product.discount && (
          <div className="absolute top-2 left-2 z-10 bg-green-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full shadow-lg">
            -{product.discount}% OFF
          </div>
        )}
        
        <Link href={`/products/${product.id}`} className="block h-full">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        
        {/* Buy Now Overlay Button */}
        <button 
          onClick={handleBuyNow}
          className="absolute bottom-2 left-2 right-2 bg-primary text-white text-[9px] font-black py-2 rounded-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all flex items-center justify-center gap-1 uppercase tracking-widest shadow-xl"
        >
          <Zap size={10} fill="currentColor" /> Buy It Now
        </button>
      </div>

      <CardContent className="p-3 flex-1 flex flex-col justify-between gap-1 bg-white">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-yellow-500">
              <Star size={10} fill="currentColor" />
              <span className="text-[10px] font-bold text-foreground">{product.rating}</span>
            </div>
            {product.stock && product.stock < 10 && (
              <span className="text-[9px] font-black text-primary uppercase tracking-tighter animate-pulse">
                {product.stock} LEFT
              </span>
            )}
          </div>
          <h3 className="font-black text-xs md:text-sm line-clamp-1 group-hover:text-primary transition-colors uppercase tracking-tight">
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
            className="h-8 w-8 rounded-lg bg-primary hover:bg-primary/90 text-white shadow-md active:scale-90 transition-transform"
          >
            <Plus size={16} strokeWidth={3} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
