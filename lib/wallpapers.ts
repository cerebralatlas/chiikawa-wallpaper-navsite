import { Wallpaper, WallpaperFilters } from '@/types/wallpaper';
import wallpapersData from '@/data/wallpapers.json';

export const wallpapers: Wallpaper[] = wallpapersData as Wallpaper[];

export function getWallpapers(filters?: WallpaperFilters): Wallpaper[] {
  let filteredWallpapers = [...wallpapers];

  if (filters?.source) {
    filteredWallpapers = filteredWallpapers.filter(w => w.source === filters.source);
  }

  if (filters?.characters && filters.characters.length > 0) {
    filteredWallpapers = filteredWallpapers.filter(w => 
      filters.characters!.some(char => w.characters.includes(char as 'chiikawa' | 'hachiware' | 'usagi' | 'shisa'))
    );
  }

  if (filters?.search) {
    const searchLower = filters.search.toLowerCase();
    filteredWallpapers = filteredWallpapers.filter(w => 
      w.title.toLowerCase().includes(searchLower) ||
      w.description?.toLowerCase().includes(searchLower) ||
      w.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  return filteredWallpapers.sort((a, b) => 
    new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );
}

export function getWallpaperById(id: string): Wallpaper | undefined {
  return wallpapers.find(w => w.id === id);
}

export const sourceLabels = {
  official: '官网',
  twitter: 'Twitter',
  line: 'LINE',
  app: 'App',
  'Wallpaper Abyss': 'Wallpaper Abyss'
};

export const characterLabels = {
  chiikawa: '吉伊卡哇',
  hachiware: '哈奇瓦雷',
  usagi: '乌萨奇',
  shisa: '小八'
};
