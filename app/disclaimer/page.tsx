import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '免责声明 - 吉伊卡哇壁纸导航站',
  description: '吉伊卡哇壁纸导航站的免责声明，包含版权、使用条款和法律声明。',
};

export default function Disclaimer() {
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
          ⚠️ 免责声明
        </h1>

        <div className="space-y-8">
          {/* 重要提示 */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <span className="text-2xl">⚠️</span>
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-yellow-800">重要提示</h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    本网站仅为壁纸导航站，不存储任何壁纸文件。所有壁纸资源均来自官方渠道，
                    版权归原作者所有。请通过官方渠道下载和使用壁纸。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 版权声明 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">版权声明</h2>
            <div className="prose prose-gray max-w-none">
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>
                    所有吉伊卡哇相关的壁纸、插画、角色形象等内容的版权均归 <strong>Nagano</strong> 及相关官方渠道所有。
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>
                    本站仅提供导航链接服务，不对壁纸内容进行存储、修改或二次分发。
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span>
                    用户通过本站链接访问的所有壁纸资源，其版权和使用条款以官方网站为准。
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* 使用条款 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">使用条款</h2>
            <div className="space-y-4 text-gray-600">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-800 mb-2">个人使用</h4>
                <p className="text-sm">
                  壁纸资源仅供个人欣赏和使用，不得用于商业用途。
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-800 mb-2">禁止行为</h4>
                <p className="text-sm">
                  禁止对壁纸进行修改、二次创作、转售或用于任何商业活动。
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium text-gray-800 mb-2">分享规范</h4>
                <p className="text-sm">
                  如需分享壁纸，请分享官方原始链接，不要直接转发壁纸文件。
                </p>
              </div>
            </div>
          </section>

          {/* 法律声明 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">法律声明</h2>
            <div className="prose prose-gray max-w-none text-gray-600">
              <ol className="space-y-4">
                <li>
                  <strong>服务性质：</strong>
                  本网站仅提供信息导航服务，不提供壁纸文件的存储或下载服务。
                </li>
                <li>
                  <strong>链接责任：</strong>
                  本站提供的外部链接仅为用户便利，不对链接内容的准确性、完整性或可用性承担责任。
                </li>
                <li>
                  <strong>侵权处理：</strong>
                  如果您认为本站的内容侵犯了您的合法权益，请及时联系我们，我们将在核实后及时处理。
                </li>
                <li>
                  <strong>服务变更：</strong>
                  本站保留随时修改或终止服务的权利，无需事先通知用户。
                </li>
                <li>
                  <strong>免责条款：</strong>
                  用户使用本站服务所产生的任何损失或法律纠纷，本站概不负责。
                </li>
              </ol>
            </div>
          </section>

          {/* 联系方式 */}
          <section>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">联系我们</h2>
            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-blue-800 mb-4">
                如果您对本声明有任何疑问，或发现任何侵权内容，请通过以下方式联系我们：
              </p>
              <div className="space-y-2 text-blue-700">
                <p>• 我们会在收到通知后的 24 小时内进行处理</p>
                <p>• 对于版权争议，我们将严格按照相关法律法规处理</p>
                <p>• 感谢您对知识产权保护的支持与配合</p>
              </div>
            </div>
          </section>

          {/* 最后更新 */}
          <section className="text-center pt-8 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              本声明最后更新时间：2024年3月20日
            </p>
            <p className="text-sm text-gray-500 mt-2">
              本站保留对此声明的最终解释权
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
