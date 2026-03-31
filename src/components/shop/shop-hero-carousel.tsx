
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

interface ShopHeroCarouselProps {
  category?: string;
}

const CATEGORY_BANNERS: Record<string, { desktop: string; mobile: string }[]> = {
  laptop: [
    { desktop: "https://picsum.photos/seed/laptop-hero-1/1200/400", mobile: "https://picsum.photos/seed/laptop-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/laptop-hero-2/1200/400", mobile: "https://picsum.photos/seed/laptop-hero-2m/600/300" }
  ],
  audio: [
    { desktop: "https://picsum.photos/seed/audio-hero-1/1200/400", mobile: "https://picsum.photos/seed/audio-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/audio-hero-2/1200/400", mobile: "https://picsum.photos/seed/audio-hero-2m/600/300" }
  ],
  desktop: [
    { desktop: "https://picsum.photos/seed/pc-hero-1/1200/400", mobile: "https://picsum.photos/seed/pc-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/pc-hero-2/1200/400", mobile: "https://picsum.photos/seed/pc-hero-2m/600/300" }
  ],
  gaming: [
    { desktop: "https://picsum.photos/seed/gaming-hero-1/1200/400", mobile: "https://picsum.photos/seed/gaming-hero-1m/600/300" },
    { desktop: "https://picsum.photos/seed/gaming-hero-2/1200/400", mobile: "https://picsum.photos/seed/gaming-hero-2m/600/300" }
  ],
  default: [
    { desktop: "https://picsum.photos/seed/shop-gen-1/1200/400", mobile: "https://picsum.photos/seed/shop-gen-1m/600/300" },
    { desktop: "https://picsum.photos/seed/shop-gen-2/1200/400", mobile: "https://picsum.photos/seed/shop-gen-2m/600/300" }
  ]
};

export function ShopHeroCarousel({ category }: ShopHeroCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const banners = React.useMemo(() => {
    return CATEGORY_BANNERS[category?.toLowerCase() || 'default'] || CATEGORY_BANNERS.default;
  }, [category]);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <div className="relative group w-full overflow-hidden rounded-2xl border border-neutral-100 shadow-xl mb-8 bg-white">
      <Carousel
        setApi={setApi}
        plugins={[plugin.current]}
        className="w-full"
        opts={{ loop: true }}
      >
        <CarouselContent className="-ml-0">
          {banners.map((banner, index) => (
            <CarouselItem key={index} className="pl-0">
              <picture>
                <source media="(max-width: 768px)" srcSet={banner.mobile} />
                <img
                  src={banner.desktop}
                  alt={`Shop Campaign ${index + 1}`}
                  className="w-full aspect-[12/4] md:aspect-[12/4] object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
                />
              </picture>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
          {banners.map((_, index) => (
            <button
              key={index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === current ? "w-8 bg-primary shadow-lg" : "w-2 bg-white/60 shadow-sm"
              )}
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}
