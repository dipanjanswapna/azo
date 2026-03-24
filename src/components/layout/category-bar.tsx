"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { CATEGORIES, Category } from '@/app/lib/categories';
import { cn } from '@/lib/utils';
import { ChevronRight, Home } from 'lucide-react';

export function CategoryBar() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide category bar on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div 
      className={cn(
        "hidden md:block sticky top-16 z-40 w-full bg-black text-white transition-transform duration-300 border-b border-white/10",
        !isVisible && "-translate-y-full"
      )}
    >
      <div className="balanced-container flex items-center h-10 overflow-x-auto no-scrollbar">
        <Link href="/" className="flex items-center justify-center min-w-[40px] h-full hover:bg-white/10 transition-colors">
          <Home size={16} />
        </Link>
        
        {CATEGORIES.map((cat) => (
          <div 
            key={cat.id}
            className="relative h-full"
            onMouseEnter={() => setActiveCategory(cat.id)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            <Link 
              href={`/categories/${cat.slug}`}
              className={cn(
                "flex items-center px-4 h-full text-[11px] font-bold uppercase tracking-tight whitespace-nowrap transition-colors hover:bg-white/10",
                activeCategory === cat.id && "bg-white/10"
              )}
            >
              {cat.name}
            </Link>

            {/* Mega Menu Dropdown */}
            {activeCategory === cat.id && cat.subCategories && (
              <div 
                className="absolute top-full left-0 w-[800px] bg-neutral-200 text-black shadow-2xl rounded-b-xl animate-in fade-in slide-in-from-top-1 duration-200"
                style={{ marginLeft: cat.id === 'laptop' ? '0' : '-100px' }}
              >
                <div className="p-8 grid grid-cols-4 gap-8">
                  {cat.subCategories.map((sub, idx) => (
                    <div key={idx} className="space-y-4">
                      <h4 className="font-black text-sm uppercase border-b border-black/10 pb-2">{sub.title}</h4>
                      <ul className="space-y-2">
                        {sub.items.map((item, itemIdx) => (
                          <li key={itemIdx}>
                            <Link 
                              href="#" 
                              className="text-xs text-neutral-600 hover:text-primary hover:underline flex items-center gap-1 group"
                            >
                              {item}
                              <ChevronRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
