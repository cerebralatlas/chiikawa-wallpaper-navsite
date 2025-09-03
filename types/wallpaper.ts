export interface Wallpaper {
  id: string;
  title: string;
  description?: string;
  thumbnailUrl: string;
  originalUrl: string;
  sourceUrl: string;
  source: 'official' | 'twitter' | 'line' | 'app' | 'Wallpaper Abyss';
  characters: ('chiikawa' | 'hachiware' | 'usagi' | 'shisa')[];
  tags: string[];
  publishDate: string;
  width?: number;
  height?: number;
}

export interface WallpaperFilters {
  source?: string;
  characters?: string[];
  search?: string;
}

export type SourceType = Wallpaper['source'];
export type CharacterType = Wallpaper['characters'][0];
