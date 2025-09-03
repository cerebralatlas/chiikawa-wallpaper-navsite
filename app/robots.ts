import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/api/',
    },
    sitemap: 'https://chiikawa-wallpaper.vercel.app/sitemap.xml', // 替换为实际域名
  };
}
