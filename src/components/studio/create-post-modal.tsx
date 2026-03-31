
"use client";

import { useState, useRef } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PRODUCTS, Product } from '@/app/lib/products';
import { 
  Video, 
  ImageIcon, 
  Search, 
  X, 
  MapPin, 
  Users,
  Upload,
  Plus
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface CreatePostModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function CreatePostModal({ trigger, open, onOpenChange }: CreatePostModalProps) {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [content, setContent] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const productSuggestions = searchQuery.trim().length > 0
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4)
    : [];

  const handlePost = () => {
    toast({
      title: "Post Protocol Initiated!",
      description: "Your tech story is being synced with the community.",
    });
    if (onOpenChange) onOpenChange(false);
    setContent('');
    setSelectedProduct(null);
    setMediaType(null);
  };

  const handleFileSelect = (type: 'image' | 'video') => {
    setMediaType(type);
    toast({
      title: `${type === 'image' ? 'Photo' : 'Reel'} Attached`,
      description: "Media has been staged for synchronization.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[500px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[250]">
        <DialogHeader className="p-6 border-b bg-primary/5">
          <DialogTitle className="text-center font-black uppercase tracking-tighter text-primary">Create Community Post</DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[80vh]">
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-10 h-10 border shadow-sm">
                <AvatarImage src="https://picsum.photos/seed/me/100/100" />
                <AvatarFallback>ME</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-black uppercase tracking-tight">John Doe</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="flex items-center gap-1 bg-neutral-100 px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                    <Users size={10} /> Public
                  </div>
                  <div className="flex items-center gap-1 bg-neutral-100 px-2 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                    <MapPin size={10} /> Tech Hub
                  </div>
                </div>
              </div>
            </div>

            <Textarea 
              placeholder="What's happening in your setup today? Mention hardware, SKUs, or performance notes..." 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[120px] bg-neutral-50 border-none rounded-xl p-4 text-base focus-visible:ring-primary shadow-inner resize-none"
            />

            {/* Media Staging */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <input type="file" ref={imageInputRef} className="hidden" accept="image/*" onChange={() => handleFileSelect('image')} />
              <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={() => handleFileSelect('video')} />
              
              <Button 
                variant="outline" 
                onClick={() => imageInputRef.current?.click()}
                className={cn(
                  "rounded-xl h-16 gap-3 border-2 transition-all font-black uppercase text-[10px] tracking-widest",
                  mediaType === 'image' ? "border-primary bg-primary/5 text-primary" : "border-primary/20 text-primary"
                )}
              >
                <ImageIcon size={20} /> Add Photo
              </Button>
              <Button 
                variant="outline" 
                onClick={() => videoInputRef.current?.click()}
                className={cn(
                  "rounded-xl h-16 gap-3 border-2 transition-all font-black uppercase text-[10px] tracking-widest",
                  mediaType === 'video' ? "border-primary bg-primary/5 text-primary" : "border-primary/20 text-primary"
                )}
              >
                <Video size={20} /> Add Reel
              </Button>
            </div>

            {/* Product Tagging Logic */}
            <div className="space-y-3">
              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Mention Hardware / SKU</Label>
              {selectedProduct ? (
                <div className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-xl animate-in zoom-in-95 duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border">
                      <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase truncate">{selectedProduct.name}</p>
                      <p className="text-[10px] font-bold text-primary">${selectedProduct.price}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedProduct(null)} className="h-8 w-8 rounded-full">
                    <X size={16} />
                  </Button>
                </div>
              ) : (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                  <Input 
                    placeholder="Search SKU or Name to link..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12 rounded-xl bg-neutral-50 border-none"
                  />
                  {productSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white border shadow-2xl rounded-xl z-10 overflow-hidden">
                      {productSuggestions.map(p => (
                        <div 
                          key={p.id} 
                          onClick={() => { setSelectedProduct(p); setSearchQuery(''); }}
                          className="flex items-center gap-3 p-3 hover:bg-primary/5 cursor-pointer border-b last:border-none transition-colors"
                        >
                          <div className="w-8 h-8 rounded bg-muted overflow-hidden">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                          </div>
                          <span className="text-xs font-bold uppercase truncate">{p.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <Button 
              onClick={handlePost} 
              disabled={!content.trim()}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg transition-all active:scale-95"
            >
              Post Content Protocol
            </Button>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
