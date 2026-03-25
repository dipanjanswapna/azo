
"use client";

import { useState } from 'react';
import { useCart } from '@/app/lib/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  CheckCircle2, 
  CreditCard, 
  Truck, 
  User, 
  Store, 
  MapPin, 
  Phone,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const BRANCHES = [
  { id: 'br-1', name: 'ShopSync Central - Dhaka', address: '123 Tech Avenue, Dhanmondi', city: 'Dhaka', phone: '+880 1234-567890' },
  { id: 'br-2', name: 'ShopSync Hub - Chittagong', address: '45 Gadget St, Agrabad', city: 'Chittagong', phone: '+880 1234-567891' },
  { id: 'br-3', name: 'ShopSync Express - Sylhet', address: '8 Zindabazar Road', city: 'Sylhet', phone: '+880 1234-567892' },
];

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<'home_delivery' | 'branch_pickup'>('home_delivery');
  const [selectedBranchId, setSelectedBranchId] = useState<string>('');
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    card: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);
  
  const handleComplete = () => {
    toast({
      title: "Order Placed Successfully!",
      description: deliveryMethod === 'branch_pickup' 
        ? "Your items will be ready for pickup in 2 hours." 
        : "Your order is being processed for delivery.",
    });
    clearCart();
    setStep(4);
  };

  if (cart.length === 0 && step < 4) {
    return (
      <div className="container mx-auto px-4 py-20 text-center space-y-6">
        <div className="bg-primary/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
          <Truck className="text-primary" size={40} />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tighter">Your cart is empty</h1>
        <Button asChild className="rounded-xl h-12 px-8 font-black uppercase tracking-widest bg-primary hover:bg-primary/90">
          <Link href="/shop">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-16 max-w-5xl">
      {/* Step Indicator */}
      <div className="flex justify-between mb-12 relative px-4 max-w-2xl mx-auto">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex flex-col items-center z-10">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 font-black",
              step >= i ? 'bg-primary border-primary text-white shadow-lg' : 'bg-white border-muted text-muted-foreground'
            )}>
              {step > i ? <CheckCircle2 size={20} /> : i}
            </div>
            <span className={cn(
              "text-[10px] mt-2 font-black uppercase tracking-widest",
              step >= i ? 'text-primary' : 'text-muted-foreground'
            )}>
              {i === 1 ? 'Contact' : i === 2 ? 'Method' : 'Payment'}
            </span>
          </div>
        ))}
        <div className="absolute top-5 left-8 right-8 h-0.5 bg-muted -z-0" />
        <div 
          className="absolute top-5 left-8 h-0.5 bg-primary -z-0 transition-all duration-500" 
          style={{ width: `${((Math.min(step, 3) - 1) / 2) * 85}%` }} 
        />
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {step === 1 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-primary uppercase font-black tracking-tight text-xl">
                  <User size={20} /> Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Name</Label>
                    <Input id="name" placeholder="John Doe" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="h-12 rounded-xl focus:ring-primary" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest opacity-60">Email</Label>
                      <Input id="email" type="email" placeholder="john@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="h-12 rounded-xl" />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone" className="text-[10px] font-black uppercase tracking-widest opacity-60">Phone</Label>
                      <Input id="phone" placeholder="+880 1XXX-XXXXXX" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="h-12 rounded-xl" />
                    </div>
                  </div>
                </div>
                <Button onClick={nextStep} className="w-full h-14 text-sm bg-primary hover:bg-primary/90 rounded-xl font-black uppercase tracking-widest shadow-lg">
                  Continue to Method <ChevronRight size={18} className="ml-1" />
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-primary uppercase font-black tracking-tight text-xl">
                  <Truck size={20} /> Fulfillment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                <RadioGroup 
                  defaultValue={deliveryMethod} 
                  onValueChange={(val) => setDeliveryMethod(val as any)}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <Label
                    htmlFor="delivery"
                    className={cn(
                      "flex flex-col items-center justify-between p-6 rounded-2xl border-2 cursor-pointer transition-all",
                      deliveryMethod === 'home_delivery' ? "border-primary bg-primary/5" : "border-muted hover:border-primary/20"
                    )}
                  >
                    <RadioGroupItem value="home_delivery" id="delivery" className="sr-only" />
                    <Truck size={32} className={deliveryMethod === 'home_delivery' ? "text-primary" : "text-muted-foreground"} />
                    <div className="text-center mt-4">
                      <p className="font-black uppercase tracking-tighter">Home Delivery</p>
                      <p className="text-[10px] text-muted-foreground font-bold">Standard: 3-5 Days</p>
                    </div>
                  </Label>

                  <Label
                    htmlFor="pickup"
                    className={cn(
                      "flex flex-col items-center justify-between p-6 rounded-2xl border-2 cursor-pointer transition-all",
                      deliveryMethod === 'branch_pickup' ? "border-primary bg-primary/5" : "border-muted hover:border-primary/20"
                    )}
                  >
                    <RadioGroupItem value="branch_pickup" id="pickup" className="sr-only" />
                    <Store size={32} className={deliveryMethod === 'branch_pickup' ? "text-primary" : "text-muted-foreground"} />
                    <div className="text-center mt-4">
                      <p className="font-black uppercase tracking-tighter">Branch Pickup</p>
                      <p className="text-[10px] text-muted-foreground font-bold">Ready in 2 Hours</p>
                    </div>
                  </Label>
                </RadioGroup>

                {deliveryMethod === 'home_delivery' ? (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-primary/60">Shipping Address</h3>
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="address" className="text-[10px] font-black tracking-widest opacity-60">Street Address</Label>
                        <Input id="address" placeholder="123 Road, Area" value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="h-12 rounded-xl" />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="city" className="text-[10px] font-black tracking-widest opacity-60">City</Label>
                        <Input id="city" placeholder="e.g., Dhaka" value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="h-12 rounded-xl" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 animate-in fade-in slide-in-from-top-2">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-primary/60">Select Branch</h3>
                    <div className="grid gap-3">
                      {BRANCHES.map(branch => (
                        <div 
                          key={branch.id}
                          onClick={() => setSelectedBranchId(branch.id)}
                          className={cn(
                            "p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4",
                            selectedBranchId === branch.id ? "border-primary bg-primary/5 shadow-md" : "border-muted hover:border-primary/10 bg-white"
                          )}
                        >
                          <div className={cn(
                            "w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5",
                            selectedBranchId === branch.id ? "border-primary bg-primary" : "border-muted"
                          )}>
                            {selectedBranchId === branch.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-black text-sm uppercase tracking-tight">{branch.name}</p>
                            <div className="flex items-center gap-1.5 text-muted-foreground mt-1">
                              <MapPin size={12} className="shrink-0" />
                              <p className="text-[10px] font-medium truncate">{branch.address}</p>
                            </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground mt-0.5">
                              <Phone size={12} className="shrink-0" />
                              <p className="text-[10px] font-medium">{branch.phone}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-4 pt-4">
                  <Button variant="outline" onClick={prevStep} className="flex-1 h-14 border-primary text-primary rounded-xl font-black uppercase tracking-widest hover:bg-primary/5">
                    <ArrowLeft size={18} className="mr-1" /> Back
                  </Button>
                  <Button 
                    onClick={nextStep} 
                    disabled={deliveryMethod === 'branch_pickup' && !selectedBranchId}
                    className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-widest shadow-lg"
                  >
                    Continue <ChevronRight size={18} className="ml-1" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card className="border-none shadow-xl rounded-xl overflow-hidden bg-white">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-primary uppercase font-black tracking-tight text-xl">
                  <CreditCard size={20} /> Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="bg-primary/5 p-6 rounded-2xl border-2 border-primary/20 flex flex-col items-center justify-center space-y-3 mb-4 text-center">
                  <CreditCard size={48} className="text-primary opacity-60" />
                  <div>
                    <p className="font-black uppercase tracking-tighter text-primary">Secure Checkout</p>
                    <p className="text-[10px] text-muted-foreground font-bold max-w-[200px]">All transactions are encrypted and processed securely.</p>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="card" className="text-[10px] font-black uppercase tracking-widest opacity-60">Card Number</Label>
                  <Input id="card" placeholder="**** **** **** ****" value={form.card} onChange={e => setForm({...form, card: e.target.value})} className="h-12 rounded-xl" />
                </div>
                <div className="flex gap-4 pt-4">
                  <Button variant="outline" onClick={prevStep} className="flex-1 h-14 border-primary text-primary rounded-xl font-black uppercase tracking-widest hover:bg-primary/5">
                    <ArrowLeft size={18} className="mr-1" /> Back
                  </Button>
                  <Button onClick={handleComplete} className="flex-1 h-14 bg-primary hover:bg-primary/90 text-white font-black rounded-xl uppercase tracking-widest shadow-lg">
                    Place Order
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 4 && (
            <div className="text-center py-16 space-y-8 animate-in zoom-in-95 duration-500">
              <div className="flex justify-center">
                <div className="bg-primary/10 p-8 rounded-full text-primary shadow-inner">
                  <CheckCircle2 size={100} strokeWidth={2.5} />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl font-black font-headline text-primary uppercase tracking-tighter">Order Success!</h1>
                <p className="text-muted-foreground font-bold">Order ID: #SS-9281-Z</p>
              </div>
              <p className="text-lg text-muted-foreground max-w-md mx-auto leading-relaxed">
                Thank you for shopping with ShopSync. {deliveryMethod === 'branch_pickup' 
                  ? "We'll see you at the branch soon!" 
                  : "We're preparing your delivery."}
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 h-16 px-12 rounded-xl font-black uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all">
                <Link href="/">Return to Shop</Link>
              </Button>
            </div>
          )}
        </div>

        {step < 4 && (
          <div className="space-y-6">
            <Card className="border-none shadow-xl rounded-2xl bg-white overflow-hidden">
              <CardHeader className="border-b bg-neutral-50 p-4">
                <CardTitle className="text-sm font-black uppercase tracking-widest">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="max-h-[350px] overflow-y-auto space-y-4 pr-2 no-scrollbar">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-12 h-12 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-black uppercase truncate leading-tight">{item.name}</p>
                        <p className="text-[10px] font-bold text-muted-foreground mt-0.5">{item.quantity} × ${item.price}</p>
                      </div>
                      <p className="text-xs font-black text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between text-[11px] font-bold text-muted-foreground uppercase">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[11px] font-bold text-muted-foreground uppercase">
                    <span>Fulfillment</span>
                    <span className="text-primary">{deliveryMethod === 'branch_pickup' ? 'FREE PICKUP' : 'FREE DELIVERY'}</span>
                  </div>
                  <div className="flex justify-between text-xl font-black pt-3 border-t mt-2 text-primary">
                    <span className="uppercase tracking-tighter">Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                  </div>
                </div>

                <div className="p-3 bg-primary/5 rounded-xl border border-primary/10 mt-4">
                  <p className="text-[9px] font-black uppercase tracking-widest text-primary/60 mb-1">Status</p>
                  <p className="text-[11px] font-bold text-primary">
                    {deliveryMethod === 'branch_pickup' ? 'Branch Collection Preferred' : 'Express Doorstep Delivery'}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
