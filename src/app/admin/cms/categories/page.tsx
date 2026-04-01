
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Layers, 
  Plus, 
  ChevronRight, 
  Search, 
  LayoutGrid, 
  Zap, 
  Smartphone, 
  Music,
  Monitor,
  Cpu,
  MoreVertical,
  Edit2,
  Image as ImageIcon
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function CategoriesCMS() {
  const categories = [
    { name: "Audio", slug: "audio", items: 45, icon: Music, color: "text-pink-600", bg: "bg-pink-50" },
    { name: "Wearables", slug: "wearables", items: 28, icon: Zap, color: "text-orange-600", bg: "bg-orange-50" },
    { name: "Laptops", slug: "laptop", items: 112, icon: Cpu, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Displays", slug: "monitor", items: 34, icon: Monitor, color: "text-indigo-600", bg: "bg-indigo-50" },
    { name: "Gadgets", slug: "gadget", items: 89, icon: Smartphone, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-neutral-900">
            Category <span className="text-blue-600">Hub</span>
          </h1>
          <p className="text-[10px] font-black uppercase text-neutral-400 tracking-[0.3em] ml-1">
            Mother category landing and discovery manager
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="rounded-xl bg-blue-600 hover:bg-blue-700 h-12 px-8 font-black uppercase text-[10px] tracking-widest text-white shadow-lg">
            <Plus size={14} className="mr-2" /> Create Mother Category
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Category Search & Filters */}
        <div className="lg:col-span-4 flex items-center gap-4 bg-white p-4 rounded-2xl border shadow-sm">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
            <Input placeholder="Search Mother Categories, Slugs, or SKUs..." className="pl-12 h-12 rounded-xl border-neutral-100 bg-neutral-50/50 font-bold text-xs uppercase tracking-tight" />
          </div>
          <Button variant="outline" className="rounded-xl border-neutral-200 h-12 px-6 font-black uppercase text-[10px] tracking-widest hidden md:flex">
            Filter System
          </Button>
        </div>

        {/* Categories Grid */}
        {categories.map((cat, i) => (
          <Card key={i} className="border-none shadow-sm rounded-2xl overflow-hidden bg-white group hover:shadow-md transition-all">
            <div className="h-32 bg-neutral-100 relative overflow-hidden">
              <img src={`https://picsum.photos/seed/${cat.slug}/400/200`} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" alt={cat.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              <div className="absolute top-4 right-4">
                <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full bg-white/80 backdrop-blur-md shadow-sm border-none">
                  <Edit2 size={12} className="text-blue-600" />
                </Button>
              </div>
            </div>
            <CardContent className="p-6 relative -mt-8">
              <div className={cn("w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center mb-4 transition-transform group-hover:rotate-12", cat.bg)}>
                <cat.icon className={cat.color} size={28} />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black uppercase tracking-tighter text-neutral-900">{cat.name}</h3>
                <p className="text-[10px] font-black uppercase text-neutral-400 tracking-widest">Slug: /{cat.slug}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-neutral-50 pt-4">
                <Badge variant="outline" className="text-[8px] font-black uppercase border-neutral-100 text-neutral-500">
                  {cat.items} Products
                </Badge>
                <Button variant="ghost" className="h-8 px-3 rounded-lg text-blue-600 font-black uppercase text-[9px] tracking-widest hover:bg-blue-50">
                  Manage Hub <ChevronRight size={12} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Card */}
        <Card className="border-2 border-dashed border-neutral-200 shadow-none rounded-2xl overflow-hidden bg-neutral-50/50 flex flex-col items-center justify-center p-8 cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-all group">
          <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus className="text-blue-600" size={32} />
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-blue-600 transition-colors text-center">
            Establish New <br /> Mother Node
          </p>
        </Card>
      </div>

      {/* Global Category Settings */}
      <Card className="border-none shadow-sm rounded-2xl overflow-hidden bg-white mt-12">
        <CardHeader className="bg-neutral-50/50 border-b p-6 flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-indigo-600 flex items-center gap-2">
              <LayoutGrid size={16} /> Discovery Grid Logic
            </CardTitle>
            <CardDescription className="text-[9px] font-bold uppercase tracking-tight">Configure "Categories To Bag" landing behavior</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Items Per Row", type: "Select", value: "5 (Recommended)" },
              { label: "Discovery Protocol", type: "Select", value: "Randomize Sub-cats" },
              { label: "Landing Hero Style", type: "Select", value: "Dynamic Gradient" },
            ].map((s, i) => (
              <div key={i} className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400 ml-1">{s.label}</label>
                <div className="h-12 w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 flex items-center justify-between group cursor-pointer hover:border-indigo-200 transition-all">
                  <span className="text-[10px] font-black uppercase text-neutral-800">{s.value}</span>
                  <ChevronRight size={14} className="text-neutral-300" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
