
"use client";

import Link from 'next/link';
import { ShoppingCart, Search, Menu, Package2 } from 'lucide-react';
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

export function Header() {
  const { totalItems, cart, updateQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg text-white group-hover:bg-accent transition-colors">
            <Package2 size={24} />
          </div>
          <span className="font-headline font-bold text-2xl text-primary tracking-tight">ShopSync</span>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md items-center relative">
          <Input 
            placeholder="Search products..." 
            className="pl-10 h-10 bg-white border-muted-foreground/20 rounded-full"
          />
          <Search className="absolute left-3.5 text-muted-foreground" size={18} />
        </div>

        <nav className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-10 w-10">
                <ShoppingCart className="text-primary" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 min-w-[20px] h-5 flex items-center justify-center bg-accent text-accent-foreground border-none">
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md flex flex-col">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <ShoppingCart /> Your Cart
                </SheetTitle>
              </SheetHeader>
              
              <div className="flex-1 overflow-y-auto py-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-10 text-muted-foreground">
                    Your cart is empty
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 border-b pb-4 last:border-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-20 h-20 object-cover rounded-md bg-muted"
                      />
                      <div className="flex-1 space-y-1">
                        <h4 className="font-medium">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">${item.price}</p>
                        <div className="flex items-center gap-2 pt-2">
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, -1)}
                          >-</Button>
                          <span className="text-sm w-4 text-center">{item.quantity}</span>
                          <Button 
                            variant="outline" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => updateQuantity(item.id, 1)}
                          >+</Button>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-destructive h-8"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t pt-4 space-y-4">
                  <div className="flex justify-between items-center font-bold text-lg">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <Button asChild className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90">
                    <Link href="/checkout">Checkout Now</Link>
                  </Button>
                </div>
              )}
            </SheetContent>
          </Sheet>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="text-primary" />
          </Button>
        </nav>
      </div>
    </header>
  );
}
