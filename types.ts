
export type Category = 'Cartoons' | 'Animals' | 'Rhymes' | 'Learning' | 'All';

export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  category: Category;
  duration: string;
  description: string;
}

export interface ParentSettings {
  timeLimitMinutes: number;
  startTime: number | null;
  approvedCategories: Category[];
}

export type ScreenState = 'home' | 'category' | 'player' | 'parental' | 'time-out';
