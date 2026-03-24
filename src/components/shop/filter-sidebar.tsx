
"use client";

import { useState } from 'react';
import { ChevronDown, Filter, X } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
}

export function FilterSidebar({ onClose, className }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState([0, 2000]);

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
        <h2 className="text-lg font-black uppercase tracking-tighter flex items-center gap-2">
          <Filter size={18} className="text-primary" /> Filter Options
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
          <X size={20} />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-0 space-y-6">
        <Accordion type="multiple" defaultValue={['Mother Category', 'Price Range']} className="w-full">
          {sections.map((section) => (
            <AccordionItem key={section.title} value={section.title} className="border-b last:border-none py-1">
              <AccordionTrigger className="hover:no-underline hover:text-primary py-3">
                <span className="text-xs font-black uppercase tracking-widest">{section.title}</span>
              </AccordionTrigger>
              <AccordionContent className="space-y-3 pt-2">
                {section.items.map((item) => (
                  <div key={item} className="flex items-center space-x-3 group">
                    <Checkbox id={`${section.title}-${item}`} className="border-primary/20 data-[state=checked]:bg-primary" />
                    <label 
                      htmlFor={`${section.title}-${item}`} 
                      className="text-xs font-bold leading-none cursor-pointer group-hover:text-primary transition-colors text-muted-foreground"
                    >
                      {item}
                    </label>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}

          {/* Price Range Slider */}
          <AccordionItem value="Price Range" className="border-none py-1">
            <AccordionTrigger className="hover:no-underline hover:text-primary py-3">
              <span className="text-xs font-black uppercase tracking-widest">Price Range</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-6 pt-6 px-1">
              <Slider 
                defaultValue={[0, 2000]} 
                max={5000} 
                step={50} 
                onValueChange={setPriceRange}
                className="text-primary"
              />
              <div className="flex items-center justify-between">
                <div className="bg-primary/5 border px-3 py-1.5 rounded-lg text-[10px] font-black">
                  ${priceRange[0]}
                </div>
                <div className="bg-primary/5 border px-3 py-1.5 rounded-lg text-[10px] font-black">
                  ${priceRange[1]}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>

      {/* Action Buttons */}
      <div className="p-4 border-t md:border-none md:pt-6 space-y-2 mt-auto md:mt-0">
        <Button className="w-full bg-primary hover:bg-primary/90 text-white font-black rounded-full h-11 uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20">
          Apply Filters
        </Button>
        <Button variant="outline" className="w-full border-primary/20 text-primary font-black rounded-full h-11 uppercase tracking-widest text-[10px]">
          Reset All
        </Button>
      </div>
    </div>
  );
}
