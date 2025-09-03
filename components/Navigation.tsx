'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigationItems = [
  { href: '/', label: '首页', icon: '🏠' },
  { href: '/characters', label: '角色介绍', icon: '🐹' },
  { href: '/about', label: '关于', icon: 'ℹ️' },
  { href: '/disclaimer', label: '免责声明', icon: '⚖️' },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* 桌面端导航 */}
      <nav className="hidden md:flex space-x-6">
        {navigationItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`transition-colors ${
              pathname === item.href
                ? 'text-pink-600 font-medium'
                : 'text-gray-600 hover:text-pink-600'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* 移动端菜单按钮 */}
      <button
        className="md:hidden text-gray-600 hover:text-pink-600 transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="打开菜单"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isMobileMenuOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {/* 移动端菜单 */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-pink-200 shadow-lg md:hidden z-40">
          <nav className="container mx-auto px-4 py-4">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    pathname === item.href
                      ? 'bg-pink-100 text-pink-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-pink-600'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-lg">{item.icon}</span>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
