
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-[600px] flex items-center overflow-hidden rounded-3xl my-6">
      <img 
        src="https://picsum.photos/seed/shop1/1200/600" 
        alt="Hero Gadgets" 
        className="absolute inset-0 w-full h-full object-cover"
        data-ai-hint="lifestyle tech"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent" />
      <div className="container relative mx-auto px-8 space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold text-white font-headline leading-tight max-w-2xl">
          Elevate Your Digital Lifestyle
        </h1>
        <p className="text-xl text-white/90 max-w-lg font-body">
          Discover cutting-edge gadgets designed for efficiency, performance, and style. Join the ShopSync revolution today.
        </p>
        <div className="flex gap-4">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-12 px-8 text-lg">
            Shop Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 h-12 px-8 text-lg backdrop-blur-sm">
            View Deals
          </Button>
        </div>
      </div>
    </section>
  );
}
