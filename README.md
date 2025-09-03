# 🌸 吉伊卡哇壁纸导航站

一个专门为吉伊卡哇粉丝打造的壁纸资源导航网站，收集和整理来自各个官方渠道的精美壁纸。

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38B2AC?style=flat-square&logo=tailwind-css)
![pnpm](https://img.shields.io/badge/pnpm-9-F69220?style=flat-square&logo=pnpm)

## ✨ 特性

- 🎨 **现代化设计**: 符合吉伊卡哇可爱风格的界面设计
- 📱 **响应式布局**: 完美适配手机、平板、电脑等各种设备
- 🔍 **智能搜索**: 支持按标题、描述、标签等多维度搜索
- 🏷️ **分类筛选**: 按来源、角色等分类筛选，精准定位所需资源
- ⚡ **性能优化**: 图片懒加载、静态化部署、SEO优化
- 🛡️ **合规导航**: 仅提供导航链接，不存储原图，保护版权

## 🎯 角色分类

- 🐹 **吉伊卡哇** (Chiikawa) - 主角小动物
- 🐱 **哈奇瓦雷** (Hachiware) - 活泼的猫咪朋友
- 🐰 **乌萨奇** (Usagi) - 神秘强大的兔子角色
- 🦁 **小八** (Shisa) - 沉稳的狮子角色

## 🚀 快速开始

### 环境要求

- Node.js 18+
- pnpm 8+

### 安装依赖

```bash
pnpm install
```

### 开发模式

```bash
pnpm dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看结果。

### 构建生产版本

```bash
pnpm build
```

### 启动生产服务器

```bash
pnpm start
```

## 📁 项目结构

```
chiikawa-wallpaper-navsite/
├── app/                    # Next.js App Router
│   ├── about/             # 关于页面
│   ├── disclaimer/        # 免责声明页面
│   ├── wallpaper/[id]/    # 壁纸详情页
│   ├── layout.tsx         # 全局布局
│   ├── page.tsx           # 首页
│   ├── globals.css        # 全局样式
│   ├── sitemap.ts         # SEO sitemap
│   ├── robots.ts          # SEO robots
│   └── not-found.tsx      # 404页面
├── components/            # React组件
│   ├── WallpaperCard.tsx  # 壁纸卡片
│   ├── WallpaperGrid.tsx  # 壁纸网格
│   └── FilterBar.tsx      # 筛选栏
├── data/                  # 数据文件
│   └── wallpapers.json    # 壁纸数据
├── lib/                   # 工具函数
│   └── wallpapers.ts      # 壁纸相关函数
├── types/                 # TypeScript类型定义
│   └── wallpaper.ts       # 壁纸类型
└── next.config.ts         # Next.js配置
```

## 🛠️ 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: TailwindCSS
- **包管理**: pnpm
- **部署**: Vercel
- **SEO**: 内置 metadata API + sitemap + robots.txt

## 📝 使用说明

1. **浏览壁纸**: 在首页浏览所有壁纸，或使用筛选功能找到特定类型的壁纸
2. **搜索功能**: 使用搜索框按关键词查找壁纸
3. **查看详情**: 点击壁纸卡片查看详细信息
4. **下载壁纸**: 点击"前往官方源站下载"按钮，跳转到原始网站进行下载

## ⚖️ 版权声明

- 本站仅为导航站，不存储任何壁纸文件
- 所有壁纸版权归 Nagano 及相关官方渠道所有
- 所有下载链接直接跳转到官方源站
- 请支持正版，遵守相关版权法规

## 🚀 部署

### Vercel 部署

1. Fork 本项目到你的 GitHub
2. 在 [Vercel](https://vercel.com) 中导入项目
3. 自动部署完成

### 其他平台

本项目是标准的 Next.js 应用，支持部署到任何支持 Node.js 的平台：

- Netlify
- Railway
- Render
- 自托管服务器

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

如果你发现了新的官方壁纸资源或有任何改进建议，请：

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目仅用于学习和交流目的。

## 🙏 致谢

- 感谢 [Nagano](https://twitter.com/ngnchiikawa) 创造了如此可爱的吉伊卡哇角色
- 感谢所有官方渠道提供的精美壁纸资源
- 感谢开源社区提供的优秀工具和库
