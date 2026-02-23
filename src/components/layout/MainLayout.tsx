import React from 'react';
import Link from 'next/link';
import { Menu, Disc, Users, Music, ShoppingBag, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const navItems = [
    { label: 'Player', href: '/player', icon: Disc },
    { label: 'Playlists', href: '/playlists', icon: Music },
    { label: 'Collaborate', href: '/collaborate', icon: Users },
    { label: 'Forum', href: '/forum', icon: MessageSquare },
    { label: 'Merch', href: '/merchandise', icon: ShoppingBag },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold tracking-tighter text-primary">NABAÏ</span>
            <span className="text-sm font-light tracking-widest text-secondary hidden sm:inline-block">CAFARUN</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <Button variant="outline" size="sm" className="ml-4 border-primary text-primary hover:bg-primary hover:text-white">
              Join / Login
            </Button>
          </nav>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l border-border">
              <div className="flex flex-col space-y-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-2 text-lg font-medium hover:text-primary"
                  >
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </Link>
                ))}
                <div className="pt-4">
                    <Button className="w-full bg-primary text-white hover:bg-accent">
                        Join / Login
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1 w-full">
        {children}
      </main>

      <footer className="border-t bg-muted/20 py-6 md:py-0">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row px-4">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © 2024 Nabaï. Built for the community.
          </p>
          <div className="flex gap-4">
             <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Twitter</Link>
             <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Instagram</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
