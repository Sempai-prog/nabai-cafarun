import { NextResponse } from 'next/server';

const tracks = [
  { id: 1, title: 'Intro', duration: '1:20', url: '#' },
  { id: 2, title: 'Cafarun', duration: '3:45', url: '#' },
  { id: 3, title: 'Foyer', duration: '4:10', url: '#' },
  { id: 4, title: 'Circle', duration: '2:55', url: '#' },
  { id: 5, title: 'Outro', duration: '1:50', url: '#' },
];

export async function GET() {
  return NextResponse.json(tracks);
}
