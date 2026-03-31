
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { StoryBar } from '@/components/studio/story-bar';
import { PostCard } from '@/components/studio/post-card';
import { POSTS, STUDIO_USERS, StudioPost } from '@/app/lib/studio-data';
import { Button } from '@/components/ui/button';
import { 
  Video, 
  Image as ImageIcon, 
  TrendingUp, 
  Clapperboard,
  Search,
  Bell,
  Plus,
  RefreshCw,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CreatePostModal } from '@/components/studio/create-post-modal';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<'feed' | 'reels'>('feed');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [visiblePosts, setVisiblePosts] = useState<StudioPost[]>(POSTS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  const loaderRef = useRef<HTMLDivElement>(null);

  // Manual Refresh System
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setVisiblePosts([...POSTS].sort(() => Math.random() - 0.5));
    setIsRefreshing(false);
  }, []);

  // Infinite Scroll Logic
  const loadMorePosts = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    
    // Simulate API delay for "infinite" content
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const morePosts = POSTS.map(p => ({
      ...p,
      id: `${p.id}-more-${Date.now()}-${Math.random()}`
    }));
    
    setVisiblePosts(prev => [...prev, ...morePosts]);
    setIsLoadingMore(false);
    
    // For demo purposes, stop after 50 posts
    if (visiblePosts.length > 50) setHasMore(false);
  }, [isLoadingMore, hasMore, visiblePosts.length]);

  // Observer for Infinite Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          loadMorePosts();
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [loadMorePosts]);

  // Auto-Refresh Simulation (Background Sync)
  useEffect(() => {
    const interval = setInterval(() => {
      // Logic for background sync notifications could go here
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-neutral-50 min-h-screen">
      <CreatePostModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />
      
      <div className="balanced-container py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Navigation & Protocol */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-6 sticky top-28 h-fit">
            <div className="bg-white rounded-xl p-4 border shadow-sm space-y-2">
              <Button 
                variant={activeTab === 'feed' ? 'default' : 'ghost'} 
                onClick={() => setActiveTab('feed')}
                className="w-full justify-start gap-3 h-12 rounded-xl font-black uppercase text-[11px] tracking-widest transition-all"
              >
                <TrendingUp size={18} /> Community Feed
              </Button>
              <Link href="/studio/reels" className="block">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start gap-3 h-12 rounded-xl font-black uppercase text-[11px] tracking-widest text-muted-foreground hover:text-primary transition-all"
                >
                  <Clapperboard size={18} /> Studio Reels
                </Button>
              </Link>
              <Button 
                variant="ghost" 
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="w-full justify-start gap-3 h-12 rounded-xl font-black uppercase text-[11px] tracking-widest text-muted-foreground hover:text-primary transition-all"
              >
                <RefreshCw size={18} className={cn(isRefreshing && "animate-spin")} /> 
                {isRefreshing ? 'Syncing...' : 'Refresh Hub'}
              </Button>
            </div>

            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white">
              <div className="bg-primary/5 p-4 border-b flex items-center justify-between">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Top Creators</h3>
                <Zap size={14} className="text-primary" fill="currentColor" />
              </div>
              <CardContent className="p-4 space-y-4">
                {Object.values(STUDIO_USERS).slice(0, 3).map((user) => (
                  <div key={user.id} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9 border border-primary/10 transition-transform group-hover:scale-105">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1">
                          <span className="text-[11px] font-black uppercase tracking-tight leading-none group-hover:text-primary transition-colors">{user.name}</span>
                          {user.isVerified && <CheckCircle2 size={10} className="text-blue-500 fill-blue-500 text-white" />}
                        </div>
                        <span className="text-[9px] font-bold text-muted-foreground">Tech Specialist</span>
                      </div>
                    </div>
                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full text-primary bg-primary/5 hover:bg-primary hover:text-white transition-all">
                      <Plus size={14} strokeWidth={3} />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>

          {/* Main Feed Content */}
          <main className="col-span-1 lg:col-span-6 space-y-6">
            <StoryBar />

            {/* Create Post Widget */}
            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <CardContent className="p-4 md:p-6 space-y-4">
                <div className="flex gap-4">
                  <Avatar className="w-10 h-10 border shadow-sm shrink-0">
                    <AvatarImage src="https://picsum.photos/seed/me/100/100" />
                    <AvatarFallback>ME</AvatarFallback>
                  </Avatar>
                  <div className="flex-1" onClick={() => setIsCreateModalOpen(true)}>
                    <div className="h-12 bg-neutral-100 border-none rounded-xl px-6 flex items-center text-muted-foreground font-bold text-sm cursor-pointer hover:bg-neutral-200 transition-colors">
                      What's new in your tech setup?
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
                  <div className="flex items-center gap-1 md:gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsCreateModalOpen(true)} className="rounded-xl h-10 gap-2 text-primary font-black uppercase text-[9px] md:text-[10px] tracking-widest hover:bg-primary/5">
                      <Video size={16} /> Reel
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setIsCreateModalOpen(true)} className="rounded-xl h-10 gap-2 text-primary font-black uppercase text-[9px] md:text-[10px] tracking-widest hover:bg-primary/5">
                      <ImageIcon size={16} /> Photo
                    </Button>
                  </div>
                  <Button onClick={() => setIsCreateModalOpen(true)} className="rounded-xl px-6 font-black uppercase tracking-widest text-[10px] h-10 shadow-lg active:scale-95 transition-all">Post</Button>
                </div>
              </CardContent>
            </Card>

            {/* Posts Feed */}
            <div className="space-y-6">
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Infinite Scroll Loader */}
            <div ref={loaderRef} className="py-12 text-center">
               {isLoadingMore ? (
                 <div className="space-y-4">
                   <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
                   <p className="text-[10px] font-black uppercase text-primary tracking-[0.3em] animate-pulse">Synchronizing More Content...</p>
                 </div>
               ) : hasMore ? (
                 <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.3em]">End of Buffer Reached</p>
               ) : (
                 <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.3em]">You are all caught up</p>
               )}
            </div>
          </main>

          {/* Right Sidebar - Trending & Discovery */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-6 sticky top-28 h-fit">
            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white">
              <div className="bg-primary/5 p-4 border-b">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Trending Prototypes</h3>
              </div>
              <CardContent className="p-4 space-y-5">
                {[
                  { tag: '#SyncPrimeReview', posts: '2.4k posts', color: 'text-primary' },
                  { tag: '#M3MaxSpeed', posts: '1.2k posts', color: 'text-blue-500' },
                  { tag: '#GadgetHaul', posts: '850 posts', color: 'text-emerald-500' },
                  { tag: '#TechSetup2024', posts: '5.2k posts', color: 'text-orange-500' },
                ].map((trend, i) => (
                  <div key={i} className="flex flex-col cursor-pointer group">
                    <span className={cn("text-xs font-black group-hover:underline transition-all", trend.color)}>{trend.tag}</span>
                    <span className="text-[10px] text-muted-foreground font-bold">{trend.posts}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white">
              <div className="bg-primary/5 p-4 border-b">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Global Search</h3>
              </div>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                  <Input placeholder="Hardware, Creators, SKUs..." className="pl-10 h-10 rounded-xl bg-neutral-100 border-none text-[10px] font-bold uppercase tracking-tight" />
                </div>
              </CardContent>
            </Card>

            <div className="p-4 text-center space-y-4 opacity-40">
              <p className="text-[9px] font-black uppercase tracking-widest">ShopSync Studio v2.0</p>
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
                {['Privacy', 'Security', 'Creators', 'Hardware'].map(t => (
                  <span key={t} className="text-[8px] font-black uppercase cursor-pointer hover:text-primary transition-colors">{t}</span>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
}
