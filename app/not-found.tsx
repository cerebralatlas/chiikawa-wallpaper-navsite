import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-16">
      <div className="text-8xl mb-6">🔍</div>
      <h1 className="text-4xl font-bold text-gray-800 mb-4">页面未找到</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        抱歉，您访问的页面不存在。可能是链接有误或页面已被删除。
      </p>
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-block bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 px-6 rounded-lg transition-colors"
        >
          返回首页
        </Link>
        <div className="text-sm text-gray-500">
          <p>或者尝试以下操作：</p>
          <ul className="mt-2 space-y-1">
            <li>检查网址是否正确</li>
            <li>使用搜索功能查找壁纸</li>
            <li>浏览所有分类</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
