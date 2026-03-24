
"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { type CarouselApi } from "@/components/ui/carousel";

interface ShopHeroCarouselProps {
  category?: string;
}

const CATEGORY_BANNERS: Record<string, { desktop: string; mobile: string }[]> = {
  laptop: [
    { desktop: "https://picsum.photos/seed/laptop1/1200/300", mobile: "https://picsum.photos/seed/laptop1m/600/300" },
    { desktop: "https://picsum.photos/seed/laptop2/1200/300", mobile: "https://picsum.photos/seed/laptop2m/600/300" }
  ],
  audio: [
    { desktop: "https://picsum.photos/seed/audio1/1200/300", mobile: "https://picsum.photos/seed/audio1m/600/300" },
    { desktop: "https://picsum.photos/seed/audio2/1200/300", mobile: "https://picsum.photos/seed/audio2m/600/300" }
  ],
  default: [
    { desktop: "https://picsum.photos/seed/shop1/1200/300", mobile: "https://picsum.photos/seed/shop1m/600/300" },
    { desktop: "https://picsum.photos/seed/shop2/1200/300", mobile: "https://picsum.photos/seed/shop2m/600/300" }
  ]
};

export function ShopHeroCarousel({ category }: ShopHeroCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const banners = CATEGORY_BANNERS[category?.toLowerCase() || 'default'] || CATEGORY_BANNERS.default;

  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <div className="relative group w-full overflow-hidden rounded-xl border border-primary/5 shadow-sm mb-8">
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
                  alt="Shop Campaign"
                  className="w-full aspect-[12/3] md:aspect-[12/2.5] object-cover"
                />
              </picture>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
          {banners.map((_, index) => (
            <button
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === current ? "w-6 bg-primary" : "w-2 bg-white/40"
              }`}
              onClick={() => api?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </div>
  );
}
