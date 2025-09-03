'use client';

import { useState, useCallback } from 'react';
import { WallpaperFilters } from '@/types/wallpaper';
import { getWallpapers } from '@/lib/wallpapers';
import FilterBar from '@/components/FilterBar';
import WallpaperGrid from '@/components/WallpaperGrid';

export default function Home() {
  const [filters, setFilters] = useState<WallpaperFilters>({});
  
  const handleFiltersChange = useCallback((newFilters: WallpaperFilters) => {
    setFilters(newFilters);
  }, []);

  const filteredWallpapers = getWallpapers(filters);

  return (
    <div className="space-y-8">
      {/* 页面标题 */}
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          🌸 吉伊卡哇壁纸导航站
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          收集整理吉伊卡哇官方壁纸资源，包含吉伊、哈奇瓦雷、兔兔、小八等角色的精美壁纸。
          所有资源均来自官方渠道，点击即可跳转到原始下载地址。
        </p>
      </div>

      {/* 筛选栏 */}
      <FilterBar onFiltersChange={handleFiltersChange} />

      {/* 统计信息 */}
      <div className="bg-white rounded-lg p-4 text-center">
        <div className="flex justify-center items-center gap-8 text-sm text-gray-600">
          <div>
            <span className="font-semibold text-pink-600">{filteredWallpapers.length}</span>
            <span className="ml-1">张壁纸</span>
          </div>
          <div>
            <span className="font-semibold text-blue-600">{getWallpapers().length}</span>
            <span className="ml-1">总收录</span>
          </div>
        </div>
      </div>

      {/* 壁纸网格 */}
      <WallpaperGrid wallpapers={filteredWallpapers} />

      {/* 版权说明 */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
        <div className="text-yellow-800">
          <h3 className="font-semibold mb-2">⚠️ 版权声明</h3>
          <p className="text-sm">
            本站仅为导航站，不存储任何壁纸文件。所有壁纸版权归 Nagano 及相关官方渠道所有。
            点击&ldquo;下载原图&rdquo;将跳转到官方源站进行下载。
          </p>
        </div>
      </div>
    </div>
  );
}