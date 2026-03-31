import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from './lib/cart-context';
import { Header } from '@/components/layout/header';
import { CategoryBar } from '@/components/layout/category-bar';
import { Footer } from '@/components/layout/footer';
import { BottomNav } from '@/components/layout/bottom-nav';
import { Toaster } from '@/components/ui/toaster';
import { ChatBot } from '@/components/ai/chat-bot';

export const metadata: Metadata = {
  title: 'ShopSync v2.0 | Simple & Accessible',
  description: 'The premium tech marketplace for everyone, everywhere.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        {/* System font stack used, no external font imports required */}
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background text-foreground">
        <CartProvider>
          <Header />
          <CategoryBar />
          {/* Added padding bottom for mobile to prevent BottomNav overlap */}
          <main className="flex-1 pb-20 md:pb-0">
            {children}
          </main>
          <BottomNav />
          <Footer />
          <ChatBot />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
