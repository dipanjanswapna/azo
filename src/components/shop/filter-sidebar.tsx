"use client";

import { useState, useEffect } from 'react';
import { Filter, X, RotateCcw } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
  onFilterChange?: (filters: any) => void;
}

export function FilterSidebar({ onClose, className, onFilterChange }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});

  // Auto-apply logic: trigger callback whenever local state changes
  useEffect(() => {
    if (onFilterChange) {
      onFilterChange({ priceRange, selectedFilters });
    }
  }, [priceRange, selectedFilters, onFilterChange]);

  const handleCheckboxChange = (section: string, item: string) => {
    setSelectedFilters(prev => {
      const current = prev[section] || [];
      const updated = current.includes(item)
        ? current.filter(i => i !== item)
        : [...current, item];
      return { ...prev, [section]: updated };
    });
  };

  const handleReset = () => {
    setPriceRange([0, 2000]);
    setSelectedFilters({});
  };

  const sections = [
    {
      title: 'Mother Category',
      items: ['Electronics', 'Computing', 'Office', 'Gadget']
    },
    {
      title: 'Categories',
      items: ['Audio', 'Wearables', 'Laptop', 'Monitor', 'Gaming']
    },
    {
      title: 'Sub Category',
      items: ['Over-Ear', 'Ultrabook', 'Smartwatch', '4K Display', 'Mechanical']
    },
    {
      title: 'Brand',
      items: ['Sony', 'Samsung', 'Apple', 'LG', 'Logitech', 'Razer']
    },
    {
      title: 'Color',
      items: ['Black', 'Silver', 'White', 'Space Gray', 'Rose Gold']
    },
    {
      title: 'Discount Range',
      items: ['10% and above', '20% and above', '30% and above', '50% and above']
    }
  ];

  return (
    <div className={cn("flex flex-col h-full bg-white md:bg-transparent", className)}>
      {/* Mobile Header */}
      <div className="flex items-center justify-between p-4 md:hidden border-b">
        <h2 className="text-lg font-black uppercase tracking-tighter flex items-center gap-2 text-primary">
          <Filter size={18} /> Filters
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
          <X size={20} />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-0 space-y-4 no-scrollbar">
        {/* Reset All (Visible on Desktop) */}
        <div className="hidden md:flex justify-end mb-2">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleReset}
            className="text-[10px] font-black uppercase text-muted-foreground hover:text-primary gap-1"
          >
            <RotateCcw size={12} /> Reset
          </Button>
        </div>

        <Accordion type="multiple" defaultValue={['Mother Category', 'Price Range']} className="w-full">
          {sections.map((section) => (
            <AccordionItem key={section.title} value={section.title} className="border-b last:border-none py-0.5">
              <AccordionTrigger className="hover:no-underline hover:text-primary py-2.5">
                <span className="text-[10px] font-black uppercase tracking-widest">{section.title}</span>
              </AccordionTrigger>
              <AccordionContent className="space-y-2.5 pt-1">
                {section.items.map((item) => (
                  <div key={item} className="flex items-center space-x-2.5 group">
                    <Checkbox 
                      id={`${section.title}-${item}`} 
                      className="h-3.5 w-3.5 border-primary/20 data-[state=checked]:bg-primary"
                      checked={(selectedFilters[section.title] || []).includes(item)}
                      onCheckedChange={() => handleCheckboxChange(section.title, item)}
                    />
                    <label 
                      htmlFor={`${section.title}-${item}`} 
                      className="text-[10px] font-bold leading-none cursor-pointer group-hover:text-primary transition-colors text-muted-foreground"
                    >
                      {item}
                    </label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}

          {/* Price Range Slider */}
          <AccordionItem value="Price Range" className="border-none py-0.5">
            <AccordionTrigger className="hover:no-underline hover:text-primary py-2.5">
              <span className="text-[10px] font-black uppercase tracking-widest">Price Range</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4 px-1">
              <Slider 
                value={priceRange} 
                max={5000} 
                step={50} 
                onValueChange={setPriceRange}
                className="text-primary"
              />
              <div className="flex items-center justify-between">
                <div className="bg-primary/5 border px-2 py-1 rounded-lg text-[9px] font-black">
                  ${priceRange[0]}
                </div>
                <div className="bg-primary/5 border px-2 py-1 rounded-lg text-[9px] font-black">
                  ${priceRange[1]}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Mobile Only Reset Button */}
      <div className="p-4 border-t md:hidden">
        <Button 
          variant="outline" 
          onClick={handleReset}
          className="w-full border-primary/20 text-primary font-black rounded-full h-10 uppercase tracking-widest text-[10px]"
        >
          Reset All
        </Button>
      </div>
    </div>
  );
}
