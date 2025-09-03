import { notFound } from 'next/navigation';
import { getWallpaperById, characterLabels, sourceLabels } from '@/lib/wallpapers';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

interface WallpaperDetailProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: WallpaperDetailProps): Promise<Metadata> {
  const { id } = await params;
  const wallpaper = getWallpaperById(id);

  if (!wallpaper) {
    return {
      title: '壁纸未找到 - 吉伊卡哇壁纸导航站',
    };
  }

  return {
    title: `${wallpaper.title} - 吉伊卡哇壁纸导航站`,
    description: wallpaper.description || `来自${sourceLabels[wallpaper.source]}的吉伊卡哇壁纸`,
    openGraph: {
      title: wallpaper.title,
      description: wallpaper.description || `来自${sourceLabels[wallpaper.source]}的吉伊卡哇壁纸`,
      images: [wallpaper.thumbnailUrl],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: wallpaper.title,
      description: wallpaper.description || `来自${sourceLabels[wallpaper.source]}的吉伊卡哇壁纸`,
      images: [wallpaper.thumbnailUrl],
    },
  };
}

export default async function WallpaperDetail({ params }: WallpaperDetailProps) {
  const { id } = await params;
  const wallpaper = getWallpaperById(id);

  if (!wallpaper) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* 返回按钮 */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors"
        >
          ← 返回首页
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="md:flex">
          {/* 壁纸预览 */}
          <div className="md:w-1/2">
            <div className="aspect-[3/4] relative">
              <Image
                src={wallpaper.thumbnailUrl}
                alt={wallpaper.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              
              {/* 来源标签 */}
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-sm font-medium text-gray-700 rounded-full">
                  {sourceLabels[wallpaper.source]}
                </span>
              </div>

              {/* 角色标签 */}
              <div className="absolute top-4 right-4 flex flex-wrap gap-2">
                {wallpaper.characters.map(char => (
                  <span
                    key={char}
                    className="px-3 py-1 bg-pink-500/90 backdrop-blur-sm text-sm font-medium text-white rounded-full"
                  >
                    {characterLabels[char]}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 壁纸信息 */}
          <div className="md:w-1/2 p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {wallpaper.title}
            </h1>

            {wallpaper.description && (
              <p className="text-gray-600 mb-6 leading-relaxed">
                {wallpaper.description}
              </p>
            )}

            {/* 标签 */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-700 mb-3">标签</h3>
              <div className="flex flex-wrap gap-2">
                {wallpaper.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* 详细信息 */}
            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-700 mb-3">详细信息</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">发布日期:</dt>
                  <dd className="text-gray-800">
                    {new Date(wallpaper.publishDate).toLocaleDateString('zh-CN')}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">来源:</dt>
                  <dd className="text-gray-800">{sourceLabels[wallpaper.source]}</dd>
                </div>
                {wallpaper.width && wallpaper.height && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">尺寸:</dt>
                    <dd className="text-gray-800">{wallpaper.width} × {wallpaper.height}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-gray-500">角色:</dt>
                  <dd className="text-gray-800">
                    {wallpaper.characters.map(char => characterLabels[char]).join(', ')}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 下载按钮 */}
            <div className="space-y-3">
              <a
                href={wallpaper.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                🔗 前往官方源站下载
              </a>
              <p className="text-xs text-gray-500 text-center">
                点击后将跳转到官方网站进行下载
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 版权声明 */}
      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="text-yellow-800 text-center">
          <h3 className="font-semibold mb-2">⚠️ 版权声明</h3>
          <p className="text-sm">
            本站仅为导航站，不存储任何壁纸文件。此壁纸版权归 Nagano 及相关官方渠道所有。
            请通过上方按钮跳转到官方源站进行下载，支持正版。
          </p>
        </div>
      </div>
    </div>
  );
}
