
"use client";

import { useState, useEffect } from 'react';
import { Filter, X, RotateCcw, Lock } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

export interface FilterState {
  priceRange: number[];
  categories: Record<string, string[]>;
}

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
  onFilterChange?: (filters: FilterState) => void;
  initialFilters?: FilterState;
}

export function FilterSidebar({ onClose, className, onFilterChange, initialFilters }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState(initialFilters?.priceRange || [0, 5000]);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>(initialFilters?.categories || {});

  // Sync internal state with external props (for URL sync)
  useEffect(() => {
    if (initialFilters) {
      setPriceRange(initialFilters.priceRange);
      setSelectedFilters(initialFilters.categories);
    }
  }, [initialFilters]);

  // Auto-apply filters when local state changes
  useEffect(() => {
    if (onFilterChange) {
      onFilterChange({ priceRange, categories: selectedFilters });
    }
  }, [priceRange, selectedFilters, onFilterChange]);

  const handleCheckboxChange = (section: string, item: string) => {
    setSelectedFilters(prev => {
      const current = prev[section] || [];
      const isRemoving = current.includes(item);
      const updated = isRemoving
        ? current.filter(i => i !== item)
        : [...current, item];
      
      const nextFilters = { ...prev, [section]: updated };

      // Hierarchical clearing logic: Reset children if parent is cleared
      if (section === 'Mother Category' && updated.length === 0) {
        delete nextFilters['Categories'];
        delete nextFilters['Sub Category'];
      }
      if (section === 'Categories' && updated.length === 0) {
        delete nextFilters['Sub Category'];
      }

      return nextFilters;
    });
  };

  const handleReset = () => {
    setPriceRange([0, 5000]);
    setSelectedFilters({});
  };

  const sections = [
    { 
      title: 'Mother Category', 
      items: ['Electronics', 'Computing', 'Office', 'Gadget'],
      id: 'mother'
    },
    { 
      title: 'Categories', 
      items: ['Audio', 'Wearables', 'Laptop', 'Monitor', 'Gaming'],
      id: 'category',
      dependsOn: 'Mother Category'
    },
    { 
      title: 'Sub Category', 
      items: ['Over-Ear', 'Ultrabook', 'Smartwatch', '4K Display', 'Mechanical'],
      id: 'sub',
      dependsOn: 'Categories'
    },
    { title: 'Brand', items: ['Sony', 'Samsung', 'Apple', 'LG', 'Logitech', 'Razer'], id: 'brand' },
    { title: 'Color', items: ['Black', 'Silver', 'White', 'Space Gray', 'Rose Gold'], id: 'color' }
  ];

  const hasAnyFilter = Object.values(selectedFilters).some(arr => arr.length > 0) || priceRange[0] !== 0 || priceRange[1] !== 5000;

  return (
    <div className={cn("flex flex-col h-full bg-white rounded-2xl border shadow-sm overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-neutral-50/50">
        <h2 className="text-sm font-black uppercase tracking-widest flex items-center gap-2 text-primary">
          <Filter size={16} /> Filter Central
        </h2>
        <div className="flex items-center gap-1">
          {onClose && (
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 md:hidden">
              <X size={18} />
            </Button>
          )}
        </div>
      </div>

      {/* Content Area with Internal Scroll Area */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          <Accordion type="multiple" defaultValue={['Mother Category', 'Price Range', 'Brand']} className="w-full">
            {sections.map((section) => {
              const isLocked = section.dependsOn ? !(selectedFilters[section.dependsOn]?.length > 0) : false;
              const hasSelection = (selectedFilters[section.title]?.length || 0) > 0;

              return (
                <AccordionItem key={section.title} value={section.title} className="border-b last:border-none py-1">
                  <AccordionTrigger className={cn(
                    "hover:no-underline py-2 transition-all",
                    isLocked ? "opacity-30 cursor-not-allowed pointer-events-none" : "hover:text-primary"
                  )}>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">{section.title}</span>
                      {isLocked && <Lock size={10} className="text-muted-foreground" />}
                      {hasSelection && (
                        <Badge className="h-4 px-1.5 text-[8px] bg-primary text-white rounded-full border-none font-black">
                          {selectedFilters[section.title].length}
                        </Badge>
                      )}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="space-y-3 pt-2">
                    {isLocked ? (
                      <div className="bg-neutral-50 p-3 rounded-xl border border-dashed text-center">
                        <p className="text-[9px] font-black uppercase tracking-tight text-muted-foreground leading-tight">
                          Select {section.dependsOn} <br /> to Unlock
                        </p>
                      </div>
                    ) : (
                      <div className="grid gap-2">
                        {section.items.map((item) => (
                          <div key={item} className="flex items-center space-x-2.5 group cursor-pointer" onClick={() => handleCheckboxChange(section.title, item)}>
                            <Checkbox 
                              id={`${section.title}-${item}`} 
                              className="h-4 w-4 border-primary/20 data-[state=checked]:bg-primary rounded-md"
                              checked={(selectedFilters[section.title] || []).includes(item)}
                              onCheckedChange={() => {}} // Click is handled by the parent div
                            />
                            <label className="text-[10px] font-bold leading-none cursor-pointer group-hover:text-primary transition-colors text-muted-foreground uppercase tracking-tight">
                              {item}
                            </label>
                          </div>
                        ))}
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              );
            })}

            {/* Price Range Slider */}
            <AccordionItem value="Price Range" className="border-none py-1">
              <AccordionTrigger className="hover:no-underline hover:text-primary py-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Price Range</span>
              </AccordionTrigger>
              <AccordionContent className="space-y-5 pt-4 px-1">
                <Slider 
                  value={priceRange} 
                  max={5000} 
                  step={50} 
                  onValueChange={setPriceRange} 
                  className="py-2" 
                />
                <div className="flex items-center justify-between">
                  <div className="bg-neutral-50 border px-3 py-2 rounded-xl text-[10px] font-black text-primary">$ {priceRange[0]}</div>
                  <div className="bg-neutral-50 border px-3 py-2 rounded-xl text-[10px] font-black text-primary">$ {priceRange[1]}</div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="pt-4 border-t">
            <Button 
              variant="outline" 
              onClick={handleReset}
              disabled={!hasAnyFilter}
              className="w-full h-12 rounded-xl border-primary/20 text-primary font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-2 hover:bg-primary/5 active:scale-95 transition-all disabled:opacity-30"
            >
              <RotateCcw size={14} /> Reset All Filters
            </Button>
          </div>
        </div>
      </ScrollArea>

      {/* Card Footer */}
      <div className="p-3 bg-neutral-50 border-t text-center">
        <p className="text-[8px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-60">
          Syncing filters in real-time
        </p>
      </div>
    </div>
  );
}
