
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
        {/* Left Side: Mobile Menu */}
        <div className="flex-1 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] flex flex-col p-0">
              <SheetHeader className="p-6 border-b">
                <SheetTitle className="text-left font-headline font-bold text-2xl text-primary">
                  Menu
                </SheetTitle>
              </SheetHeader>
              
              <Tabs defaultValue="menu" className="flex-1 flex flex-col overflow-hidden">
                {/* Drawer Tabs */}
                <TabsList className="grid w-full grid-cols-2 rounded-none bg-muted/50 p-0 h-12 border-b">
                  <TabsTrigger 
                    value="menu" 
                    className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary border-r flex items-center gap-2 font-bold text-xs uppercase"
                  >
                    <List size={16} /> Main Menu
                  </TabsTrigger>
                  <TabsTrigger 
                    value="categories" 
                    className="rounded-none data-[state=active]:bg-white data-[state=active]:text-primary flex items-center gap-2 font-bold text-xs uppercase"
                  >
                    <LayoutGrid size={16} /> Categories
                  </TabsTrigger>
                </TabsList>

                {/* Main Menu Tab */}
                <TabsContent value="menu" className="flex-1 overflow-y-auto p-6 m-0 no-scrollbar">
                  <nav className="flex flex-col gap-4">
                    <Link href="/" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                      Home
                      <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                    </Link>
                    <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                      New Arrivals
                      <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                    </Link>
                    <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                      Flash Deals
                      <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                    </Link>
                    <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                      Support
                      <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                    </Link>
                    
                    <div className="pt-8 border-t space-y-4">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Personal</p>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                        My Account
                        <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                      </Link>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                        My Orders
                        <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                      </Link>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center justify-between group">
                        Wishlist
                        <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                      </Link>
                    </div>

                    <div className="pt-8 border-t space-y-4 pb-8">
                      <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">More</p>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center gap-3 group">
                        <Store size={20} className="text-primary" />
                        <span>Become a Seller</span>
                      </Link>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center gap-3 group">
                        <BellRing size={20} className="text-primary" />
                        <span>Notifications</span>
                      </Link>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center gap-3 group">
                        <Headset size={20} className="text-primary" />
                        <span>Customer Care</span>
                      </Link>
                      <Link href="#" className="text-lg font-bold hover:text-primary transition-colors flex items-center gap-3 group">
                        <Presentation size={20} className="text-primary" />
                        <span>Advertise</span>
                      </Link>
                    </div>
                  </nav>
                </TabsContent>

                {/* Categories Tab (Accordion) */}
                <TabsContent value="categories" className="flex-1 overflow-y-auto p-6 m-0 no-scrollbar">
                  <Accordion type="single" collapsible className="w-full">
                    {CATEGORIES.map((cat) => (
                      <AccordionItem value={cat.id} key={cat.id} className="border-b last:border-none">
                        <AccordionTrigger className="py-4 text-sm font-bold hover:no-underline hover:text-primary uppercase tracking-tight">
                          {cat.name}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 pl-4 border-l-2 border-primary/10 ml-1">
                          {cat.subCategories ? (
                            <div className="space-y-4 pt-2">
                              {cat.subCategories.map((sub, idx) => (
                                <div key={idx} className="space-y-2">
                                  <p className="text-[10px] font-black uppercase opacity-60 text-primary">{sub.title}</p>
                                  <div className="flex flex-col gap-1">
                                    {sub.items.map((item, itemIdx) => (
                                      <Link key={itemIdx} href="#" className="text-xs hover:text-primary py-2 block border-b border-muted/30 last:border-none">{item}</Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <Link href="#" className="text-xs hover:text-primary py-2 block">View All {cat.name}</Link>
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

        {/* Desktop Navigation (Left-aligned) */}
        <nav className="hidden md:flex flex-1 items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors font-bold uppercase tracking-tight text-xs">Home</Link>
          <Link href="#" className="hover:text-primary transition-colors font-bold uppercase tracking-tight text-xs">Shop</Link>
          
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 hover:text-primary transition-colors font-bold uppercase tracking-tight text-xs outline-none group">
              More <ChevronDown size={14} className="text-muted-foreground transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-2 rounded-xl border shadow-2xl z-[130] animate-in fade-in slide-in-from-top-2 duration-200">
              <DropdownMenuItem asChild>
                <Link href="#" className="flex items-center gap-4 py-4 px-3 cursor-pointer group hover:bg-primary/5 rounded-lg transition-colors">
                  <Store size={20} className="text-primary" />
                  <span className="font-semibold text-sm">Become a Seller</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="#" className="flex items-center gap-4 py-4 px-3 cursor-pointer group hover:bg-primary/5 rounded-lg transition-colors">
                  <BellRing size={20} className="text-primary" />
                  <span className="font-semibold text-sm">Notification Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="#" className="flex items-center gap-4 py-4 px-3 cursor-pointer group hover:bg-primary/5 rounded-lg transition-colors">
                  <Headset size={20} className="text-primary" />
                  <span className="font-semibold text-sm">24x7 Customer Care</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="#" className="flex items-center gap-4 py-4 px-3 cursor-pointer group hover:bg-primary/5 rounded-lg transition-colors">
                  <Presentation size={20} className="text-primary" />
                  <span className="font-semibold text-sm">Advertise</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* CENTER: Logo (Text Only) */}
        <div className="flex-none flex justify-center">
          <Link href="/" className="group">
            <span className="font-headline font-black text-xl md:text-2xl text-primary tracking-tighter uppercase transition-transform group-hover:scale-105 inline-block">
              ShopSync
            </span>
          </Link>
        </div>

        {/* RIGHT: Actions */}
        <div className="flex-1 flex items-center justify-end gap-1 md:gap-3">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Heart size={20} className="text-primary" />
          </Button>

          <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)}>
            <Search size={20} className="text-primary" />
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart size={22} className="text-primary" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 min-w-[18px] h-4.5 flex items-center justify-center bg-primary text-white border-none text-[10px]">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
              <div className="p-6 border-b">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-2xl text-primary">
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
                    <p className="text-muted-foreground">Your cart is empty.</p>
                    <Button asChild variant="outline" className="border-primary text-primary"><Link href="/">Shop Now</Link></Button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <div className="h-16 w-16 shrink-0 rounded-xl bg-secondary overflow-hidden">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                        <p className="text-primary font-bold text-xs">${item.price}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <button onClick={() => updateQuantity(item.id, -1)} className="w-6 h-6 rounded-full border border-primary text-primary flex items-center justify-center">-</button>
                          <span className="text-xs">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, 1)} className="w-6 h-6 rounded-full border border-primary text-primary flex items-center justify-center">+</button>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-destructive h-8 w-8" onClick={() => removeFromCart(item.id)}>
                        <X size={16} />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-secondary/50 border-t space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground font-medium">Total</span>
                    <span className="font-bold text-xl text-primary">${totalPrice.toFixed(2)}</span>
                  </div>
                  <Button asChild className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl">
                    <Link href="/checkout">Checkout</Link>
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 w-full bg-white p-4 shadow-md animate-in slide-in-from-top-2">
          <div className="balanced-container relative">
            <Input 
              placeholder="Search for gadgets..." 
              autoFocus
              className="pl-10 h-11 bg-secondary border-none rounded-xl"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-primary" size={18} />
          </div>
        </div>
      )}
    </header>
  );
}

