import React from 'react';
import { ChevronDown, Coffee, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background Image Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDViYRuG2vw3oJr0Zc3G503T6_VAmYjMbtakLaNbOIKUarBAUFJSnupRjm3gyQZorErtPS21MUSbtG1OM9ZfpsTe5rVlMHBc5wPw-QWLp7x56PthA7tEf8cmW4ALsIZXdUDlZ_8GsX6Ij1iZ9bEc-9ZLLqSNi2HolCtJtqwv5iEKrANMin_jgJGfEZnPpdquBzN44yk3qQkxiBYcrPpqggFag0gaa5IMO58P-qW_Gj3NKwNLBd5RERJmbWu4SFJPD-eBET7mgAGcVQ"
          alt="Warm espresso extract dripping into an organic ceramic cup"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover brightness-[0.55] scale-102 transform transition-transform duration-[12s] ease-out-quad select-none"
        />
        {/* Soft, Warm Coffee Vignette & Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#33210d]/45 via-transparent to-[#fff8f5]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#33210d]/20 via-transparent to-[#33210d]/20" />
      </div>

      {/* Floating Center Overlay Elements */}
      <div className="relative z-10 text-center px-6 flex flex-col items-center gap-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center gap-2 mb-2"
        >
          <span className="h-[1px] w-8 bg-[#efe0d6]/60" />
          <p className="text-[10px] md:text-xs font-sans tracking-[0.3em] text-[#efe0d6] uppercase font-bold">
            D&apos;ART ET DE ROASTING
          </p>
          <span className="h-[1px] w-8 bg-[#efe0d6]/60" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-display text-4xl md:text-6xl text-[#fff8f5] tracking-wide leading-[1.2] font-semibold drop-shadow"
        >
          한 잔에 담긴 고요한 평온함
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="font-sans text-sm md:text-base text-[#fff8f5]/90 max-w-lg leading-relaxed font-light mt-2"
        >
          프랑스 정통 베이커리와 엄선된 스페셜티 커피가 어우러진
          <br />
          도심 속 당신만을 위한 가장 정직한 사색의 안식처를 만나보세요.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="pt-4"
        >
          <button
            id="hero-see-menu-btn"
            onClick={handleScrollToMenu}
            className="inline-flex items-center justify-center min-h-[48px] px-8 bg-[#725a39] text-[#fff8f5] font-sans text-xs tracking-[0.2em] uppercase rounded-full hover:bg-[#33210d] active:scale-95 transition-all duration-300 hover:shadow-lg hover:shadow-[#33210d]/20 border border-[#efe0d6]/50"
          >
            메뉴 보기
          </button>
        </motion.div>
      </div>

      {/* Downward jump clue */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 animate-bounce cursor-pointer z-10" onClick={handleScrollToMenu}>
        <span className="text-[9px] font-sans tracking-widest text-[#4e453d] uppercase font-semibold">
          Scroll Down
        </span>
        <ChevronDown size={18} className="text-[#4e453d]" />
      </div>
    </section>
  );
}
