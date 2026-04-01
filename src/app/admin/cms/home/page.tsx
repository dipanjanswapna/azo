
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Home, 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  RefreshCw, 
  Save, 
  Eye, 
  Layout, 
  Zap,
  Sparkles,
  ArrowRight,
  Activity,
  Layers
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function HomeCMS() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Home Layout Synchronized",
        description: "Public storefront content has been updated globally.",
      });
    }, 1500);
  };

  const banners = [
    { id: 1, name: "Flash Sale Protocol", image: "https://picsum.photos/seed/banner1/1200/450", status: "Active" },
    { id: 2, name: "New Arrival Stream", image: "https://picsum.photos/seed/banner2/1200/450", status: "Scheduled" },
    { id: 3, name: "Premium Lifestyle", image: "https://picsum.photos/seed/banner3/1200/450", status: "Active" },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-neutral-900">
            Home <span className="text-pink-600">CMS</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] ml-1">
            Storefront visual interface manager
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl border-neutral-200 h-12 px-6 font-black uppercase text-[10px] tracking-widest bg-white">
            <Eye size={14} className="mr-2" /> Live Preview
          </Button>
          <Button onClick={handleSave} disabled={loading} className="rounded-xl bg-pink-600 hover:bg-pink-700 h-12 px-8 font-black uppercase text-[10px] tracking-widest text-white shadow-lg">
            {loading ? <RefreshCw className="animate-spin mr-2" size={14} /> : <Save size={14} className="mr-2" />}
            Sync Storefront
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Banner Management */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm rounded-xl overflow-hidden bg-white">
            <CardHeader className="bg-neutral-50/50 border-b p-6 flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="text-sm font-black uppercase tracking-widest text-pink-600 flex items-center gap-2">
                  <ImageIcon size={16} /> Hero Carousel Stream
                </CardTitle>
                <CardDescription className="text-[9px] font-bold uppercase tracking-tight">Manage global campaign banners</CardDescription>
              </div>
              <Button size="sm" className="bg-pink-600 rounded-xl h-10 font-black uppercase text-[9px] tracking-widest">
                <Plus size={14} className="mr-2" /> Add Banner
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-neutral-100">
                {banners.map((banner) => (
                  <div key={banner.id} className="p-6 flex flex-col md:flex-row gap-6 hover:bg-neutral-50/50 transition-colors">
                    <div className="w-full md:w-48 aspect-video rounded-xl overflow-hidden border-2 border-neutral-100 shrink-0 shadow-sm">
                      <img src={banner.image} className="w-full h-full object-cover" alt={banner.name} />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Badge className={cn("text-[8px] font-black uppercase tracking-widest", banner.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600')}>
                            {banner.status}
                          </Badge>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-pink-600 rounded-xl">
                              <RefreshCw size={14} />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-400 hover:text-red-600 rounded-xl">
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </div>
                        <h4 className="text-sm font-black uppercase tracking-tight text-neutral-800">{banner.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-neutral-400">
                          <Layout size={12} /> Target: /shop/flashsell
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Section Visibility */}
          <Card className="border-none shadow-sm rounded-xl overflow-hidden bg-white">
            <CardHeader className="bg-neutral-50/50 border-b p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-blue-600 flex items-center gap-2">
                <Layers size={16} /> Component Logic
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: "Flash Sale Section", desc: "Live countdown deals", icon: Zap, color: "text-orange-500" },
                  { label: "AI Recommendations", desc: "For You smart logic", icon: Sparkles, color: "text-pink-600" },
                  { label: "Mother Category Grid", icon: Layers, color: "text-blue-600" },
                  { label: "Brand Showcase", icon: Activity, color: "text-emerald-600" },
                ].map((s, i) => (
                  <div key={i} className="p-4 bg-neutral-50 rounded-xl border border-neutral-100 flex items-center justify-between group hover:border-blue-200 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={cn("p-2 rounded-xl bg-white shadow-sm", s.color)}>
                        <s.icon size={18} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-tight">{s.label}</p>
                        <p className="text-[8px] font-bold text-neutral-400 uppercase">{s.desc || "Standard Stream"}</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm rounded-xl overflow-hidden bg-white">
            <CardHeader className="bg-neutral-50/50 border-b p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-neutral-900 flex items-center gap-2">
                <Save size={16} /> Layout Protocol
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Storefront Title</label>
                <Input defaultValue="ShopSync v2.0 | Simple & Accessible" className="h-12 rounded-xl font-bold text-xs" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">Meta Description</label>
                <textarea className="w-full min-h-[100px] bg-neutral-50 border border-neutral-200 rounded-xl p-4 text-xs font-medium focus:ring-2 focus:ring-pink-600 outline-none" defaultValue="The premium tech marketplace for everyone, everywhere." />
              </div>
              <Button className="w-full h-14 bg-neutral-900 text-white hover:bg-black rounded-xl font-black uppercase tracking-widest text-[10px]">
                Update Meta Stream
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-pink-600 rounded-xl p-6 text-white relative overflow-hidden group shadow-xl shadow-pink-600/20">
            <div className="relative z-10 space-y-4">
              <h3 className="text-xl font-black uppercase tracking-tighter">Live Monitor</h3>
              <p className="text-[10px] font-bold opacity-80 leading-relaxed uppercase tracking-widest">Storefront sync is active. 1,240 users are currently viewing the live layout.</p>
              <Button className="w-full bg-white text-pink-600 hover:bg-pink-50 rounded-xl font-black uppercase text-[10px] tracking-widest h-12 transition-all active:scale-95">
                View Heatmap <ArrowRight size={14} className="ml-2" />
              </Button>
            </div>
            <Activity size={140} className="absolute -bottom-8 -right-8 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-1000" />
          </Card>
        </div>
      </div>
    </div>
  );
}
