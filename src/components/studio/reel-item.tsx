
"use client";

import { useState } from 'react';
import { StudioReel } from '@/app/lib/studio-data';
import { PRODUCTS } from '@/app/lib/products';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  MoreVertical, 
  Music2, 
  ShoppingBag,
  Plus,
  UserPlus,
  UserCheck
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function ReelItem({ reel }: { reel: StudioReel }) {
  const { toast } = useToast();
  const [isFollowing, setIsFollowing] = useState(reel.user.isFollowing || reel.user.isFriend);
  const mentionedProduct = PRODUCTS.find(p => p.id === reel.mentionedProductId);

  const handleFollow = () => {
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    toast({
      title: nextState ? "Following Creator" : "Unfollowed",
      description: nextState 
        ? `Added ${reel.user.name} to your sync feed.` 
        : `Removed ${reel.user.name} from sync.`,
    });
  };

  return (
    <div className="relative h-full w-full bg-black rounded-xl overflow-hidden group shadow-2xl">
      <img 
        src={reel.videoUrl} 
        alt="Reel content" 
        className="h-full w-full object-cover opacity-80"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

      <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-10">
        <h3 className="font-black uppercase tracking-tighter text-xl">Studio Reel</h3>
        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
          <MoreVertical size={24} />
        </Button>
      </div>

      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 z-10">
        <div className="flex flex-col items-center gap-1">
          <Button size="icon" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-primary transition-all group/btn border border-white/10">
            <Heart size={24} className="group-hover/btn:fill-white" />
          </Button>
          <span className="text-[10px] font-black text-white uppercase tracking-tighter">{(reel.stats.likes / 1000).toFixed(1)}k</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Button size="icon" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
            <MessageCircle size={24} />
          </Button>
          <span className="text-[10px] font-black text-white uppercase tracking-tighter">{reel.stats.comments}</span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <Button size="icon" className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all border border-white/10">
            <Share2 size={24} />
          </Button>
          <span className="text-[10px] font-black text-white uppercase tracking-tighter">{reel.stats.shares}</span>
        </div>
        
        <div className="w-12 h-12 rounded-xl bg-primary border-2 border-white overflow-hidden shadow-2xl flex items-center justify-center animate-pulse">
           <Music2 size={20} className="text-white" />
        </div>
      </div>

      <div className="absolute bottom-6 left-6 right-20 space-y-4 z-10">
        <div className="flex items-center gap-3">
          <div className="relative cursor-pointer" onClick={handleFollow}>
            <Avatar className="w-10 h-10 border-2 border-primary">
              <AvatarImage src={reel.user.avatar} />
              <AvatarFallback>{reel.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className={cn(
              "absolute -bottom-1 -right-1 rounded-full p-0.5 border-2 border-black transition-all",
              isFollowing ? "bg-white text-primary" : "bg-primary text-white"
            )}>
              {isFollowing ? <UserCheck size={10} strokeWidth={4} /> : <Plus size={10} strokeWidth={4} />}
            </div>
          </div>
          <span className="text-white font-black uppercase tracking-tight truncate max-w-[120px]">{reel.user.name}</span>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={handleFollow}
            className={cn(
              "h-7 px-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all",
              isFollowing 
                ? "bg-white/20 border-white/40 text-white" 
                : "bg-white border-white text-black hover:bg-white/90"
            )}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
        </div>

        <p className="text-white text-sm line-clamp-2 leading-relaxed font-medium">
          {reel.description}
        </p>

        {mentionedProduct && (
          <Link 
            href={`/products/${mentionedProduct.id}`}
            className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-xl group/link hover:bg-white/20 transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 overflow-hidden shrink-0">
              <img src={mentionedProduct.image} alt={mentionedProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-black text-primary uppercase tracking-[0.2em] mb-0.5">Linked Product</p>
              <h4 className="text-[10px] font-black text-white truncate uppercase">{mentionedProduct.name}</h4>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0 shadow-lg">
              <ShoppingBag size={14} />
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
