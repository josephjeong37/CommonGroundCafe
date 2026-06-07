import React, { useState } from 'react';
import { MENU_ITEMS } from '../data';
import { MenuItem, Category } from '../types';
import { PlusCircle, Flame, Sparkles, Filter, Leaf, Heart } from 'lucide-react';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

export default function MenuSection({ onSelectItem }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const categories: { key: Category; text: string; textEn: string }[] = [
    { key: 'all', text: '전체 보기', textEn: 'Full Menu' },
    { key: 'coffee', text: '스페셜티 커피', textEn: 'Specialty Coffee' },
    { key: 'pastry', text: '프랑스 정통 베이커리', textEn: 'French Pastry' },
    { key: 'tea', text: '아티잔 우롱 & 티', textEn: 'Artisan Tea' },
    { key: 'signature', text: '시그니처 창작', textEn: 'Craft Drinks' }
  ];

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 px-6 bg-[#fff8f5]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Title Grid */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[#efe0d6] pb-6 gap-4">
          <div>
            <span className="text-[10px] text-[#725a39] tracking-[0.2em] font-sans font-bold uppercase block mb-1">
              THE EXQUISITE BLENDS
            </span>
            <h2 className="font-display text-4xl text-[#33210d] font-semibold tracking-wide">
              Signature Menu
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-[#4e453d] italic leading-relaxed">
            계절의 깊은 풍미와 장인의 시간이 영글어 만든 최고의 시그니처 페어링을 제안합니다.
          </p>
        </div>

        {/* Categories Tab Selector with elegant styling */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              id={`category-btn-${cat.key}`}
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-5 py-2.5 rounded-full text-xs font-sans tracking-wide transition-all uppercase cursor-pointer flex flex-col items-center border ${
                selectedCategory === cat.key
                  ? 'bg-[#33210d] text-[#fff8f5] border-[#33210d] shadow-md shadow-[#33210d]/10 font-bold'
                  : 'bg-[#fff1e8]/40 text-[#4e453d] border-[#efe0d6]/70 hover:bg-[#efe0d6]/35'
              }`}
            >
              <span>{cat.text}</span>
              <span className={`text-[9px] lowercase font-light ${selectedCategory === cat.key ? 'text-[#efe0d6]/90' : 'text-[#4e453d]/60'}`}>
                {cat.textEn}
              </span>
            </button>
          ))}
        </div>

        {/* Bento Grid Concept aligned to user design layout */}
        {selectedCategory === 'all' ? (
          /* Custom layout exactly matching user mockup screens! */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4">
            {/* 1. FEATURED ESPRESSO (Spans 8 columns) */}
            {MENU_ITEMS.find(item => item.id === 'espresso') && (
              <div 
                onClick={() => onSelectItem(MENU_ITEMS.find(item => item.id === 'espresso')!)}
                className="md:col-span-8 group relative overflow-hidden rounded-2xl bg-[#f5e5dc]/55 border border-[#efe0d6]/40 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center cursor-pointer hover:shadow-xl hover:shadow-[#33210d]/5 transition-all duration-300"
              >
                <div className="w-full md:w-1/2 overflow-hidden rounded-xl">
                  <img
                    src={MENU_ITEMS.find(item => item.id === 'espresso')!.image}
                    alt="Signature Espresso"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-103 rounded-xl border border-[#efe0d6]/65"
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col h-full justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block bg-[#fbdbb0] text-[#765f3d] px-3.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider">
                      Best Seller
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-[#33210d] font-bold">
                      {MENU_ITEMS.find(item => item.id === 'espresso')!.name}
                    </h3>
                    <p className="font-sans text-xs text-[#4e453d] leading-relaxed">
                      {MENU_ITEMS.find(item => item.id === 'espresso')!.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-baseline pt-4">
                    <span className="font-display text-2xl font-bold text-[#33210d]">
                      ₩{MENU_ITEMS.find(item => item.id === 'espresso')!.price.toLocaleString()}
                    </span>
                    <button className="text-[#33210d] group-hover:text-[#725a39] hover:scale-110 transition-transform">
                      <PlusCircle size={28} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. HAND DRIP (Spans 4 columns) */}
            {MENU_ITEMS.find(item => item.id === 'hand-drip') && (
              <div 
                onClick={() => onSelectItem(MENU_ITEMS.find(item => item.id === 'hand-drip')!)}
                className="md:col-span-4 group bg-[#fff1e8]/60 p-8 rounded-2xl border border-[#efe0d6]/40 flex flex-col justify-between cursor-pointer hover:bg-[#f5e5dc]/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="inline-block bg-[#efe0d6] text-[#4e453d] px-2.5 py-0.5 rounded-full text-[9px] font-sans font-bold uppercase tracking-wider">
                      Barista Choice
                    </span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl text-[#33210d] font-semibold">
                    {MENU_ITEMS.find(item => item.id === 'hand-drip')!.name}
                  </h3>
                  <p className="font-sans text-xs text-[#4e453d]/95 leading-relaxed line-clamp-4">
                    {MENU_ITEMS.find(item => item.id === 'hand-drip')!.description}
                  </p>
                </div>
                <div className="pt-8 mt-auto flex justify-between items-baseline">
                  <span className="font-display text-xl font-bold text-[#33210d]">
                    ₩{MENU_ITEMS.find(item => item.id === 'hand-drip')!.price.toLocaleString()}
                  </span>
                  <span className="text-[10px] uppercase font-sans font-medium text-[#725a39] italic">
                    {MENU_ITEMS.find(item => item.id === 'hand-drip')!.origin}
                  </span>
                </div>
              </div>
            )}

            {/* 3. VANILLA LATTE (Spans 4 columns) */}
            {MENU_ITEMS.find(item => item.id === 'vanilla-latte') && (
              <div 
                onClick={() => onSelectItem(MENU_ITEMS.find(item => item.id === 'vanilla-latte')!)}
                className="md:col-span-4 group bg-[#fff1e8]/60 p-8 rounded-2xl border border-[#efe0d6]/40 flex flex-col justify-between cursor-pointer hover:bg-[#f5e5dc]/40 hover:shadow-xl transition-all duration-300"
              >
                <div className="space-y-4">
                  <h3 className="font-display text-xl md:text-2xl text-[#33210d] font-semibold">
                    {MENU_ITEMS.find(item => item.id === 'vanilla-latte')!.name}
                  </h3>
                  <p className="font-sans text-xs text-[#4e453d]/95 leading-relaxed line-clamp-4">
                    {MENU_ITEMS.find(item => item.id === 'vanilla-latte')!.description}
                  </p>
                </div>
                <div className="pt-8 mt-auto flex justify-between items-baseline">
                  <span className="font-display text-xl font-bold text-[#33210d]">
                    ₩{MENU_ITEMS.find(item => item.id === 'vanilla-latte')!.price.toLocaleString()}
                  </span>
                  <PlusCircle size={22} className="text-[#33210d] group-hover:text-[#725a39] transition-colors" />
                </div>
              </div>
            )}

            {/* 4. FRESH CROISSANT (Spans 8 columns - Reversed images) */}
            {MENU_ITEMS.find(item => item.id === 'croissant') && (
              <div 
                onClick={() => onSelectItem(MENU_ITEMS.find(item => item.id === 'croissant')!)}
                className="md:col-span-8 group relative overflow-hidden rounded-2xl bg-[#f5e5dc]/55 border border-[#efe0d6]/40 p-6 md:p-10 flex flex-col md:flex-row-reverse gap-8 items-center cursor-pointer hover:shadow-xl hover:shadow-[#33210d]/5 transition-all duration-300"
              >
                <div className="w-full md:w-1/2 overflow-hidden rounded-xl">
                  <img
                    src={MENU_ITEMS.find(item => item.id === 'croissant')!.image}
                    alt="Freshly Baked Butter Croissant"
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-103 rounded-xl border border-[#efe0d6]/65"
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col h-full justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="inline-block bg-[#fbdbb0] text-[#765f3d] px-3.5 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-wider">
                      Freshly Baked
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-[#33210d] font-bold">
                      {MENU_ITEMS.find(item => item.id === 'croissant')!.name}
                    </h3>
                    <p className="font-sans text-xs text-[#4e453d] leading-relaxed">
                      {MENU_ITEMS.find(item => item.id === 'croissant')!.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-baseline pt-4">
                    <span className="font-display text-2xl font-bold text-[#33210d]">
                      ₩{MENU_ITEMS.find(item => item.id === 'croissant')!.price.toLocaleString()}
                    </span>
                    <button className="text-[#33210d] group-hover:text-[#725a39] hover:scale-110 transition-transform">
                      <PlusCircle size={28} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Standard list for all other options */}
            {MENU_ITEMS.filter(item => !['espresso', 'hand-drip', 'vanilla-latte', 'croissant'].includes(item.id)).map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="md:col-span-4 group relative overflow-hidden bg-[#fff1e8]/45 border border-[#efe0d6]/30 rounded-2xl flex flex-col cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                <div className="relative overflow-hidden w-full aspect-video">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  {item.tag && (
                    <span className="absolute top-3 left-3 bg-[#33210d] text-[#fff8f5] font-sans text-[8px] tracking-wider px-2 py-0.5 rounded-full uppercase font-semibold border border-[#efe0d6]/30">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-display text-lg font-semibold text-[#33210d]">
                      {item.name}
                    </h4>
                    <p className="font-sans text-[11px] text-[#4e453d]/90 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <span className="font-serif text-base font-bold text-[#33210d]">
                      ₩{item.price.toLocaleString()}
                    </span>
                    <PlusCircle size={20} className="text-[#33210d] group-hover:text-[#725a39] transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Segmented list when a specific Category is focused */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 animate-fade-in">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="group relative overflow-hidden bg-[#f5e5dc]/30 border border-[#efe0d6]/50 rounded-2xl flex flex-col justify-between cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                  {item.tag && (
                    <span className="absolute top-3 left-3 bg-[#725a39] text-[#fff8f5] text-[8px] font-sans px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {item.tag}
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="font-display text-lg text-[#33210d] font-semibold">{item.name}</h4>
                    <span className="text-[10px] text-[#725a39] font-sans uppercase tracking-widest">{item.nameEn}</span>
                    <p className="font-sans text-xs text-[#4e453d] mt-2 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-baseline pt-4">
                    <span className="font-serif text-lg font-bold text-[#33210d]">
                      ₩{item.price.toLocaleString()}
                    </span>
                    <button className="text-[#33210d] group-hover:text-[#725a39] hover:scale-105 transition-transform">
                      <PlusCircle size={22} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
