import React from 'react';
import { Sparkles, CalendarRange, MapPin } from 'lucide-react';

export default function Story() {
  return (
    <section id="story" className="py-24 px-6 bg-[#fff8f5] border-b border-[#efe0d6]/50">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        {/* Top brand stamp */}
        <div className="flex justify-center items-center gap-1.5 opacity-65">
          <span className="w-1 h-1 bg-[#725a39] rounded-full animate-pulse" />
          <p className="text-[#33210d] font-sans text-xs tracking-[0.25em] uppercase font-bold">
            Tradition &amp; Peace
          </p>
          <span className="w-1 h-1 bg-[#725a39] rounded-full animate-pulse" />
        </div>

        {/* Story Main Title */}
        <h3 className="font-display text-3xl md:text-4xl text-[#33210d] font-semibold tracking-wide">
          장인의 손길이 닿은 예술
        </h3>

        {/* Narrative spacing */}
        <div className="max-w-2xl mx-auto relative px-4 md:px-8">
          {/* Subtle stylish quote graphic */}
          <span className="absolute -top-3 left-0 text-5xl font-serif text-[#efe0d6] select-none pointer-events-none">
            “
          </span>
          
          <p className="font-display text-lg md:text-xl text-[#4e453d] leading-relaxed italic pt-4">
            최고의 재료는 서두르지 않는 시간입니다. 우리는 매일 아침 가장 정직한 온도로 커피를 내리고, 가장 섬세한 결로 크루아상을 굽습니다.
          </p>
          
          <span className="absolute -bottom-10 right-4 text-5xl font-serif text-[#efe0d6] select-none pointer-events-none">
            ”
          </span>
        </div>

        {/* Details and badges of craftsmanship */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16 max-w-3xl mx-auto">
          <div className="p-5 rounded-xl bg-[#fff1e8]/75 border border-[#efe0d6]/30 text-center">
            <div className="w-10 h-10 rounded-full bg-[#725a39]/10 text-[#725a39] flex items-center justify-center mx-auto mb-3">
              <CalendarRange size={18} />
            </div>
            <h4 className="font-display text-sm font-semibold text-[#33210d]">매일 아침의 헌신</h4>
            <p className="font-sans text-xs text-[#4e453d] mt-1.5 leading-relaxed">
              당일 새벽 4시, 완벽한 풍미를 내기 위해 바리스타와 페이스트리 셰프의 고요한 작업이 시작됩니다.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#fff1e8]/75 border border-[#efe0d6]/30 text-center">
            <div className="w-10 h-10 rounded-full bg-[#725a39]/10 text-[#725a39] flex items-center justify-center mx-auto mb-3">
              <Sparkles size={18} />
            </div>
            <h4 className="font-display text-sm font-semibold text-[#33210d]">엄선된 AOP 재료</h4>
            <p className="font-sans text-xs text-[#4e453d] mt-1.5 leading-relaxed">
              프랑스 정부 품질 인증 AOP 버터와 하이 마운틴 스페셜티 예가체프 싱글 오리진 등 최고의 식재료만 다룹니다.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-[#fff1e8]/75 border border-[#efe0d6]/30 text-center">
            <div className="w-10 h-10 rounded-full bg-[#725a39]/10 text-[#725a39] flex items-center justify-center mx-auto mb-3">
              <MapPin size={18} />
            </div>
            <h4 className="font-display text-sm font-semibold text-[#33210d]">비밀스런 다락방 서재</h4>
            <p className="font-sans text-xs text-[#4e453d] mt-1.5 leading-relaxed">
              클래식 재즈 선율과 아늑한 목재 서재가 가득해, 바쁜 현대인들의 안식을 보장하는 평화로운 은신처입니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
