'use client';

import { useState, useEffect } from 'react';
import { WallpaperFilters } from '@/types/wallpaper';
import { sourceLabels, characterLabels } from '@/lib/wallpapers';

interface FilterBarProps {
  onFiltersChange: (filters: WallpaperFilters) => void;
}

export default function FilterBar({ onFiltersChange }: FilterBarProps) {
  const [search, setSearch] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('');
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>([]);

  useEffect(() => {
    onFiltersChange({
      search: search || undefined,
      source: selectedSource || undefined,
      characters: selectedCharacters.length > 0 ? selectedCharacters : undefined,
    });
  }, [search, selectedSource, selectedCharacters, onFiltersChange]);

  const handleCharacterToggle = (character: string) => {
    setSelectedCharacters(prev => 
      prev.includes(character)
        ? prev.filter(c => c !== character)
        : [...prev, character]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedSource('');
    setSelectedCharacters([]);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
      {/* 搜索框 */}
      <div className="mb-6">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
          搜索壁纸
        </label>
        <div className="relative">
          <input
            type="text"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索标题、描述或标签..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-colors"
          />
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            🔍
          </div>
        </div>
      </div>

      {/* 来源筛选 */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          来源
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedSource('')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedSource === ''
                ? 'bg-pink-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            全部
          </button>
          {Object.entries(sourceLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSelectedSource(selectedSource === key ? '' : key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedSource === key
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 角色筛选 */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          角色
        </label>
        <div className="flex flex-wrap gap-2">
          {Object.entries(characterLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => handleCharacterToggle(key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCharacters.includes(key)
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 清除筛选 */}
      <div className="flex justify-between items-center">
        <button
          onClick={clearFilters}
          className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
        >
          清除所有筛选
        </button>
        <div className="text-sm text-gray-500">
          {(search || selectedSource || selectedCharacters.length > 0) && (
            <span>已应用筛选条件</span>
          )}
        </div>
      </div>
    </div>
  );
}
