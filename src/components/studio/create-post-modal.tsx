
"use client";

import { useState, useRef, useEffect } from 'react';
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
  Plus,
  Trash2,
  CheckCircle2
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
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const productSuggestions = searchQuery.trim().length > 0
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.id.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 10)
    : [];

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handlePost = () => {
    toast({
      title: "Post Protocol Initiated!",
      description: "Your tech story is being synced with the community.",
    });
    if (onOpenChange) onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setContent('');
    setSelectedProduct(null);
    setMediaType(null);
    setPreviewUrl(null);
    setSearchQuery('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setMediaType(type);
      setPreviewUrl(URL.createObjectURL(file));
      toast({
        title: `${type === 'image' ? 'Photo' : 'Reel'} Staged`,
        description: "Preview the content below before synchronizing.",
      });
    }
  };

  const removeMedia = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setMediaType(null);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (!val) resetForm();
      onOpenChange?.(val);
    }}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="sm:max-w-[550px] w-[95vw] p-0 overflow-hidden border-none rounded-2xl shadow-2xl bg-white z-[250] flex flex-col max-h-[90vh]">
        <DialogHeader className="p-6 border-b bg-primary/5 shrink-0">
          <DialogTitle className="text-center font-black uppercase tracking-tighter text-primary">Create Community Post</DialogTitle>
        </DialogHeader>

        {/* Primary Content Scroll Area */}
        <ScrollArea className="flex-1">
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
              className="min-h-[120px] bg-neutral-50 border-none rounded-xl p-4 text-base focus-visible:ring-primary shadow-inner resize-none font-medium"
            />

            <div className="space-y-3">
              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Visual Protocol</Label>
              
              {previewUrl ? (
                <div className="relative group rounded-xl overflow-hidden border-4 border-neutral-100 aspect-video bg-black shadow-lg">
                  {mediaType === 'image' ? (
                    <img src={previewUrl} className="w-full h-full object-cover" alt="Preview" />
                  ) : (
                    <video src={previewUrl} className="w-full h-full object-contain" autoPlay muted loop />
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="destructive" size="sm" onClick={removeMedia} className="rounded-xl font-black uppercase tracking-widest text-[10px]">
                      <Trash2 size={14} className="mr-2" /> Remove Media
                    </Button>
                  </div>
                  <div className="absolute top-3 left-3 bg-primary text-white text-[8px] font-black px-2 py-1 rounded-full uppercase tracking-widest flex items-center gap-1">
                    <CheckCircle2 size={10} /> {mediaType === 'image' ? 'Photo' : 'Reel'} Loaded
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <input type="file" ref={imageInputRef} className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'image')} />
                  <input type="file" ref={videoInputRef} className="hidden" accept="video/*" onChange={(e) => handleFileChange(e, 'video')} />
                  
                  <Button 
                    variant="outline" 
                    onClick={() => imageInputRef.current?.click()}
                    className="rounded-xl h-24 flex-col gap-2 border-2 border-dashed border-primary/20 hover:border-primary/40 hover:bg-primary/5 text-primary transition-all font-black uppercase text-[10px] tracking-widest"
                  >
                    <ImageIcon size={24} /> Add Photo
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => videoInputRef.current?.click()}
                    className="rounded-xl h-24 flex-col gap-2 border-2 border-dashed border-primary/20 hover:border-primary/40 hover:bg-primary/5 text-primary transition-all font-black uppercase text-[10px] tracking-widest"
                  >
                    <Video size={24} /> Add Reel
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-3 relative">
              <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Mention Hardware / SKU</Label>
              {selectedProduct ? (
                <div className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-xl animate-in zoom-in-95 duration-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border bg-white">
                      <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase truncate max-w-[200px]">{selectedProduct.name}</p>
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
                    className="pl-10 h-12 rounded-xl bg-neutral-50 border-none font-medium text-sm"
                  />
                  
                  {/* Search Suggestions with dedicated Scroll System */}
                  {productSuggestions.length > 0 && (
                    <div className="absolute bottom-full mb-2 left-0 right-0 bg-white border shadow-2xl rounded-xl z-[300] overflow-hidden">
                      <ScrollArea className="max-h-[200px]">
                        <div className="p-1">
                          {productSuggestions.map(p => (
                            <div 
                              key={p.id} 
                              onClick={() => { setSelectedProduct(p); setSearchQuery(''); }}
                              className="flex items-center gap-3 p-3 hover:bg-primary/5 cursor-pointer rounded-lg transition-colors border-b border-neutral-50 last:border-none"
                            >
                              <div className="w-10 h-10 rounded bg-muted overflow-hidden shrink-0 border">
                                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="text-[10px] font-black uppercase truncate block">{p.name}</span>
                                <span className="text-[9px] font-bold text-muted-foreground">{p.brand}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </ScrollArea>

        <div className="p-6 border-t bg-white shrink-0 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.05)]">
          <Button 
            onClick={handlePost} 
            disabled={!content.trim() && !previewUrl}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl font-black uppercase tracking-widest text-xs shadow-lg transition-all active:scale-95 disabled:opacity-50"
          >
            Post Content Protocol
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
