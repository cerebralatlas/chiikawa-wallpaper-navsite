import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import Navigation from "@/components/Navigation";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "吉伊卡哇壁纸导航站",
  description: "收集整理吉伊卡哇官方壁纸资源，提供便捷的导航和下载服务。包含吉伊、哈奇瓦雷、兔兔、小八等角色的精美壁纸。",
  keywords: "吉伊卡哇,chiikawa,壁纸,哈奇瓦雷,兔兔,小八,官方壁纸",
  authors: [{ name: "Chiikawa Wallpaper Nav" }],
  openGraph: {
    title: "吉伊卡哇壁纸导航站",
    description: "收集整理吉伊卡哇官方壁纸资源",
    type: "website",
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "吉伊卡哇壁纸导航站",
    description: "收集整理吉伊卡哇官方壁纸资源",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${inter.variable} font-sans antialiased bg-gradient-to-br from-pink-50 to-blue-50 min-h-screen`}
      >
        <header className="bg-white/80 backdrop-blur-sm border-b border-pink-200 sticky top-0 z-50 relative">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold text-pink-600 hover:text-pink-700 transition-colors">
                🌸 吉伊卡哇壁纸导航站
              </Link>
              <Navigation />
            </div>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
        <footer className="bg-white/80 backdrop-blur-sm border-t border-pink-200 mt-16">
          <div className="container mx-auto px-4 py-8 text-center text-gray-600">
            <p className="mb-2">© 2024 吉伊卡哇壁纸导航站</p>
            <p className="text-sm">本站仅为导航站，所有壁纸版权归原作者所有</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
