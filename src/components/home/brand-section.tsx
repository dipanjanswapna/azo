"use client";

import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

const BRANDS = [
  { name: 'Xiaomi', logo: 'https://picsum.photos/seed/xiaomi/200/100' },
  { name: 'UGREEN', logo: 'https://picsum.photos/seed/ugreen/200/100' },
  { name: 'SoundPEATS', logo: 'https://picsum.photos/seed/soundpeats/200/100' },
  { name: 'Samsung', logo: 'https://picsum.photos/seed/samsung/200/100' },
  { name: 'Realme', logo: 'https://picsum.photos/seed/realme/200/100' },
  { name: 'QCY', logo: 'https://picsum.photos/seed/qcy/200/100' },
  { name: 'OnePlus', logo: 'https://picsum.photos/seed/oneplus/200/100' },
  { name: 'Jisulife', logo: 'https://picsum.photos/seed/jisulife/200/100' },
  { name: 'JBL', logo: 'https://picsum.photos/seed/jbl/200/100' },
  { name: 'Hoco', logo: 'https://picsum.photos/seed/hoco/200/100' },
  { name: 'Baseus', logo: 'https://picsum.photos/seed/baseus/200/100' },
  { name: 'Bange', logo: 'https://picsum.photos/seed/bange/200/100' },
  { name: 'Awei', logo: 'https://picsum.photos/seed/awei/200/100' },
  { name: 'Apple', logo: 'https://picsum.photos/seed/apple/200/100' },
  { name: 'Anker', logo: 'https://picsum.photos/seed/anker/200/100' },
  { name: 'Amazfit', logo: 'https://picsum.photos/seed/amazfit/200/100' },
];

export function BrandSection() {
  return (
    <section className="py-12 relative">
      {/* Red Brand Badge */}
      <div className="absolute top-8 left-4 z-10">
        <div className="bg-[#FF3B30] text-white px-6 py-2 rounded-full font-bold text-lg shadow-lg">
          Shop by Brands
        </div>
      </div>

      {/* Main Container */}
      <div className="border border-neutral-200 rounded-[2rem] p-6 md:p-10 pt-16 bg-white shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3 md:gap-4">
          {BRANDS.map((brand) => (
            <Link 
              key={brand.name} 
              href={`/brands/${brand.name.toLowerCase()}`}
              className="group"
            >
              <Card className="aspect-[2/1] flex items-center justify-center p-2 rounded-xl border-neutral-200 group-hover:border-primary group-hover:shadow-md transition-all duration-300 overflow-hidden">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </Card>
            </Link>
          ))}
        </div>

        {/* See All Brands Button */}
        <div className="flex justify-end mt-8">
          <Link 
            href="/brands" 
            className="bg-black text-white px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-neutral-800 transition-colors shadow-lg"
          >
            See all brands <ArrowRight size={16} strokeWidth={3} />
          </Link>
        </div>
      </div>
    </section>
  );
}