import React from 'react';
import { Menu, ShoppingBag, Leaf, Coffee, Compass } from 'lucide-react';

interface NavbarProps {
  onOpenCart: () => void;
  cartItemCount: number;
  activeSection: string;
}

export default function Navbar({ onOpenCart, cartItemCount, activeSection }: NavbarProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#fff8f5]/90 backdrop-blur-md shadow-sm border-b border-[#efe0d6]/60">
      <nav className="flex justify-between items-center px-6 md:px-12 py-4 w-full max-w-7xl mx-auto">
        {/* Left Side: Desktop Links / Mobile placeholder */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => scrollTo('story')}
            className={`hidden md:block text-xs font-sans tracking-widest uppercase transition-colors hover:text-[#725a39] ${
              activeSection === 'story' ? 'text-[#725a39] font-semibold' : 'text-[#4e453d]'
            }`}
          >
            Our Story
          </button>
          <button 
            onClick={() => scrollTo('menu')}
            className={`hidden md:block text-xs font-sans tracking-widest uppercase transition-colors hover:text-[#725a39] ${
              activeSection === 'menu' ? 'text-[#725a39] font-semibold' : 'text-[#4e453d]'
            }`}
          >
            Menu
          </button>
        </div>

        {/* Brand Center Title */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="flex flex-col items-center group cursor-pointer"
        >
          <h1 className="font-display text-2xl md:text-3xl tracking-[0.2em] text-[#33210d] font-semibold transition-transform group-hover:scale-[1.01]">
            L'ARTISAN CAFÉ
          </h1>
          <span className="text-[9px] tracking-[0.3em] font-sans text-[#725a39] uppercase font-bold opacity-80 mt-0.5">
            HAUTE BOUTIQUE
          </span>
        </button>

        {/* Right Actions: Find Us Button, Cart Button */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => scrollTo('find-us')}
            className={`hidden md:block text-xs font-sans tracking-widest uppercase transition-colors hover:text-[#725a39] ${
              activeSection === 'find-us' ? 'text-[#725a39] font-semibold' : 'text-[#4e453d]'
            }`}
          >
            Find Us
          </button>

          <button
            id="navbar-cart-btn"
            onClick={onOpenCart}
            className="relative p-2 rounded-full hover:bg-[#efe0d6]/40 transition-colors cursor-pointer text-[#33210d]"
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag size={21} strokeWidth={1.8} />
            {cartItemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#725a39] text-[#fff8f5] font-serif text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border border-[#fff8f5] shadow-sm transform transition-all duration-300 scale-100 animate-pulse">
                {cartItemCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
