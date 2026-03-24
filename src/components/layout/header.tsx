"use client";

import Link from 'next/link';
import { 
  ShoppingCart, 
  Search, 
  Menu, 
  X, 
  Heart, 
  ChevronRight, 
  LayoutGrid, 
  List, 
  ChevronDown, 
  Store, 
  BellRing, 
  Headset, 
  Presentation 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/app/lib/cart-context';
import { CATEGORIES } from '@/app/lib/categories';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Header() {
  const { totalItems, cart, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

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
                      <Link href="#" className="text-lg font-black uppercase hover:text-primary transition-colors flex items-center justify-between group">
                        Deals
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
          <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)} className="hover:bg-primary/5">
            <Search size={22} className="text-primary" />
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

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white p-4 shadow-xl border-b animate-in slide-in-from-top-2">
          <div className="balanced-container relative">
            <Input 
              placeholder="Search premium products..." 
              autoFocus
              className="pl-12 h-12 bg-primary/5 border-primary/10 rounded-full focus-visible:ring-primary font-black uppercase text-xs"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
          </div>
        </div>
      )}
    </header>
  );
}
