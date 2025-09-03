import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '关于我们 - 吉伊卡哇壁纸导航站',
  description: '了解吉伊卡哇壁纸导航站的创建初衷和使命，我们致力于为粉丝提供便捷的官方壁纸导航服务。',
};

export default function About() {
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

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          🌸 关于吉伊卡哇壁纸导航站
        </h1>

        <div className="space-y-8">
          {/* 项目介绍 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">项目介绍</h2>
            <div className="prose prose-gray max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                吉伊卡哇壁纸导航站是一个专门为吉伊卡哇粉丝创建的壁纸资源导航网站。
                我们深知粉丝们对于高质量官方壁纸的需求，因此致力于收集和整理来自官方各个渠道的壁纸资源。
              </p>
              <p className="text-gray-600 leading-relaxed">
                本站的目标是为用户提供一个集中化、便捷的壁纸查找和下载体验，
                让大家能够轻松找到自己喜欢的吉伊卡哇、哈奇瓦雷、兔兔、小八等角色的精美壁纸。
              </p>
            </div>
          </section>

          {/* 功能特色 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">功能特色</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-pink-50 p-6 rounded-lg">
                <h3 className="font-semibold text-pink-800 mb-2">🔍 智能搜索</h3>
                <p className="text-pink-700 text-sm">
                  支持按标题、描述、标签等多维度搜索，快速找到心仪的壁纸
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-800 mb-2">🏷️ 分类筛选</h3>
                <p className="text-blue-700 text-sm">
                  按来源、角色等分类筛选，精准定位所需资源
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="font-semibold text-green-800 mb-2">📱 响应式设计</h3>
                <p className="text-green-700 text-sm">
                  完美适配手机、平板、电脑等各种设备
                </p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-800 mb-2">⚡ 快速加载</h3>
                <p className="text-purple-700 text-sm">
                  优化的图片加载和缓存策略，提供流畅的浏览体验
                </p>
              </div>
            </div>
          </section>

          {/* 资源来源 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">资源来源</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-600 mb-4">我们收集的壁纸资源来自以下官方渠道：</p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                  吉伊卡哇官方网站
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                  官方 Twitter 账号
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  LINE 官方账号
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                  官方手机应用
                </li>
              </ul>
            </div>
          </section>

          {/* 使用说明 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">使用说明</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center font-semibold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">浏览壁纸</h4>
                  <p className="text-gray-600 text-sm">在首页浏览所有壁纸，或使用筛选功能找到特定类型的壁纸</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center font-semibold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-medium text-gray-800">查看详情</h4>
                  <p className="text-gray-600 text-sm">点击壁纸卡片查看详细信息，包括尺寸、发布日期等</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center font-semibold text-sm">
                  3
                </div>
                <div>
                                  <h4 className="font-medium text-gray-800">下载壁纸</h4>
                <p className="text-gray-600 text-sm">点击&ldquo;前往官方源站下载&rdquo;按钮，跳转到官方网站进行下载</p>
                </div>
              </div>
            </div>
          </section>

          {/* 联系我们 */}
          <section className="bg-gradient-to-r from-pink-50 to-blue-50 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">联系我们</h2>
            <p className="text-gray-600 mb-4">
              如果您发现了新的官方壁纸资源，或者有任何建议和意见，欢迎与我们联系。
            </p>
            <p className="text-gray-600">
              我们会持续更新和完善网站，为所有吉伊卡哇粉丝提供更好的服务。
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
