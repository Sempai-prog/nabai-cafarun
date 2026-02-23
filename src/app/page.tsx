import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Disc, Users, ShoppingBag } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center space-y-8 py-24 text-center bg-gradient-to-br from-primary/20 via-background to-secondary/20">
        <div className="space-y-4 max-w-3xl px-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl text-primary">
            NABAÏ
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
            Experience the new album <span className="font-semibold text-foreground">CAFARUN</span>.
            Immersive, decentralized, and community-driven.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/player">
            <Button size="lg" className="h-12 px-8 text-lg bg-primary hover:bg-primary/90 text-white shadow-lg">
              <Disc className="mr-2 h-5 w-5" />
              Listen Now
            </Button>
          </Link>
          <Link href="/collaborate">
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-primary text-primary hover:bg-primary/10">
              <Users className="mr-2 h-5 w-5" />
              Join the Movement
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto py-16 px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="bg-card border-border hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-primary">
                <Disc className="h-6 w-6" />
                <span>Immersive Player</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Dive into the soundscape of CAFARUN with our custom visual player.
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Link href="/player" className="text-sm font-medium hover:underline text-secondary-foreground">
                Start Listening &rarr;
              </Link>
            </CardFooter>
          </Card>

          <Card className="bg-card border-border hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-primary">
                <Users className="h-6 w-6" />
                <span>Collaborate</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Upload your variations, remixes, and interpretations. Be part of the collective.
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Link href="/collaborate" className="text-sm font-medium hover:underline text-secondary-foreground">
                Submit Content &rarr;
              </Link>
            </CardFooter>
          </Card>

          <Card className="bg-card border-border hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-primary">
                <ShoppingBag className="h-6 w-6" />
                <span>Merchandise</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Exclusive, limited-edition apparel and physical releases.
              </CardDescription>
            </CardContent>
            <CardFooter>
              <Link href="/merchandise" className="text-sm font-medium hover:underline text-secondary-foreground">
                Shop Now &rarr;
              </Link>
            </CardFooter>
          </Card>
        </div>
      </section>
    </div>
  );
}
