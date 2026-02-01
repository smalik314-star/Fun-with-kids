
import React from 'react';
import { Video, Category } from './types';

export const CATEGORIES: { id: Category; name: string; icon: string; color: string }[] = [
  { id: 'Cartoons', name: 'Cartoons', icon: '🎨', color: 'bg-blue-400' },
  { id: 'Animals', name: 'Animals', icon: '🦁', color: 'bg-orange-400' },
  { id: 'Rhymes', name: 'Rhymes', icon: '🎶', color: 'bg-pink-400' },
  { id: 'Learning', name: 'Learning', icon: '📚', color: 'bg-green-400' },
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Sunny Bunny Adventure',
    thumbnail: 'https://picsum.photos/seed/bunny/400/225',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    category: 'Cartoons',
    duration: '2:15',
    description: 'A fun adventure with a big fluffy rabbit!'
  },
  {
    id: '2',
    title: 'Sing the Alphabet',
    thumbnail: 'https://picsum.photos/seed/abc/400/225',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    category: 'Learning',
    duration: '1:45',
    description: 'Learn your ABCs with catchy music.'
  },
  {
    id: '3',
    title: 'Puppies Playing',
    thumbnail: 'https://picsum.photos/seed/puppy/400/225',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    category: 'Animals',
    duration: '3:00',
    description: 'Cute puppies chasing their tails.'
  },
  {
    id: '4',
    title: 'Twinkle Twinkle Star',
    thumbnail: 'https://picsum.photos/seed/star/400/225',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    category: 'Rhymes',
    duration: '2:30',
    description: 'A soothing lullaby for bed time.'
  },
  {
    id: '5',
    title: 'Number Counting 123',
    thumbnail: 'https://picsum.photos/seed/numbers/400/225',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    category: 'Learning',
    duration: '2:00',
    description: 'Let\'s count from 1 to 10 together!'
  },
  {
    id: '6',
    title: 'Dino Dance Party',
    thumbnail: 'https://picsum.photos/seed/dino/400/225',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    category: 'Cartoons',
    duration: '4:20',
    description: 'Dinosaurs love to dance! Join the party.'
  }
];
