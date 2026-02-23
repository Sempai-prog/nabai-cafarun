import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Plus } from 'lucide-react';

const topics = [
  { id: 1, title: 'Meaning behind "Cafarun"?', author: 'CuriousMind', replies: 12, lastActive: '2h ago' },
  { id: 2, title: 'Live show meetup in Paris', author: 'FanClubFr', replies: 45, lastActive: '10m ago' },
  { id: 3, title: 'Synth settings on track 4', author: 'ProducerJoe', replies: 3, lastActive: '1d ago' },
  { id: 4, title: 'Album artwork interpretation', author: 'VisualArt', replies: 8, lastActive: '5h ago' },
];

export default function ForumPage() {
  return (
    <div className="container mx-auto py-12 px-4 space-y-8">
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-primary">Community Forum</h1>
          <p className="text-muted-foreground">Discuss the album, share ideas, and connect.</p>
        </div>
        <Button className="bg-primary text-white hover:bg-primary/90">
          <Plus className="mr-2 h-4 w-4" /> New Topic
        </Button>
      </div>

      <div className="space-y-4">
        {topics.map((topic) => (
          <Card key={topic.id} className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">
                <Link href={`/forum/${topic.id}`} className="hover:underline">
                  {topic.title}
                </Link>
              </CardTitle>
              <div className="text-sm text-muted-foreground flex items-center">
                <MessageSquare className="mr-1 h-3 w-3" />
                {topic.replies}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Posted by <span className="text-foreground font-medium">{topic.author}</span></span>
                <span>Active {topic.lastActive}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
