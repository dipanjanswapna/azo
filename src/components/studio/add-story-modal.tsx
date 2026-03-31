
"use client";

import { useState, useRef } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  Camera, 
  Video, 
  ImageIcon, 
  X,
  Zap,
  Globe,
  Upload
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddStoryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AddStoryModal({ open, onOpenChange }: AddStoryModalProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCreate = (type: string) => {
    toast({
      title: "Story Protocol Active!",
      description: `Creating a new ${type} story for your followers.`,
    });
    if (onOpenChange) onOpenChange(false);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[250]">
        <div className="bg-primary p-8 text-white text-center space-y-2">
          <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
            <Zap size={32} fill="currentColor" />
          </div>
          <DialogTitle className="text-2xl font-black uppercase tracking-tighter text-white">Share a Moment</DialogTitle>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Visible for 24 Hours</p>
        </div>

        <div className="p-8 grid gap-4">
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*,video/*"
            onChange={() => handleCreate('Upload')}
          />
          
          <Button 
            onClick={() => handleCreate('Camera')}
            className="h-16 rounded-2xl bg-neutral-900 hover:bg-black text-white gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-transform active:scale-95"
          >
            <Camera size={24} className="text-primary" /> Camera Source
          </Button>
          
          <Button 
            variant="outline"
            onClick={triggerUpload}
            className="h-16 rounded-2xl border-2 border-primary/20 hover:bg-primary/5 text-primary gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-transform active:scale-95"
          >
            <Upload size={24} /> Upload Media
          </Button>

          <Button 
            variant="outline"
            onClick={() => handleCreate('Live')}
            className="h-16 rounded-2xl border-2 border-primary/20 hover:bg-primary/5 text-primary gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-transform active:scale-95"
          >
            <Video size={24} /> Start Live Stream
          </Button>

          <div className="pt-4 flex items-center justify-center gap-2 text-muted-foreground opacity-60">
            <Globe size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">Public Community Stream</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
