
"use client";

import { useState } from 'react';
import { StudioPost } from '@/app/lib/studio-data';
import { PRODUCTS } from '@/app/lib/products';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Share2, 
  MoreHorizontal, 
  CheckCircle2, 
  ThumbsUp,
  ExternalLink,
  ChevronRight,
  ShoppingCart
} from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ReactionPicker } from './reaction-picker';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export function PostCard({ post }: { post: StudioPost }) {
  const [userReaction, setUserReaction] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const { toast } = useToast();

  const mentionedProduct = post.mentionedProductId 
    ? PRODUCTS.find(p => p.id === post.mentionedProductId) 
    : null;

  const handleReact = (emoji: string) => {
    setUserReaction(emoji);
    setShowPicker(false);
    toast({
      title: "Reaction Added",
      description: `You reacted with ${emoji} to ${post.user.name}'s post.`,
    });
  };

  return (
    <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white mb-6">
      <CardHeader className="p-4 flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border-2 border-primary/10">
            <AvatarImage src={post.user.avatar} />
            <AvatarFallback>{post.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black uppercase tracking-tight">{post.user.name}</span>
              {post.user.isVerified && <CheckCircle2 size={14} className="text-blue-500 fill-blue-500 text-white" />}
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{post.timestamp}</span>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal size={20} />
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="px-4 pb-4">
          <p className="text-sm md:text-base leading-relaxed text-neutral-800">{post.content}</p>
        </div>
        
        <div className="relative aspect-square w-full bg-neutral-100">
          <img 
            src={post.mediaUrl} 
            alt="Studio Post Media" 
            className="w-full h-full object-cover"
          />
          
          {/* Mentioned Product Tag Overlay */}
          {mentionedProduct && (
            <Link 
              href={`/products/${mentionedProduct.id}`}
              className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-xl p-3 flex items-center gap-3 shadow-2xl border border-white/20 animate-in fade-in slide-in-from-bottom-2 duration-700"
            >
              <div className="w-12 h-12 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border">
                <img src={mentionedProduct.image} alt={mentionedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[9px] font-black uppercase text-primary tracking-widest mb-0.5">Shop Featured Item</p>
                <h4 className="text-[11px] font-black uppercase truncate tracking-tighter leading-tight">{mentionedProduct.name}</h4>
                <p className="text-xs font-black text-primary">${mentionedProduct.price}</p>
              </div>
              <Button size="icon" variant="ghost" className="rounded-full bg-primary/5 text-primary hover:bg-primary hover:text-white shrink-0">
                <ChevronRight size={16} />
              </Button>
            </Link>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex flex-col p-4 space-y-4">
        <div className="flex items-center justify-between w-full border-b border-neutral-100 pb-4">
          <div className="flex items-center gap-1">
            <div className="flex -space-x-1">
              {post.topReactions?.map((emoji, i) => (
                <div key={i} className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-[10px] border border-neutral-100 shadow-sm z-[10]">
                  {emoji}
                </div>
              ))}
            </div>
            <span className="text-[10px] font-bold text-muted-foreground ml-1">
              {userReaction ? post.stats.reactions + 1 : post.stats.reactions} reactions
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            <span>{post.stats.comments} Comments</span>
            <span>{post.stats.shares} Shares</span>
          </div>
        </div>

        <div className="flex items-center justify-between w-full">
          <div className="relative">
            <Popover open={showPicker} onOpenChange={setShowPicker}>
              <PopoverTrigger asChild>
                <Button 
                  variant="ghost" 
                  className={cn(
                    "flex items-center gap-2 rounded-xl h-10 px-4 transition-all duration-300",
                    userReaction ? "text-primary" : "text-neutral-500"
                  )}
                  onMouseEnter={() => setShowPicker(true)}
                >
                  {userReaction ? (
                    <span className="text-xl animate-in zoom-in-125 duration-300">{userReaction}</span>
                  ) : (
                    <ThumbsUp size={18} />
                  )}
                  <span className="text-[11px] font-black uppercase tracking-widest">
                    {userReaction ? "Reacted" : "React"}
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent 
                className="w-auto p-0 border-none bg-transparent shadow-none mb-2" 
                side="top" 
                align="start"
                onMouseLeave={() => setShowPicker(false)}
              >
                <ReactionPicker onReact={handleReact} />
              </PopoverContent>
            </Popover>
          </div>

          <Button variant="ghost" className="flex items-center gap-2 rounded-xl h-10 px-4 text-neutral-500">
            <MessageCircle size={18} />
            <span className="text-[11px] font-black uppercase tracking-widest">Comment</span>
          </Button>

          <Button variant="ghost" className="flex items-center gap-2 rounded-xl h-10 px-4 text-neutral-500">
            <Share2 size={18} />
            <span className="text-[11px] font-black uppercase tracking-widest">Share</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
