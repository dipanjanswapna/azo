
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/app/lib/categories';
import { cn } from '@/lib/utils';
import { ChevronRight, Home } from 'lucide-react';

export function CategoryBar() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const activeCategoryData = CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div 
      className="hidden md:block sticky top-16 z-[60] w-full bg-black text-white border-b border-white/10"
      onMouseLeave={() => setActiveCategory(null)}
    >
      <div className="balanced-container relative flex items-center h-10">
        {/* Fixed Home Icon */}
        <Link href="/" className="flex items-center justify-center min-w-[40px] h-full hover:bg-white/10 transition-colors">
          <Home size={16} />
        </Link>
        
        {/* Scrollable list of Mother Category names */}
        <div className="flex-1 flex items-center h-full overflow-x-auto no-scrollbar scroll-smooth">
          {CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className="h-full"
              onMouseEnter={() => setActiveCategory(cat.id)}
            >
              <Link 
                href={`/shop/${cat.slug}`}
                className={cn(
                  "flex items-center px-4 h-full text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-colors hover:bg-white/10",
                  activeCategory === cat.id && "bg-white/10"
                )}
              >
                {cat.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Mega Menu Dropdown */}
        {activeCategoryData && activeCategoryData.subCategories && (
          <div 
            className="absolute top-full left-0 w-full bg-white text-black shadow-2xl rounded-b-2xl animate-in fade-in slide-in-from-top-1 duration-200 z-[100] border-x border-b border-black/5"
            onMouseEnter={() => setActiveCategory(activeCategoryData.id)}
          >
            <div className="balanced-container py-10 grid grid-cols-4 gap-8">
              {activeCategoryData.subCategories.map((sub, idx) => (
                <div key={idx} className="space-y-4">
                  <h4 className="font-black text-[10px] uppercase tracking-[0.2em] border-b border-black/5 pb-2 text-primary">
                    {sub.title}
                  </h4>
                  <ul className="space-y-2">
                    {sub.items.map((item, itemIdx) => (
                      <li key={itemIdx}>
                        <Link 
                          href={`/shop/${activeCategoryData.slug}?category=${encodeURIComponent(item)}`} 
                          className="text-xs font-bold text-neutral-600 hover:text-primary flex items-center gap-1 group transition-all"
                        >
                          {item}
                          <ChevronRight size={10} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {/* Mega Menu Footer */}
            <div className="bg-neutral-50 p-4 text-center border-t border-black/5 rounded-b-2xl">
               <Link href={`/shop/${activeCategoryData.slug}`} className="text-[9px] font-black uppercase tracking-[0.3em] hover:text-primary transition-colors text-muted-foreground">
                 Explore All {activeCategoryData.name} Inventory Protocol
               </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
