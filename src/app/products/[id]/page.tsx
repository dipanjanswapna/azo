
"use client";

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { PRODUCTS, Product, ProductVariant } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Check, 
  Star, 
  Shield, 
  Truck, 
  Info, 
  Package, 
  Settings, 
  Globe,
  QrCode,
  ImageIcon,
  ChevronRight,
  Zap,
  Calendar,
  Bookmark
} from 'lucide-react';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart, trackView } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);

  useEffect(() => {
    if (product) {
      trackView(product.name);
      if (product.variants && product.variants.length > 0) {
        setSelectedVariant(product.variants[0]);
      }
    }
  }, [product, trackView]);

  const currentPrice = useMemo(() => {
    if (!product) return 0;
    return product.price + (selectedVariant?.priceModifier || 0);
  }, [product, selectedVariant]);

  const mainImage = useMemo(() => {
    return selectedVariant?.image || product?.image || '';
  }, [product, selectedVariant]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart({ 
      ...product, 
      price: currentPrice, 
      id: `${product.id}-${selectedVariant?.sku || 'base'}`, 
      image: mainImage 
    });
    toast({
      title: product.isPreOrder ? "Pre-order Added!" : product.isPreBook ? "Pre-booking Added!" : "Added to Cart",
      description: `${product.name} is now in your cart.`,
    });
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart({ 
      ...product, 
      price: currentPrice, 
      id: `${product.id}-${selectedVariant?.sku || 'base'}`, 
      image: mainImage 
    });
    router.push('/checkout');
  };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary">Product not found</h1>
        <Button asChild className="mt-4 rounded-xl"><Link href="/">Return to Home</Link></Button>
      </div>
    );
  }

  const isSpecialAction = product.isPreOrder || product.isPreBook;
  const actionText = product.isPreOrder ? "PRE-ORDER NOW" : product.isPreBook ? "PRE-BOOK NOW" : "BUY IT NOW";
  const actionColor = product.isPreOrder ? "bg-blue-600 hover:bg-blue-700" : product.isPreBook ? "bg-emerald-600 hover:bg-emerald-700" : "bg-primary hover:bg-primary/90";

  return (
    <div className="container mx-auto px-4 py-6 md:py-12 max-w-7xl">
      <nav className="flex items-center gap-1.5 md:gap-2 mb-6 md:mb-8 text-[11px] md:text-sm font-medium overflow-x-auto no-scrollbar whitespace-nowrap pb-2">
        <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={14} className="text-muted-foreground/40 shrink-0" />
        <Link href="/shop" className="text-muted-foreground hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={14} className="text-muted-foreground/40 shrink-0" />
        <span className="font-bold text-foreground">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 md:mb-16">
        <div className="space-y-4 md:space-y-6">
          <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-xl border-4 border-white group relative">
            <img 
              src={mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {product.isPreOrder && (
              <div className="absolute top-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <Calendar size={14} /> Pre-order Active
              </div>
            )}
            {product.isPreBook && (
              <div className="absolute top-4 left-4 bg-emerald-600 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <Bookmark size={14} /> Pre-booking Live
              </div>
            )}
          </div>
          
          <div className="bg-primary/5 rounded-xl p-4 md:p-6 flex items-center justify-between border border-primary/10">
            <div className="space-y-0.5 md:space-y-1">
              <p className="text-[9px] md:text-[10px] font-black uppercase text-primary tracking-widest">Active SKU</p>
              <h4 className="text-base md:text-lg font-black font-headline text-primary break-all">
                {selectedVariant?.sku || product.baseSku}
              </h4>
            </div>
            <div className="bg-white p-2 md:p-3 rounded-xl shadow-md border border-primary/10 shrink-0 ml-4">
              <QrCode size={40} className="text-primary md:w-12 md:h-12" />
            </div>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center gap-2">
              <Badge className={cn("text-white uppercase font-black px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[9px] md:text-[10px] tracking-widest border-none", product.isPreOrder ? "bg-blue-600" : product.isPreBook ? "bg-emerald-600" : "bg-primary")}>
                {product.isPreOrder ? "Upcoming" : product.isPreBook ? "Exclusive" : product.category}
              </Badge>
              {product.stock && product.stock < 10 && !isSpecialAction && (
                <Badge variant="destructive" className="rounded-full px-2 md:px-3 text-[9px] md:text-[10px] font-black uppercase tracking-widest">
                  Low Stock
                </Badge>
              )}
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black font-headline tracking-tighter uppercase leading-none text-primary">
              {product.name}
            </h1>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-yellow-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={i < Math.floor(product.rating) ? 0 : 2} />
                ))}
              </div>
              <span className="text-[10px] md:text-sm font-bold text-muted-foreground">
                {isSpecialAction ? "Highly Anticipated" : `(${product.rating}/5 from ${product.reviewsCount} reviews)`}
              </span>
            </div>

            <div className="flex items-end gap-3">
              <p className="text-3xl md:text-4xl font-black text-primary">${currentPrice.toFixed(2)}</p>
              {product.oldPrice && (
                <p className="text-lg md:text-xl text-muted-foreground line-through font-bold mb-1">
                  ${(product.oldPrice + (selectedVariant?.priceModifier || 0)).toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {product.variants && product.variants.length > 0 && (
            <div className="space-y-3 md:space-y-4 bg-primary/5 p-4 md:p-6 rounded-xl border border-primary/10">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-primary/60">Select Variant</h3>
              <div className="flex flex-wrap gap-2 md:gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v.sku}
                    onClick={() => setSelectedVariant(v)}
                    className={cn(
                      "px-3 py-2 md:px-4 md:py-2.5 rounded-xl border-2 text-[10px] md:text-xs font-bold transition-all",
                      selectedVariant?.sku === v.sku 
                        ? "border-primary bg-primary text-white shadow-lg scale-105" 
                        : "border-white bg-white hover:border-primary/50 text-neutral-600 shadow-sm"
                    )}
                  >
                    {v.color && `${v.color} `}
                    {v.size && `${v.size} `}
                    {v.model && `${v.model} `}
                    {v.priceModifier > 0 && `(+$${v.priceModifier})`}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.highlights && (
            <div className="space-y-3 md:space-y-4">
              <h3 className="flex items-center gap-2 font-black text-[10px] md:text-sm uppercase tracking-widest text-primary">
                <span className="p-1.5 bg-primary/10 rounded-lg"><Info size={14} /></span> Key Highlights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                {product.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-white border border-primary/10 rounded-xl shadow-sm">
                    <div className="p-1 bg-primary/10 text-primary rounded-full shrink-0">
                      <Check size={10} strokeWidth={4} />
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-4">
            <Button 
              onClick={handleBuyNow} 
              className={cn(
                "w-full h-14 md:h-16 text-sm md:text-base font-black rounded-xl shadow-lg uppercase tracking-wider text-white flex items-center justify-center gap-2 transition-transform active:scale-95",
                actionColor
              )}
            >
              {product.isPreOrder ? <Calendar size={20} /> : product.isPreBook ? <Bookmark size={20} /> : <Zap size={20} fill="currentColor" />} 
              {actionText}
            </Button>
            <Button 
              onClick={handleAddToCart}
              variant="outline"
              className="w-full border-2 border-primary text-primary hover:bg-primary/5 h-14 md:h-16 text-sm md:text-base font-black rounded-xl uppercase tracking-wider flex items-center justify-center transition-transform active:scale-95"
            >
              <ShoppingCart size={20} /> {isSpecialAction ? "RESERVE ITEM" : "ADD TO CART"}
            </Button>
          </div>

          <div className="p-3 md:p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-center gap-4">
            <div className="p-2 md:p-3 bg-white rounded-xl shadow-sm text-primary shrink-0">
              <Truck size={20} className="md:w-6 md:h-6" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] md:text-[10px] font-black uppercase text-primary tracking-widest">Delivery Info</p>
              <p className="text-[10px] md:text-xs font-bold">{product.deliveryDetails || "Standard Shipping: 3-5 Days"}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-12 md:mb-20">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full justify-start h-auto p-1 bg-primary/5 rounded-xl border border-primary/10 overflow-x-auto no-scrollbar flex-nowrap">
            <TabsTrigger value="description" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Description</TabsTrigger>
            <TabsTrigger value="specifications" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Specifications</TabsTrigger>
            <TabsTrigger value="warranty" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Warranty</TabsTrigger>
            <TabsTrigger value="manufacturer" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Manufacturer</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm">
            <div className="max-w-3xl space-y-4">
              <h3 className="text-xl md:text-2xl font-black font-headline uppercase tracking-tighter text-primary">Product Description</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-lg">{product.description}</p>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {product.specifications?.map((spec, i) => (
                <div key={i} className="flex items-center justify-between p-3 md:p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <span className="text-[9px] md:text-xs font-black uppercase text-primary/60 tracking-widest">{spec.label}</span>
                  <span className="text-xs md:text-sm font-bold text-primary text-right pl-4">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="warranty" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm">
            <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6">
              <div className="p-3 md:p-4 bg-primary/10 text-primary rounded-xl shrink-0">
                <Shield size={32} className="md:w-10 md:h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg md:text-xl font-black font-headline uppercase tracking-tight text-primary">Warranty & Protection</h3>
                <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">{product.warranty || "Standard 1-year limited warranty applies."}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="manufacturer" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Globe className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  <h3 className="text-lg md:text-xl font-black font-headline uppercase tracking-tight text-primary">Origin & Factory</h3>
                </div>
                <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">{product.manufacturerInfo || "Manufactured by SyncTech Global Partners."}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Settings className="text-primary w-5 h-5 md:w-6 md:h-6" />
                  <h3 className="text-lg md:text-xl font-black font-headline uppercase tracking-tight text-primary">Quality Control</h3>
                </div>
                <p className="text-muted-foreground text-sm md:text-lg leading-relaxed">Every unit undergoes a rigorous inspection before leaving our facility.</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <RecommendationsSection />
    </div>
  );
}
