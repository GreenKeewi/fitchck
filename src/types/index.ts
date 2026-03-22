export type Category = 'Outerwear' | 'Tops' | 'Bottoms' | 'Footwear' | 'Accessories';

export interface Item {
  id: string;
  created_at: string;
  name: string;
  category: Category;
  image_url: string;
  description?: string;
}

export interface Outfit {
  id: string;
  created_at: string;
  name: string;
  items: Item[]; // Array of items in the outfit
  source: 'AI' | 'Random' | 'Manual';
  date: string;
}

export interface Profile {
  id: string;
  name: string;
  vibe: string;
  icons: string;
  go_to_combo: string;
  fav_color: string;
  ai_boldness: number; // 0 to 100
  location: string;
  avatar_url: string;
}

export interface Stats {
  itemCount: number;
  generatedCount: number;
  savedCount: number;
  mostWorn: string;
}
