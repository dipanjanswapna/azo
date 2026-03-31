
"use client";

import { REELS } from '@/app/lib/studio-data';
import { ReelItem } from '@/components/studio/reel-item';
import { ArrowLeft, Search, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';

export default function ReelsPage() {
  return (
    <div className="bg-black fixed inset-0 z-[150] flex flex-col">
      {/* Header Overlay */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between z-50 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-4">
          <Link href="/studio">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
              <ArrowLeft size={24} />
            </Button>
          </Link>
          <h1 className="text-white font-black uppercase tracking-tighter text-2xl">Studio Reels</h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
            <Search size={24} />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
            <Camera size={24} />
          </Button>
        </div>
      </div>

      {/* Vertical Snap Scroll Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar snap-y snap-mandatory scroll-smooth">
        {REELS.map((reel) => (
          <section key={reel.id} className="h-screen w-full snap-start snap-always relative flex items-center justify-center p-0 md:p-4 lg:p-8">
            <div className="h-full w-full max-w-[450px] relative">
              <ReelItem reel={reel} />
            </div>
          </section>
        ))}
      </div>
      
      {/* Footer Nav Bar Overlay (Mobile Only) */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 h-20 flex items-center justify-around bg-gradient-to-t from-black/80 to-transparent z-50">
        <Link href="/studio" className="text-white/60 font-black uppercase text-[10px] tracking-widest">For You</Link>
        <div className="w-12 h-1 bg-white rounded-full mt-auto mb-2" />
        <span className="text-white font-black uppercase text-[10px] tracking-widest">Following</span>
      </div>
    </div>
  );
}
