import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingBag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const products = [
  { id: 1, title: 'CAFARUN Vinyl', price: '€25.00', image: '/placeholder-vinyl.jpg', type: 'Music', status: 'In Stock' },
  { id: 2, title: 'Rust/Gold T-Shirt', price: '€20.00', image: '/placeholder-shirt.jpg', type: 'Apparel', status: 'Limited' },
  { id: 3, title: 'Logo Totebag', price: '€12.00', image: '/placeholder-tote.jpg', type: 'Accessory', status: 'In Stock' },
  { id: 4, title: 'Poster Pack', price: '€15.00', image: '/placeholder-poster.jpg', type: 'Art', status: 'Out of Stock' },
];

export default function MerchandisePage() {
  return (
    <div className="container mx-auto py-12 px-4 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-primary">Merchandise</h1>
        <p className="text-muted-foreground">Support the artists. Direct to fan.</p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <Card key={product.id} className="group overflow-hidden">
            <div className="aspect-square bg-muted relative flex items-center justify-center">
               <span className="text-muted-foreground text-4xl font-bold opacity-20">{product.title.split(' ')[0]}</span>
               {product.status !== 'In Stock' && (
                   <Badge variant={product.status === 'Out of Stock' ? 'destructive' : 'secondary'} className="absolute top-2 right-2">
                       {product.status}
                   </Badge>
               )}
            </div>
            <CardHeader>
              <CardTitle className="text-lg">{product.title}</CardTitle>
              <CardDescription>{product.type}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-bold text-primary">{product.price}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary text-white hover:bg-primary/90" disabled={product.status === 'Out of Stock'}>
                <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
