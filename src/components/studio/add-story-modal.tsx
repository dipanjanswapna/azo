
"use client";

import { useState, useRef, useEffect } from 'react';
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
  Upload,
  ArrowLeft,
  Check,
  RotateCcw
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface AddStoryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AddStoryModal({ open, onOpenChange }: AddStoryModalProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [step, setStep] = useState<'selection' | 'preview'>('selection');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      const isVideo = file.type.startsWith('video/');
      setMediaType(isVideo ? 'video' : 'image');
      setPreviewUrl(URL.createObjectURL(file));
      setStep('preview');
    }
  };

  const handleUpload = () => {
    toast({
      title: "Story Live!",
      description: "Your story is now visible to the community for 24 hours.",
    });
    closeAndReset();
  };

  const closeAndReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setMediaType(null);
    setStep('selection');
    if (onOpenChange) onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && closeAndReset()}>
      <DialogContent className="sm:max-w-[400px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[250]">
        {step === 'selection' ? (
          <>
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
                onChange={handleFileChange}
              />
              
              <Button 
                onClick={() => fileInputRef.current?.click()}
                className="h-16 rounded-2xl bg-neutral-900 hover:bg-black text-white gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-transform active:scale-95"
              >
                <Camera size={24} className="text-primary" /> Camera Source
              </Button>
              
              <Button 
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="h-16 rounded-2xl border-2 border-primary/20 hover:bg-primary/5 text-primary gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-transform active:scale-95"
              >
                <Upload size={24} /> Upload Media
              </Button>

              <Button 
                variant="outline"
                onClick={() => toast({ title: "Live Streaming", description: "This feature is currently in beta." })}
                className="h-16 rounded-2xl border-2 border-primary/20 hover:bg-primary/5 text-primary gap-4 font-black uppercase tracking-widest text-xs justify-start px-8 transition-transform active:scale-95"
              >
                <Video size={24} /> Start Live Stream
              </Button>

              <div className="pt-4 flex items-center justify-center gap-2 text-muted-foreground opacity-60">
                <Globe size={14} />
                <span className="text-[9px] font-black uppercase tracking-widest">Public Community Stream</span>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col h-[80vh] bg-black relative">
            {/* Story Review Header */}
            <div className="absolute top-0 left-0 right-0 p-4 z-20 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent">
              <Button variant="ghost" size="icon" onClick={() => setStep('selection')} className="text-white hover:bg-white/10 rounded-full">
                <ArrowLeft size={24} />
              </Button>
              <div className="bg-primary px-4 py-1 rounded-full">
                <span className="text-[10px] font-black uppercase text-white tracking-widest">Review Story</span>
              </div>
              <div className="w-10" />
            </div>

            {/* Media Canvas */}
            <div className="flex-1 flex items-center justify-center overflow-hidden">
              {mediaType === 'image' ? (
                <img src={previewUrl!} alt="Preview" className="max-h-full w-full object-contain" />
              ) : (
                <video src={previewUrl!} className="max-h-full w-full object-contain" autoPlay muted loop />
              )}
            </div>

            {/* Floating Actions */}
            <div className="p-6 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 left-0 right-0 flex gap-4">
              <Button 
                variant="outline" 
                onClick={() => setStep('selection')}
                className="flex-1 h-14 bg-white/10 border-white/20 text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white/20"
              >
                <RotateCcw size={18} className="mr-2" /> Retake
              </Button>
              <Button 
                onClick={handleUpload}
                className="flex-[2] h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95"
              >
                <Check size={18} className="mr-2" /> Share to Story
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
