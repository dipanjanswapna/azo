
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, ShoppingCart, Heart, User } from 'lucide-react';
import { useCart } from '@/app/lib/cart-context';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const navItems = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Categories', icon: LayoutGrid, href: '#' },
    { label: 'Cart', icon: ShoppingCart, href: '/checkout', badge: totalItems },
    { label: 'Wishlist', icon: Heart, href: '#' },
    { label: 'Account', icon: User, href: '#' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-primary/5 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)] pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center justify-center flex-1 gap-1 transition-all duration-300 active:scale-90",
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
              )}
            >
              <div className="relative">
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={cn("transition-transform duration-300", isActive && "scale-110")}
                />
                {item.badge !== undefined && item.badge > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-3 px-1.5 min-w-[18px] h-4.5 flex items-center justify-center bg-primary text-white border-2 border-white text-[10px] animate-in zoom-in-50 duration-300"
                  >
                    {item.badge > 99 ? '99+' : item.badge}
                  </Badge>
                )}
              </div>
              <span className={cn(
                "text-[10px] font-bold tracking-tight uppercase transition-all duration-300",
                isActive ? "opacity-100" : "opacity-70"
              )}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full animate-in fade-in zoom-in-50 duration-500" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
