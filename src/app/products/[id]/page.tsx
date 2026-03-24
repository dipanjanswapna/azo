"use client";

import { useParams } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import { PRODUCTS, Product, ProductVariant } from '@/app/lib/products';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  ShoppingCart, 
  Check, 
  Star, 
  Shield, 
  Truck, 
  Printer, 
  Info, 
  Package, 
  Settings, 
  Globe,
  QrCode,
  Camera,
  MessageCircle,
  Image as ImageIcon
} from 'lucide-react';
import { RecommendationsSection } from '@/components/product/recommendations-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, trackView } = useCart();
  
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '', images: [] as string[] });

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

  const handlePostReview = () => {
    toast({
      title: "Review Submitted",
      description: "Thank you for your feedback! Your review will be visible after moderation.",
    });
    setNewReview({ rating: 5, comment: '', images: [] });
  };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-primary">Product not found</h1>
        <Button asChild className="mt-4 rounded-xl"><Link href="/">Return to Home</Link></Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 md:py-12 max-w-7xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 md:mb-16">
        {/* Visual Showcase - Responsive Sizing */}
        <div className="space-y-4 md:space-y-6">
          <div className="aspect-square bg-white rounded-xl overflow-hidden shadow-xl border-4 border-white group relative">
            <img 
              src={mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2 text-[10px] font-black text-primary border border-primary/10">
              <ImageIcon size={12} /> SKU SYNCED IMAGE
            </div>
          </div>
          
          {/* SKU & QR Display - Compact for Mobile */}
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

          <Button asChild variant="outline" className="w-full border-primary/20 text-primary hover:bg-primary/5 h-11 md:h-12 rounded-xl text-xs md:text-sm">
            <Link href={`/products/${product.id}/print-skus`} className="flex items-center gap-2 font-bold">
              <Printer size={16} /> Print All Variant SKU Labels
            </Link>
          </Button>
        </div>

        {/* Product Info - Responsive Typography */}
        <div className="space-y-6 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center gap-2">
              <Badge className="bg-primary text-white uppercase font-black px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[9px] md:text-[10px] tracking-widest border-none">
                {product.category}
              </Badge>
              {product.stock && product.stock < 10 && (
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
              <span className="text-[10px] md:text-sm font-bold text-muted-foreground">({product.rating}/5 from {product.reviewsCount} reviews)</span>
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

          {/* Variants - Responsive Buttons */}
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

          {/* Highlights - Responsive Grid */}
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

          {/* Delivery Details */}
          <div className="p-3 md:p-4 bg-primary/5 border border-primary/10 rounded-xl flex items-center gap-4">
            <div className="p-2 md:p-3 bg-white rounded-xl shadow-sm text-primary shrink-0">
              <Truck size={20} className="md:w-6 md:h-6" />
            </div>
            <div className="space-y-0.5">
              <p className="text-[9px] md:text-[10px] font-black uppercase text-primary tracking-widest">Delivery Info</p>
              <p className="text-[10px] md:text-xs font-bold">{product.deliveryDetails || "Standard Shipping: 3-5 Days"}</p>
            </div>
          </div>

          {/* Actions - Mobile & Desktop Optimized Pill Design */}
          <div className="flex flex-col gap-4">
            <Button 
              onClick={() => addToCart({ ...product, price: currentPrice, id: `${product.id}-${selectedVariant?.sku || 'base'}`, image: mainImage })} 
              className="w-full bg-primary hover:bg-primary/90 h-14 md:h-16 text-sm md:text-base font-black rounded-full shadow-lg uppercase tracking-wider text-white flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <ShoppingCart className="h-5 w-5" /> ADD TO SHOPPING CART
            </Button>
            <Button 
              variant="outline"
              className="w-full border-2 border-primary text-primary hover:bg-primary/5 h-14 md:h-16 text-sm md:text-base font-black rounded-full uppercase tracking-wider flex items-center justify-center transition-transform active:scale-95"
            >
              DIRECT BUY
            </Button>
          </div>
        </div>
      </div>

      {/* Deep Details Tabs - Responsive Tabs with Scroll */}
      <div className="mb-12 md:mb-20">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full justify-start h-auto p-1 bg-primary/5 rounded-xl border border-primary/10 overflow-x-auto no-scrollbar flex-nowrap">
            <TabsTrigger value="description" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Description</TabsTrigger>
            <TabsTrigger value="specifications" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Specifications</TabsTrigger>
            <TabsTrigger value="warranty" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Warranty</TabsTrigger>
            <TabsTrigger value="manufacturer" className="shrink-0 px-4 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:shadow-sm">Manufacturer</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="max-w-3xl space-y-4">
              <h3 className="text-xl md:text-2xl font-black font-headline uppercase tracking-tighter text-primary">Product Description</h3>
              <p className="text-muted-foreground leading-relaxed text-sm md:text-lg">{product.description}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 pt-4 md:pt-6">
                {product.features.map((f, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 md:w-10 md:h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <Package size={16} className="md:w-5 md:h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs md:text-sm uppercase text-primary">{f}</h4>
                      <p className="text-[10px] md:text-xs text-muted-foreground">Certified premium grade quality.</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="specifications" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
              {product.specifications?.map((spec, i) => (
                <div key={i} className="flex items-center justify-between p-3 md:p-4 bg-primary/5 rounded-xl border border-primary/10">
                  <span className="text-[9px] md:text-xs font-black uppercase text-primary/60 tracking-widest">{spec.label}</span>
                  <span className="text-xs md:text-sm font-bold text-primary text-right pl-4">{spec.value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="warranty" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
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

          <TabsContent value="manufacturer" className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl mt-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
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

      {/* Ratings & Reviews - Responsive Layout */}
      <section className="mb-12 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 mb-6 md:mb-8">
          <h2 className="text-2xl md:text-3xl font-black font-headline uppercase tracking-tighter text-primary">Ratings & Reviews</h2>
          <Button className="bg-primary hover:bg-primary/90 text-white font-black rounded-xl uppercase tracking-widest text-[10px] px-6 py-2.5 h-auto">
            Write a Review
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Summary Dashboard */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-white p-6 md:p-8 rounded-xl border border-primary/10 shadow-sm">
              <div className="text-center space-y-1 md:space-y-2 mb-4 md:mb-6">
                <p className="text-5xl md:text-6xl font-black text-primary">{product.rating}</p>
                <div className="flex justify-center text-yellow-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} strokeWidth={i < 4 ? 0 : 2} />
                  ))}
                </div>
                <p className="text-[9px] md:text-xs font-bold text-muted-foreground uppercase tracking-widest">Based on {product.reviewsCount} verified reviews</p>
              </div>
              
              <div className="space-y-2.5 md:space-y-3">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div key={stars} className="flex items-center gap-3 md:gap-4">
                    <span className="w-2 md:w-3 text-[10px] md:text-xs font-black">{stars}</span>
                    <Progress value={stars === 5 ? 85 : 10} className="h-1.5 md:h-2 rounded-full" />
                  </div>
                ))}
              </div>
            </div>

            {/* Post Review Form */}
            <div className="bg-primary/5 p-5 md:p-6 rounded-xl border border-primary/10 space-y-4">
              <h3 className="font-black text-[10px] md:text-xs uppercase tracking-widest text-primary">Post Your Review</h3>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={18} className={cn("cursor-pointer md:w-5 md:h-5", s <= newReview.rating ? "text-yellow-500 fill-current" : "text-neutral-300")} onClick={() => setNewReview({...newReview, rating: s})} />
                ))}
              </div>
              <Textarea 
                placeholder="Share your experience..." 
                className="bg-white border-none rounded-xl text-xs md:text-sm min-h-[100px]"
                value={newReview.comment}
                onChange={e => setNewReview({...newReview, comment: e.target.value})}
              />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 rounded-xl border-primary/20 text-primary text-[10px] md:text-xs h-10 md:h-11">
                  <Camera size={14} className="mr-1.5 md:mr-2" /> Add Photos
                </Button>
                <Button onClick={handlePostReview} className="flex-1 bg-primary hover:bg-primary/90 rounded-xl text-[10px] md:text-xs h-10 md:h-11 font-black uppercase">
                  Post
                </Button>
              </div>
            </div>
          </div>

          {/* Review Feed */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {product.reviews?.map((review) => (
              <div key={review.id} className="p-5 md:p-8 bg-white border border-primary/10 rounded-xl shadow-sm space-y-3 md:space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 bg-primary text-white rounded-xl flex items-center justify-center font-black text-xs md:text-sm">
                      {review.user.charAt(0)}
                    </div>
                    <div>
                      <p className="font-black text-[10px] md:text-sm uppercase text-primary">{review.user}</p>
                      <p className="text-[8px] md:text-[10px] text-muted-foreground font-bold">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} fill={i < review.rating ? "currentColor" : "none"} strokeWidth={i < review.rating ? 0 : 2} />
                    ))}
                  </div>
                </div>
                
                <p className="text-muted-foreground font-medium leading-relaxed text-xs md:text-base">{review.comment}</p>

                {review.images && review.images.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1 md:pt-2">
                    {review.images.map((img, idx) => (
                      <div key={idx} className="w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border border-primary/10 bg-muted">
                        <img src={img} alt={`Review photo ${idx + 1}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations - Fully Responsive Container */}
      <RecommendationsSection />
    </div>
  );
}
