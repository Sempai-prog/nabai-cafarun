'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Heart, Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function CollaboratePage() {
  const [submissions, setSubmissions] = useState([
    { id: 1, title: 'Cafarun (Ambient Mix)', creator: 'EchoVibes', type: 'Remix', likes: 24 },
    { id: 2, title: 'Foyer Drum Cover', creator: 'BeatMaster', type: 'Interpretation', likes: 15 },
    { id: 3, title: 'Circle (Synth Version)', creator: 'NeonWave', type: 'Variation', likes: 32 },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Upload feature requires backend integration.');
  };

  return (
    <div className="container mx-auto py-12 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-primary">Collaborate</h1>
        <p className="max-w-2xl mx-auto text-muted-foreground">
          The album is just the beginning. Download the stems, create your own version, and share it with the community.
        </p>
        <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
          <Download className="mr-2 h-4 w-4" /> Download Stems
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Upload Form */}
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Submit Your Work</CardTitle>
            <CardDescription>Share your creation with the world.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="My Remix" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" id="type">
                    <option>Remix</option>
                    <option>Variation</option>
                    <option>Interpretation</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Tell us about your process..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="file">Audio File (MP3)</Label>
                <Input id="file" type="file" accept=".mp3" required />
              </div>
              <Button type="submit" className="w-full bg-primary text-white hover:bg-primary/90">
                <Upload className="mr-2 h-4 w-4" /> Upload
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Gallery */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-semibold">Recent Submissions</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {submissions.map((item) => (
              <Card key={item.id} className="bg-card/50">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">{item.type}</Badge>
                  </div>
                  <CardDescription>by {item.creator}</CardDescription>
                </CardHeader>
                <CardFooter className="flex justify-between pt-2">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-red-500">
                    <Heart className="mr-2 h-4 w-4" /> {item.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                    Listen
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
