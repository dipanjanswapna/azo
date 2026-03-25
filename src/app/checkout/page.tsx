
"use client";

import { useState } from 'react';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { CheckCircle2, CreditCard, Truck, User } from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    card: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  
  const handleComplete = () => {
    toast({
      title: "Order Placed Successfully!",
      description: "You will receive a confirmation email shortly.",
    });
    clearCart();
    setStep(4);
  };

  if (cart.length === 0 && step < 4) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Button asChild><Link href="/">Continue Shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex justify-between mb-12 relative px-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex flex-col items-center z-10">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-500 ${step >= i ? 'bg-primary border-primary text-white' : 'bg-white border-muted text-muted-foreground'}`}>
              {step > i ? <CheckCircle2 size={20} /> : i}
            </div>
            <span className={`text-xs mt-2 font-medium ${step >= i ? 'text-primary' : 'text-muted-foreground'}`}>
              {i === 1 ? 'Information' : i === 2 ? 'Shipping' : 'Payment'}
            </span>
          </div>
        ))}
        <div className="absolute top-5 left-0 w-full h-0.5 bg-muted -z-0" />
        <div className="absolute top-5 left-0 h-0.5 bg-primary -z-0 transition-all duration-500" style={{ width: `${((Math.min(step, 3) - 1) / 2) * 100}%` }} />
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {step === 1 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2"><User size={20} className="text-primary" /> Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Doe" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="rounded-xl" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="rounded-xl" />
                </div>
                <Button onClick={nextStep} className="w-full h-12 text-lg bg-primary hover:bg-primary/90 rounded-xl font-bold">Continue to Shipping</Button>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2"><Truck size={20} className="text-primary" /> Shipping Details</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="123 Street Name" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="rounded-xl" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="New York" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="rounded-xl" />
                </div>
                <div className="flex gap-4 pt-4">
                  <Button variant="outline" onClick={() => setStep(1)} className="flex-1 h-12 border-primary text-primary rounded-xl font-bold">Back</Button>
                  <Button onClick={nextStep} className="flex-1 h-12 bg-primary hover:bg-primary/90 rounded-xl font-bold">Continue to Payment</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2"><CreditCard size={20} className="text-primary" /> Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="bg-muted/50 p-6 rounded-xl border-2 border-primary/20 flex flex-col items-center justify-center space-y-2 mb-4">
                  <CreditCard size={48} className="text-primary opacity-50" />
                  <p className="font-medium">Secure Checkout</p>
                  <p className="text-xs text-muted-foreground text-center">Your payment information is encrypted and secure.</p>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="card">Card Number</Label>
                  <Input id="card" placeholder="**** **** **** ****" value={form.card} onChange={e => setForm({...form, card: e.target.value})} className="rounded-xl" />
                </div>
                <div className="flex gap-4 pt-4">
                  <Button variant="outline" onClick={() => setStep(2)} className="flex-1 h-12 border-primary text-primary rounded-xl font-bold">Back</Button>
                  <Button onClick={handleComplete} className="flex-1 h-12 bg-primary hover:bg-primary/90 font-bold rounded-xl">Complete Order</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <div className="text-center py-20 space-y-6">
              <div className="flex justify-center">
                <div className="bg-accent/20 p-6 rounded-full text-accent">
                  <CheckCircle2 size={80} />
                </div>
              </div>
              <h1 className="text-4xl font-bold font-headline text-primary">Order Complete!</h1>
              <p className="text-xl text-muted-foreground max-w-md mx-auto">
                Thank you for shopping with ShopSync. Your order #SS-9281 has been confirmed.
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-14 px-8 rounded-xl font-bold shadow-lg">
                <Link href="/">Return to Shop</Link>
              </Button>
            </div>
          )}
        </div>

        {step < 4 && (
          <div className="space-y-6">
            <Card className="border-none shadow-lg rounded-xl bg-white">
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="max-h-[300px] overflow-y-auto space-y-4 pr-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary">{item.quantity}x</span>
                        <span className="truncate max-w-[120px]">{item.name}</span>
                      </div>
                      <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-accent font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2">
                    <span>Total</span>
                    <span className="text-primary">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
