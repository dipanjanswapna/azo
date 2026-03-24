
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[500px] md:h-[600px] flex items-center overflow-hidden rounded-[2rem] my-6 bg-primary">
      <img 
        src="https://picsum.photos/seed/shop1/1200/600" 
        alt="Hero Gadgets" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 md:opacity-100"
        data-ai-hint="lifestyle tech"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      <div className="responsive-container relative z-10 py-12 md:py-0">
        <div className="max-w-2xl space-y-6 md:space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm font-medium border border-white/20 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Zap size={16} className="text-accent" />
            <span>New Arrivals 2024 Just Landed</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white font-headline leading-[1.1] md:leading-tight">
            Elevate Your <span className="text-accent">Digital</span> Lifestyle
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-lg font-body leading-relaxed">
            Discover cutting-edge gadgets designed for maximum efficiency, performance, and professional style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-accent text-white hover:bg-accent/90 h-14 px-10 text-lg rounded-2xl shadow-xl shadow-accent/20 font-bold">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 h-14 px-10 text-lg backdrop-blur-md rounded-2xl font-medium">
              View Deals
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
