import { MetadataRoute } from 'next';
import { getWallpapers } from '@/lib/wallpapers';

export default function sitemap(): MetadataRoute.Sitemap {
  const wallpapers = getWallpapers();
  const baseUrl = 'https://chiikawa-wallpaper.vercel.app'; // 替换为实际域名

  // 静态页面
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/characters`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },
  ];

  // 壁纸详情页面
  const wallpaperPages = wallpapers.map((wallpaper) => ({
    url: `${baseUrl}/wallpaper/${wallpaper.id}`,
    lastModified: new Date(wallpaper.publishDate),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...wallpaperPages];
}
