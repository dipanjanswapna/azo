
"use client";

import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  ChevronRight, 
  Search, 
  LayoutGrid, 
  Zap, 
  MoreVertical,
  Edit2,
  Image as ImageIcon,
  Upload,
  Camera,
  Trash2,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { CATEGORIES } from '@/app/lib/categories';
import { useToast } from '@/hooks/use-toast';

export default function CategoriesCMS() {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedMother, setSelectedMother] = useState<string | null>(null);

  const handleImageUpload = () => {
    toast({
      title: "Visual Protocol Synchronized",
      description: "Mother category header image has been updated globally.",
    });
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-neutral-900">
            Mother <span className="text-blue-600">Nodes</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] ml-1">
            Global hierarchy and discovery grid manager
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="rounded-xl bg-blue-600 hover:bg-blue-700 h-12 px-8 font-black uppercase text-[10px] tracking-widest text-white shadow-lg">
            <Plus size={14} className="mr-2" /> Establish New Mother
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category Search & Filters */}
        <div className="lg:col-span-4 flex items-center gap-4 bg-white p-4 rounded-2xl border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <Input placeholder="Search Mother Categories, Slugs, or Hierarchy Nodes..." className="pl-12 h-12 rounded-xl border-neutral-100 bg-neutral-50/50 font-bold text-xs uppercase tracking-tight" />
          </div>
          <Button variant="outline" className="rounded-xl border-neutral-200 h-12 px-6 font-black uppercase text-[10px] tracking-widest hidden md:flex">
            Hierarchy Protocol
          </Button>
        </div>

        {/* Categories Grid */}
        {CATEGORIES.map((cat, i) => (
          <Card key={cat.id} className="border-none shadow-sm rounded-3xl overflow-hidden bg-white group hover:shadow-xl transition-all border-2 border-transparent hover:border-blue-100">
            <div className="h-40 bg-neutral-100 relative overflow-hidden">
              <img src={cat.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={cat.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              <div className="absolute top-4 right-4 flex gap-2">
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
                <Button 
                  variant="secondary" 
                  size="icon" 
                  onClick={() => fileInputRef.current?.click()}
                  className="h-9 w-9 rounded-xl bg-white/80 backdrop-blur-md shadow-lg border-none text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
                >
                  <Camera size={16} />
                </Button>
                <Button variant="secondary" size="icon" className="h-9 w-9 rounded-xl bg-white/80 backdrop-blur-md shadow-lg border-none">
                  <Edit2 size={14} className="text-neutral-600" />
                </Button>
              </div>
              <div className="absolute top-4 left-4">
                <Badge className="bg-blue-600 text-white font-black text-[8px] uppercase tracking-widest border-none">Active Node</Badge>
              </div>
            </div>
            <CardContent className="p-6 relative -mt-6">
              <div className="bg-white rounded-2xl shadow-xl p-4 border border-blue-50 mb-4 inline-block group-hover:rotate-6 transition-transform">
                <LayoutGrid className="text-blue-600" size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-black uppercase tracking-tighter text-neutral-900">{cat.name}</h3>
                <p className="text-[10px] font-bold uppercase text-neutral-400 tracking-widest italic">Slug: /{cat.slug}</p>
              </div>
              
              <div className="mt-6 space-y-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Hierarchy Stats</p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-[8px] font-black uppercase border-neutral-100 text-neutral-500 rounded-lg">
                    {cat.categories.length} Categories
                  </Badge>
                  <Badge variant="outline" className="text-[8px] font-black uppercase border-neutral-100 text-neutral-500 rounded-lg">
                    {cat.categories.reduce((acc, curr) => acc + curr.subCategories.length, 0)} Sub-nodes
                  </Badge>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-neutral-50 pt-4">
                <Button variant="ghost" className="h-10 px-4 rounded-xl text-blue-600 font-black uppercase text-[10px] tracking-widest hover:bg-blue-50 w-full group/btn">
                  Edit Full Hierarchy <ArrowRight size={14} className="ml-2 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Card */}
        <Card className="border-4 border-dashed border-neutral-100 shadow-none rounded-3xl overflow-hidden bg-neutral-50/30 flex flex-col items-center justify-center p-8 cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-all group min-h-[300px]">
          <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Plus className="text-blue-600" size={40} strokeWidth={3} />
          </div>
          <div className="text-center space-y-2">
            <p className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-400 group-hover:text-blue-600 transition-colors">
              Initialize New <br /> Mother Node
            </p>
            <p className="text-[8px] font-bold text-neutral-300 uppercase">System Root Required</p>
          </div>
        </Card>
      </div>

      {/* Global Category Settings */}
      <Card className="border-none shadow-xl rounded-3xl overflow-hidden bg-white mt-12 border-t-4 border-t-indigo-600">
        <CardHeader className="bg-neutral-50/50 border-b p-8 flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-black uppercase tracking-[0.2em] text-indigo-600 flex items-center gap-3">
              <Layers size={20} /> Discovery Protocol Logic
            </CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-tight text-muted-foreground">Configure global storefront categorization behavior</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Deep Linking Protocol", value: "Enabled (SEO Optimized)" },
              { label: "Hierarchy Depth", value: "3 Levels (Standard)" },
              { label: "Mega Menu Logic", value: "Hover Trigger (Active)" },
            ].map((s, i) => (
              <div key={i} className="space-y-3">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">{s.label}</label>
                <div className="h-14 w-full bg-neutral-50 border-2 border-neutral-100 rounded-2xl px-5 flex items-center justify-between group cursor-pointer hover:border-indigo-200 hover:bg-white transition-all">
                  <span className="text-[11px] font-black uppercase text-neutral-800 tracking-tight">{s.value}</span>
                  <ChevronRight size={16} className="text-neutral-300" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
