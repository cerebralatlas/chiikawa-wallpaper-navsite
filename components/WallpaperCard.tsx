'use client';

import { Wallpaper } from '@/types/wallpaper';
import { characterLabels, sourceLabels } from '@/lib/wallpapers';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

interface WallpaperCardProps {
  wallpaper: Wallpaper;
}

export default function WallpaperCard({ wallpaper }: WallpaperCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <div className="relative aspect-[3/4] overflow-hidden">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-blue-100 animate-pulse flex items-center justify-center">
            <div className="text-2xl">🌸</div>
          </div>
        )}
        {imageError ? (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-3xl mb-2">📷</div>
              <div className="text-sm">图片加载失败</div>
            </div>
          </div>
        ) : (
          <Image
            src={wallpaper.thumbnailUrl}
            alt={wallpaper.title}
            fill
            className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        )}
        
        {/* 来源标签 */}
        <div className="absolute top-2 left-2">
          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 rounded-full">
            {sourceLabels[wallpaper.source]}
          </span>
        </div>

        {/* 角色标签 */}
        <div className="absolute top-2 right-2 flex flex-wrap gap-1">
          {wallpaper.characters.map(char => (
            <span
              key={char}
              className="px-2 py-1 bg-pink-500/90 backdrop-blur-sm text-xs font-medium text-white rounded-full"
            >
              {characterLabels[char]}
            </span>
          ))}
        </div>

        {/* 悬浮时显示的操作按钮 */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex gap-2">
            <Link
              href={`/wallpaper/${wallpaper.id}`}
              className="px-4 py-2 bg-white/90 hover:bg-white text-gray-800 rounded-lg font-medium transition-colors"
            >
              查看详情
            </Link>
            <a
              href={wallpaper.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg font-medium transition-colors"
            >
              下载原图
            </a>
          </div>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
          {wallpaper.title}
        </h3>
        {wallpaper.description && (
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {wallpaper.description}
          </p>
        )}
        
        <div className="flex flex-wrap gap-1 mb-3">
          {wallpaper.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{new Date(wallpaper.publishDate).toLocaleDateString('zh-CN')}</span>
          {wallpaper.width && wallpaper.height && (
            <span>{wallpaper.width} × {wallpaper.height}</span>
          )}
        </div>
      </div>
    </div>
  );
}
