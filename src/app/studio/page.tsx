
"use client";

import { useState } from 'react';
import { StoryBar } from '@/components/studio/story-bar';
import { PostCard } from '@/components/studio/post-card';
import { POSTS, STUDIO_USERS } from '@/app/lib/studio-data';
import { Button } from '@/components/ui/button';
import { 
  Video, 
  Image as ImageIcon, 
  MapPin, 
  TrendingUp, 
  Clapperboard,
  Search,
  Bell,
  Plus
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { CreatePostModal } from '@/components/studio/create-post-modal';
import Link from 'next/link';

export default function StudioPage() {
  const [activeTab, setActiveTab] = useState<'feed' | 'reels'>('feed');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="bg-neutral-50 min-h-screen">
      <CreatePostModal open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen} />
      
      <div className="balanced-container py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Sidebar - Navigation (Visible on Large Screens) */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-6 sticky top-28 h-fit">
            <div className="bg-white rounded-xl p-4 border shadow-sm space-y-2">
              <Button 
                variant={activeTab === 'feed' ? 'default' : 'ghost'} 
                onClick={() => setActiveTab('feed')}
                className="w-full justify-start gap-3 h-12 rounded-xl font-black uppercase text-[11px] tracking-widest"
              >
                <TrendingUp size={18} /> Community Feed
              </Button>
              <Link href="/studio/reels" className="block">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start gap-3 h-12 rounded-xl font-black uppercase text-[11px] tracking-widest text-muted-foreground hover:text-primary"
                >
                  <Clapperboard size={18} /> Studio Reels
                </Button>
              </Link>
              <Button variant="ghost" className="w-full justify-start gap-3 h-12 rounded-xl font-black uppercase text-[11px] tracking-widest text-muted-foreground hover:text-primary">
                <Bell size={18} /> Notifications
              </Button>
            </div>

            <Card className="rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-primary/5 p-4 border-b">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Top Creators</h3>
              </div>
              <CardContent className="p-4 space-y-4">
                {Object.values(STUDIO_USERS).slice(0, 3).map((user) => (
                  <div key={user.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-9 h-9 border border-primary/10">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="text-[11px] font-black uppercase tracking-tight leading-none">{user.name}</span>
                        <span className="text-[9px] font-bold text-muted-foreground">Expert Creator</span>
                      </div>
                    </div>
                    <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full text-primary bg-primary/5">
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
            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white mb-8">
              <CardContent className="p-4 md:p-6 space-y-4">
                <div className="flex gap-4">
                  <Avatar className="w-10 h-10 border shadow-sm">
                    <AvatarImage src="https://picsum.photos/seed/me/100/100" />
                    <AvatarFallback>ME</AvatarFallback>
                  </Avatar>
                  <div className="flex-1" onClick={() => setIsCreateModalOpen(true)}>
                    <Input 
                      placeholder="What's new in your tech setup?" 
                      readOnly
                      className="h-12 bg-neutral-100 border-none rounded-xl px-6 font-bold text-sm cursor-pointer hover:bg-neutral-200 transition-colors"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-100 pt-4">
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setIsCreateModalOpen(true)} className="rounded-xl h-10 gap-2 text-primary font-black uppercase text-[10px] tracking-widest">
                      <Video size={16} /> Reel
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setIsCreateModalOpen(true)} className="rounded-xl h-10 gap-2 text-primary font-black uppercase text-[10px] tracking-widest">
                      <ImageIcon size={16} /> Photo
                    </Button>
                  </div>
                  <Button onClick={() => setIsCreateModalOpen(true)} className="rounded-xl px-6 font-black uppercase tracking-widest text-[10px] h-10 shadow-lg">Post</Button>
                </div>
              </CardContent>
            </Card>

            {/* Posts Feed */}
            <div className="space-y-6">
              {POSTS.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Infinite Scroll Loader Placeholder */}
            <div className="py-10 text-center">
               <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-2" />
               <p className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.3em]">Syncing Feed...</p>
            </div>
          </main>

          {/* Right Sidebar - Trends & Suggestions (Visible on Large Screens) */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-6 sticky top-28 h-fit">
            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white">
              <div className="bg-primary/5 p-4 border-b">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Trending Now</h3>
              </div>
              <CardContent className="p-4 space-y-4">
                {[
                  { tag: '#SyncPrimeReview', posts: '2.4k posts' },
                  { tag: '#M3MaxSpeed', posts: '1.2k posts' },
                  { tag: '#GadgetHaul', posts: '850 posts' },
                  { tag: '#TechSetup2024', posts: '5.2k posts' },
                ].map((trend, i) => (
                  <div key={i} className="flex flex-col cursor-pointer group">
                    <span className="text-xs font-black group-hover:text-primary transition-colors">{trend.tag}</span>
                    <span className="text-[10px] text-muted-foreground font-bold">{trend.posts}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-xl border shadow-sm overflow-hidden bg-white">
              <div className="bg-primary/5 p-4 border-b">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Discovery Search</h3>
              </div>
              <CardContent className="p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                  <Input placeholder="Find creators..." className="pl-10 h-10 rounded-xl bg-neutral-100 border-none text-xs" />
                </div>
              </CardContent>
            </Card>

            <div className="p-4 text-center space-y-2 opacity-40">
              <p className="text-[9px] font-black uppercase tracking-widest">ShopSync Studio v1.0</p>
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
                {['Privacy', 'Terms', 'Help', 'Creators'].map(t => (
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
