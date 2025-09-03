import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: '角色介绍 - 吉伊卡哇壁纸导航站',
  description: '了解吉伊卡哇世界中的可爱角色们：吉伊卡哇、哈奇瓦雷、兔兔、小八等角色的详细介绍。',
  keywords: '吉伊卡哇,chiikawa,角色介绍,哈奇瓦雷,兔兔,小八,nagano',
};

const characters = [
  {
    id: 'chiikawa',
    name: '吉伊卡哇',
    englishName: 'Chiikawa',
    emoji: '🐹',
    color: 'from-pink-100 to-pink-200',
    borderColor: 'border-pink-300',
    description: '故事的主角，是一只小巧可爱的生物。性格温和善良，总是用"呜啊"、"呜呜"等可爱的声音表达情感。喜欢和朋友们一起玩耍，对世界充满好奇心。',
    personality: ['温和', '善良', '好奇', '可爱'],
    likes: ['和朋友玩耍', '探索新事物', '温暖的地方'],
    catchphrase: '"呜啊～" "呜呜～"',
    facts: [
      '是故事的主角，经常和哈奇瓦雷一起行动',
      '喜欢收集各种小东西',
      '对未知的事物既好奇又有些害怕',
      '和朋友们住在一个温馨的小世界里'
    ]
  },
  {
    id: 'hachiware',
    name: '哈奇瓦雷',
    englishName: 'Hachiware',
    emoji: '🐱',
    color: 'from-blue-100 to-blue-200',
    borderColor: 'border-blue-300',
    description: '吉伊卡哇最好的朋友，是一只活泼开朗的小猫。头上有着标志性的八字花纹，性格乐观积极，总是能给大家带来欢乐。',
    personality: ['活泼', '乐观', '友善', '机智'],
    likes: ['美食', '和朋友聊天', '新的冒险'],
    catchphrase: '"哈奇～" "好开心呀～"',
    facts: [
      '头上的八字花纹是他的标志性特征',
      '是团队中的开心果，总能活跃气氛',
      '对美食有着特别的热情',
      '经常想出各种有趣的点子'
    ]
  },
  {
    id: 'usagi',
    name: '乌萨奇',
    englishName: 'Usagi',
    emoji: '🐰',
    color: 'from-purple-100 to-purple-200',
    borderColor: 'border-purple-300',
    description: '一只看起来很可爱但实际上非常强大的兔子。经常做出一些令人意想不到的行为，有时会展现出惊人的力量和技能。是团队中最神秘的存在。',
    personality: ['神秘', '强大', '不可预测', '独特'],
    likes: ['展现实力', '做意想不到的事', '保持神秘感'],
    catchphrase: '"ヤハ！" "プルプル～"',
    facts: [
      '虽然看起来可爱，但拥有惊人的战斗力',
      '经常做出让大家意想不到的行为',
      '有时会突然变得很厉害',
      '是角色中最具神秘色彩的存在',
      '会在关键时刻展现出真正的实力'
    ]
  },
  {
    id: 'shisa',
    name: '小八',
    englishName: 'Shisa',
    emoji: '🦁',
    color: 'from-yellow-100 to-yellow-200',
    borderColor: 'border-yellow-300',
    description: '一只小狮子般的生物，有着独特的外表和性格。虽然看起来有些严肃，但内心温柔，是朋友们可以依靠的伙伴。',
    personality: ['沉稳', '可靠', '温柔', '有责任感'],
    likes: ['安静的环境', '照顾朋友', '思考'],
    catchphrase: '"嗯..." "是这样的"',
    facts: [
      '外表看起来像小狮子',
      '性格比较沉稳，是团队的智者',
      '虽然话不多，但总是在关键时刻给出建议',
      '对朋友们非常关心和保护'
    ]
  }
];

export default function Characters() {
  return (
    <div className="max-w-6xl mx-auto">
      {/* 返回按钮 */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-pink-600 transition-colors"
        >
          ← 返回首页
        </Link>
      </div>

      {/* 页面标题 */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          🌸 角色介绍
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          欢迎来到吉伊卡哇的可爱世界！在这里你可以了解每一个角色的独特魅力和有趣故事。
          这些可爱的角色由漫画家 Nagano 创作，每个都有着自己独特的个性和魅力。
        </p>
      </div>

      {/* 作者介绍 */}
      <div className="bg-gradient-to-r from-pink-50 to-blue-50 rounded-xl p-8 mb-12">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">关于作者 Nagano</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-700 mb-4">
              吉伊卡哇系列由日本漫画家 <strong>Nagano</strong>（ナガノ）创作。
              这个系列以其独特的可爱画风和温馨的日常故事而广受喜爱。
            </p>
            <p className="text-gray-700 mb-4">
              故事围绕着这些小生物们的日常生活展开，充满了温暖、友谊和小小的冒险。
              虽然角色们的对话很简单，但却能传达出深刻的情感和生活的美好。
            </p>
            <div className="flex justify-center space-x-4 text-sm text-gray-600">
              <span>📱 Twitter: @ngnchiikawa</span>
              <span>🌐 官方网站: chiikawa.net</span>
            </div>
          </div>
        </div>
      </div>

      {/* 角色卡片网格 */}
      <div className="grid gap-8 md:grid-cols-2">
        {characters.map((character) => (
          <div
            key={character.id}
            className={`bg-gradient-to-br ${character.color} rounded-xl shadow-lg overflow-hidden border-2 ${character.borderColor} hover:shadow-xl transition-shadow duration-300`}
          >
            <div className="p-8">
              {/* 角色头部信息 */}
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{character.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {character.name}
                </h3>
                <p className="text-gray-600 font-medium">
                  {character.englishName}
                </p>
              </div>

              {/* 角色描述 */}
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">
                  {character.description}
                </p>
              </div>

              {/* 性格特点 */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-3">性格特点</h4>
                <div className="flex flex-wrap gap-2">
                  {character.personality.map((trait) => (
                    <span
                      key={trait}
                      className="px-3 py-1 bg-white/70 text-gray-700 text-sm rounded-full"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* 喜欢的事物 */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-3">喜欢的事物</h4>
                <ul className="space-y-1">
                  {character.likes.map((like) => (
                    <li key={like} className="text-gray-700 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                      {like}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 口头禅 */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-800 mb-3">口头禅</h4>
                <p className="text-gray-700 italic bg-white/50 p-3 rounded-lg">
                  {character.catchphrase}
                </p>
              </div>

              {/* 有趣事实 */}
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">有趣事实</h4>
                <ul className="space-y-2">
                  {character.facts.map((fact, index) => (
                    <li key={index} className="text-gray-700 text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 系列特色 */}
      <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          🎨 系列特色
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-4">💝</div>
            <h3 className="font-semibold text-gray-800 mb-2">温馨日常</h3>
            <p className="text-gray-600 text-sm">
              描绘角色们的日常生活，充满温暖和治愈感
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🎭</div>
            <h3 className="font-semibold text-gray-800 mb-2">简单对话</h3>
            <p className="text-gray-600 text-sm">
              角色们用简单可爱的声音交流，却能传达深刻情感
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">🌈</div>
            <h3 className="font-semibold text-gray-800 mb-2">治愈画风</h3>
            <p className="text-gray-600 text-sm">
              柔和的色彩和可爱的造型带来视觉上的享受
            </p>
          </div>
        </div>
      </div>

      {/* 相关链接 */}
      <div className="mt-12 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          想要更多吉伊卡哇内容？
        </h3>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            浏览壁纸
          </Link>
          <Link
            href="/about"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition-colors"
          >
            了解本站
          </Link>
        </div>
      </div>
    </div>
  );
}
