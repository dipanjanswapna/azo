"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  Heart, 
  ChevronRight, 
  LayoutGrid, 
  List, 
  Store, 
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/app/lib/cart-context';
import { CATEGORIES } from '@/app/lib/categories';
import { PRODUCTS, Product } from '@/app/lib/products';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from '@/components/ui/badge';
import { useState, useEffect, useRef } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function Header() {
  const { totalItems, cart, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close search on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    }
    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  // Handle live suggestions
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      // Link to shop with query - logic can be extended to filter products
      router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-[120] w-full border-b bg-white shadow-sm">
      <div className="balanced-container h-16 flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu & Desktop Nav */}
        <div className="flex-1 flex items-center gap-6">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] flex flex-col p-0">
                <SheetHeader className="p-6 border-b">
                  <SheetTitle className="text-left font-headline font-black text-2xl text-primary uppercase">
                    Menu
                  </SheetTitle>
                </SheetHeader>
                
                <Tabs defaultValue="menu" className="flex-1 flex flex-col overflow-hidden">
                  <TabsList className="grid w-full grid-cols-2 rounded-none bg-muted/50 p-0 h-12 border-b">
                    <TabsTrigger 
                      value="menu" 
                      className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary border-r flex items-center gap-2 font-bold text-xs uppercase"
                    >
                      <List size={16} /> Main
                    </TabsTrigger>
                    <TabsTrigger 
                      value="categories" 
                      className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary flex items-center gap-2 font-bold text-xs uppercase"
                    >
                      <LayoutGrid size={16} /> Cats
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="menu" className="flex-1 overflow-y-auto p-6 m-0 no-scrollbar">
                    <nav className="flex flex-col gap-4">
                      <Link href="/" className="text-lg font-black uppercase hover:text-primary transition-colors flex items-center justify-between group">
                        Home
                        <ChevronRight size={18} className="text-primary" />
                      </Link>
                      <Link href="/shop" className="text-lg font-black uppercase text-primary hover:text-primary/80 transition-colors flex items-center justify-between group">
                        Shop
                        <ChevronRight size={18} className="text-primary" />
                      </Link>
                    </nav>
                  </TabsContent>

                  <TabsContent value="categories" className="flex-1 overflow-y-auto p-6 m-0 no-scrollbar">
                    <Accordion type="single" collapsible className="w-full">
                      {CATEGORIES.map((cat) => (
                        <AccordionItem value={cat.id} key={cat.id} className="border-b last:border-none">
                          <AccordionTrigger className="py-4 text-sm font-black hover:no-underline hover:text-primary uppercase tracking-tight">
                            {cat.name}
                          </AccordionTrigger>
                          <AccordionContent className="pb-4 pl-4 border-l-2 border-primary/10 ml-1">
                            <Link href={`/shop/${cat.slug}`} className="text-xs font-black uppercase text-primary py-2 block">View All</Link>
                            {cat.subCategories && (
                              <div className="space-y-4 pt-2">
                                {cat.subCategories.map((sub, idx) => (
                                  <div key={idx} className="space-y-2">
                                    <p className="text-[10px] font-black uppercase opacity-60 text-primary">{sub.title}</p>
                                    <div className="flex flex-col gap-1">
                                      {sub.items.map((item, itemIdx) => (
                                        <Link key={itemIdx} href={`/shop/${cat.slug}`} className="text-xs font-bold py-2 block border-b border-muted/30 last:border-none">{item}</Link>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </TabsContent>
                </Tabs>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-all active:scale-95"
            >
              Home
            </Link>
            <Link 
              href="/shop" 
              className="text-[10px] font-black uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-all active:scale-95"
            >
              Shop
            </Link>
          </nav>
        </div>

        {/* Logo - Centered */}
        <div className="flex-none flex justify-center">
          <Link href="/" className="group">
            <span className="font-headline font-black text-xl md:text-2xl text-primary tracking-tighter uppercase transition-transform group-hover:scale-105 inline-block">
              ShopSync
            </span>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex-1 flex items-center justify-end gap-1 md:gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsSearchOpen(!isSearchOpen)} 
            className={`hover:bg-primary/5 transition-colors ${isSearchOpen ? 'bg-primary/10 text-primary' : ''}`}
          >
            {isSearchOpen ? <X size={22} className="text-primary" /> : <Search size={22} className="text-primary" />}
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative hover:bg-primary/5">
                <ShoppingCart size={22} className="text-primary" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 min-w-[18px] h-4.5 flex items-center justify-center bg-primary text-white border-none text-[10px] font-black">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
              <div className="p-6 border-b">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-2xl text-primary uppercase font-black">
                    <ShoppingCart /> Your Cart
                  </SheetTitle>
                </SheetHeader>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="bg-secondary p-6 rounded-full text-primary/40">
                      <ShoppingCart size={48} />
                    </div>
                    <p className="text-muted-foreground font-black uppercase">Empty Cart</p>
                    <Button asChild variant="outline" className="border-primary text-primary rounded-xl px-8 font-black uppercase text-xs"><Link href="/shop">Start Shopping</Link></Button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 p-3 bg-primary/5 rounded-xl border border-primary/10">
                      <div className="h-16 w-16 shrink-0 rounded-xl bg-white overflow-hidden shadow-sm">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-black text-sm truncate uppercase tracking-tighter">{item.name}</h4>
                        <p className="text-primary font-black text-sm">${item.price}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded-lg bg-white border border-primary/20 text-primary flex items-center justify-center font-black">-</button>
                          <span className="text-xs font-black w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded-lg bg-white border border-primary/20 text-primary flex items-center justify-center font-black">+</button>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive h-8 w-8 hover:bg-destructive/10" onClick={() => removeFromCart(item.id)}>
                        <X size={16} />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-white border-t space-y-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                  <div className="flex justify-between items-center px-2">
                    <span className="text-muted-foreground font-black uppercase tracking-widest text-[10px]">Total Payable</span>
                    <span className="font-black text-2xl text-primary">${totalPrice.toFixed(2)}</span>
                  </div>
                  <Button asChild className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-black rounded-xl uppercase tracking-widest text-sm shadow-lg shadow-primary/20">
                    <Link href="/checkout">Checkout Now</Link>
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Dynamic Search Overlay */}
      {isSearchOpen && (
        <div 
          ref={searchRef}
          className="absolute top-full left-0 w-full bg-white shadow-2xl border-b animate-in slide-in-from-top-4 duration-300 z-[110]"
        >
          <div className="balanced-container py-8 md:py-12 space-y-6">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Input 
                placeholder="Search premium tech products, brands, categories..." 
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-14 h-14 md:h-16 bg-primary/5 border-primary/10 rounded-2xl focus-visible:ring-primary font-black uppercase text-sm md:text-lg tracking-tight placeholder:opacity-50"
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-primary" size={24} />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <X size={20} />
                </button>
              )}
            </form>

            {/* Suggestions View */}
            {suggestions.length > 0 && (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest px-1">Top Suggestions</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {suggestions.map((p) => (
                    <Link 
                      key={p.id} 
                      href={`/products/${p.id}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group flex items-center gap-4 p-3 bg-white border border-primary/10 rounded-2xl hover:border-primary hover:shadow-md transition-all"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden bg-primary/5 shrink-0">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-black uppercase truncate group-hover:text-primary transition-colors">{p.name}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-muted-foreground">{p.brand}</span>
                          <span className="text-[10px] font-black text-primary">${p.price}</span>
                        </div>
                      </div>
                      <ArrowRight size={14} className="text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Links */}
            {!searchQuery && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                {['Laptops', 'Audio', 'Gaming', 'Accessories'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10 hover:border-primary group transition-all"
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest">{tag}</span>
                    <ChevronRight size={14} className="text-primary group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
