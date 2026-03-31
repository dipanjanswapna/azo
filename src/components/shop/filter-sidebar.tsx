
"use client";

import { useState, useEffect } from 'react';
import { Filter, X, RotateCcw, Lock } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface FilterSidebarProps {
  onClose?: () => void;
  className?: string;
  onFilterChange?: (filters: any) => void;
}

export function FilterSidebar({ onClose, className, onFilterChange }: FilterSidebarProps) {
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});

  // Auto-apply filters when state changes
  useEffect(() => {
    if (onFilterChange) {
      onFilterChange({ priceRange, selectedFilters });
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

      // Hierarchical clearing logic
      if (section === 'Mother Category' && updated.length === 0) {
        // If no Mother Category is selected, clear its children
        delete nextFilters['Categories'];
        delete nextFilters['Sub Category'];
      }
      if (section === 'Categories' && updated.length === 0) {
        // If no Category is selected, clear its children
        delete nextFilters['Sub Category'];
      }

      return nextFilters;
    });
  };

  const handleReset = () => {
    setPriceRange([0, 2000]);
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
    { title: 'Color', items: ['Black', 'Silver', 'White', 'Space Gray', 'Rose Gold'], id: 'color' },
    { title: 'Discount Range', items: ['10% and above', '20% and above', '30% and above', '50% and above'], id: 'discount' }
  ];

  return (
    <div className={cn("flex flex-col h-full bg-white md:bg-transparent", className)}>
      <div className="flex items-center justify-between p-4 md:hidden border-b">
        <h2 className="text-lg font-black uppercase tracking-tighter flex items-center gap-2 text-primary">
          <Filter size={18} /> Filters
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
          <X size={20} />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-0 space-y-4 no-scrollbar">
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
          {sections.map((section) => {
            // Check if the current section is locked based on dependencies
            const isLocked = section.dependsOn ? !(selectedFilters[section.dependsOn]?.length > 0) : false;
            const hasSelection = selectedFilters[section.title]?.length > 0;

            return (
              <AccordionItem key={section.title} value={section.title} className="border-b last:border-none py-0.5">
                <AccordionTrigger className={cn(
                  "hover:no-underline py-2.5 transition-all",
                  isLocked ? "opacity-30 cursor-not-allowed pointer-events-none" : "hover:text-primary"
                )}>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest">{section.title}</span>
                    {isLocked && <Lock size={10} className="text-muted-foreground" />}
                    {hasSelection && (
                      <Badge className="h-4 px-1.5 text-[8px] bg-primary text-white rounded-full border-none font-black">
                        {selectedFilters[section.title].length}
                      </Badge>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-2.5 pt-1 px-1">
                  {isLocked ? (
                    <div className="bg-muted/30 p-3 rounded-xl border border-dashed text-center">
                      <p className="text-[9px] font-black uppercase tracking-tight text-muted-foreground leading-tight">
                        Select {section.dependsOn} <br /> to Unlock
                      </p>
                    </div>
                  ) : (
                    section.items.map((item) => (
                      <div key={item} className="flex items-center space-x-2.5 group">
                        <Checkbox 
                          id={`${section.title}-${item}`} 
                          className="h-4 w-4 border-primary/20 data-[state=checked]:bg-primary rounded-[4px]"
                          checked={(selectedFilters[section.title] || []).includes(item)}
                          onCheckedChange={() => handleCheckboxChange(section.title, item)}
                        />
                        <label htmlFor={`${section.title}-${item}`} className="text-[10px] font-bold leading-none cursor-pointer group-hover:text-primary transition-colors text-muted-foreground uppercase tracking-tight">
                          {item}
                        </label>
                      </div>
                    ))
                  )}
                </AccordionContent>
              </AccordionItem>
            );
          })}

          <AccordionItem value="Price Range" className="border-none py-0.5">
            <AccordionTrigger className="hover:no-underline hover:text-primary py-2.5">
              <span className="text-[10px] font-black uppercase tracking-widest">Price Range</span>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4 px-1">
              <Slider value={priceRange} max={5000} step={50} onValueChange={setPriceRange} />
              <div className="flex items-center justify-between text-[9px] font-black">
                <div className="bg-primary/5 border border-primary/10 px-3 py-1.5 rounded-xl text-primary">${priceRange[0]}</div>
                <div className="bg-primary/5 border border-primary/10 px-3 py-1.5 rounded-xl text-primary">${priceRange[1]}</div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
