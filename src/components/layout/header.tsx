
"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu, Package2, X } from 'lucide-react';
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
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="responsive-container h-16 flex items-center justify-between gap-4">
        {/* Mobile Menu & Logo */}
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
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

          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-1.5 rounded-xl text-white shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
              <Package2 size={24} />
            </div>
            <span className="font-headline font-bold text-xl md:text-2xl text-primary tracking-tight">ShopSync</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="#" className="hover:text-primary transition-colors">Browse</Link>
          <Link href="#" className="hover:text-primary transition-colors">Categories</Link>
          <Link href="#" className="hover:text-primary transition-colors">Deals</Link>
        </nav>

        {/* Search & Actions */}
        <div className="flex items-center gap-1 md:gap-4 flex-1 md:flex-none justify-end">
          <div className="hidden lg:flex items-center relative w-64">
            <Input 
              placeholder="Search..." 
              className="pl-10 h-10 bg-secondary border-none rounded-full"
            />
            <Search className="absolute left-3.5 text-muted-foreground" size={18} />
          </div>

          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSearchOpen(!isSearchOpen)}>
            <Search size={20} className="text-primary" />
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart size={22} className="text-primary" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 min-w-[18px] h-4.5 flex items-center justify-center bg-accent text-white border-none text-[10px]">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
              <div className="p-6 border-b">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-2xl">
                    <ShoppingCart /> Shopping Cart
                  </SheetTitle>
                </SheetHeader>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="bg-muted p-6 rounded-full">
                      <ShoppingCart size={48} className="text-muted-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">Your cart is empty</h3>
                      <p className="text-sm text-muted-foreground">Looks like you haven't added anything yet.</p>
                    </div>
                    <Button asChild><Link href="/">Start Shopping</Link></Button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <div className="h-20 w-20 shrink-0 rounded-xl bg-secondary overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                        <p className="text-primary font-bold">${item.price}</p>
                        <div className="flex items-center gap-2 pt-1">
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-7 w-7 rounded-full"
                            onClick={() => updateQuantity(item.id, -1)}
                          >-</Button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-7 w-7 rounded-full"
                            onClick={() => updateQuantity(item.id, 1)}
                          >+</Button>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive h-8 w-8"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <X size={16} />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 bg-secondary/30 border-t space-y-4">
                  <div className="flex justify-between items-center text-lg">
                    <span className="text-muted-foreground font-medium">Subtotal</span>
                    <span className="font-bold text-2xl">${totalPrice.toFixed(2)}</span>
                  </div>
                  <Button asChild className="w-full h-14 text-lg font-bold rounded-2xl shadow-lg">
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
        <div className="md:hidden p-4 border-t bg-background animate-in slide-in-from-top duration-300">
          <div className="relative">
            <Input 
              placeholder="Search products..." 
              autoFocus
              className="pl-10 h-12 bg-secondary border-none rounded-2xl"
            />
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          </div>
        </div>
      )}
    </header>
  );
}
