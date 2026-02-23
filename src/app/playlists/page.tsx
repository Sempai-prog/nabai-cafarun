import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Music, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const playlists = [
  { id: 1, title: 'Deep Listening', description: 'Curated for focus and immersion.', count: 12 },
  { id: 2, title: 'Community Remixes', description: 'Top rated submissions from the foyer.', count: 25 },
  { id: 3, title: 'Live Sessions', description: 'Recordings from recent performances.', count: 8 },
  { id: 4, title: 'Nabaï Favorites', description: 'Songs that inspired the album.', count: 15 },
];

export default function PlaylistsPage() {
  return (
    <div className="container mx-auto py-12 px-4 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Curated Playlists</h1>
        <p className="text-muted-foreground">Explore collections curated by the band and the community.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {playlists.map((playlist) => (
          <Card key={playlist.id} className="hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Music className="h-5 w-5 text-secondary" />
                <span>{playlist.title}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{playlist.description}</CardDescription>
              <p className="mt-2 text-sm text-muted-foreground">{playlist.count} tracks</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80">
                <Play className="mr-2 h-4 w-4" /> Play Now
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
