
"use client";

import { useState } from 'react';
import { STORIES } from '@/app/lib/studio-data';
import { Plus } from 'lucide-react';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { AddStoryModal } from './add-story-modal';
import { StoryViewer } from './story-viewer';

export function StoryBar() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);

  return (
    <div className="bg-white rounded-xl border shadow-sm p-4 mb-6">
      <AddStoryModal open={isAddOpen} onOpenChange={setIsAddOpen} />
      
      {selectedStoryIndex !== null && (
        <StoryViewer 
          stories={STORIES} 
          initialIndex={selectedStoryIndex} 
          isOpen={selectedStoryIndex !== null} 
          onClose={() => setSelectedStoryIndex(null)} 
        />
      )}
      
      <ScrollArea className="w-full">
        <div className="flex gap-4 pb-2">
          {/* Create Story */}
          <div 
            onClick={() => setIsAddOpen(true)}
            className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
          >
            <div className="relative w-16 h-16 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center bg-primary/5 transition-colors group-hover:bg-primary/10">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white shadow-lg">
                <Plus size={24} />
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter">Your Story</span>
          </div>

          {/* User Stories */}
          {STORIES.map((story, index) => (
            <div 
              key={story.id} 
              onClick={() => setSelectedStoryIndex(index)}
              className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
            >
              <div className={cn(
                "w-16 h-16 rounded-full p-0.5 border-2 transition-transform group-hover:scale-105",
                story.viewed ? "border-muted" : "border-primary"
              )}>
                <Avatar className="w-full h-full border-2 border-white">
                  <AvatarImage src={story.user.avatar} />
                  <AvatarFallback className="text-[10px] font-black uppercase">{story.user.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
              </div>
              <span className="text-[10px] font-black uppercase tracking-tighter truncate w-16 text-center">
                {story.user.name.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="invisible" />
      </ScrollArea>
    </div>
  );
}
