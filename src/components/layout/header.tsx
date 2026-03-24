"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu, Package2, X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/app/lib/cart-context';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

export function Header() {
  const { totalItems, cart, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="balanced-container h-16 flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu */}
        <div className="flex-1 md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left font-headline font-bold text-2xl text-primary">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">Home</Link>
                <Link href="#" className="text-lg font-medium hover:text-primary transition-colors">Categories</Link>
                <Link href="#" className="text-lg font-medium hover:text-primary transition-colors">New Arrivals</Link>
                <Link href="#" className="text-lg font-medium hover:text-primary transition-colors">Support</Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop Navigation (Left-aligned) */}
        <nav className="hidden md:flex flex-1 items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="#" className="hover:text-primary transition-colors">Shop</Link>
        </nav>

        {/* CENTER: Logo & Name (Consistent across Mobile/Desktop) */}
        <div className="flex-none flex justify-center">
          <Link href="/" className="flex flex-col items-center group">
            <div className="bg-primary p-1 rounded-lg text-white transition-transform group-hover:scale-105">
              <Package2 size={24} />
            </div>
            <span className="font-headline font-bold text-lg md:text-xl text-primary tracking-tight">ShopSync</span>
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