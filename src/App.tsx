/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import MenuSection from './components/MenuSection';
import CustomizerModal from './components/CustomizerModal';
import FindUs from './components/FindUs';
import FeedbackNotes from './components/FeedbackNotes';
import CoffeeMatchQuiz from './components/CoffeeMatchQuiz';
import CartDrawer from './components/CartDrawer';
import { MenuItem, CartItem } from './types';
import { Sparkles, MessageCircle, Share2, Mail, Home, MapPin, Coffee, ShoppingBag } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedItemToCustomize, setSelectedItemToCustomize] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Interactive local notification logs
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 2800);
  };

  // Keep track of viewport scroll elements to highlight menu active elements
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const storyEl = document.getElementById('story');
      const menuEl = document.getElementById('menu');
      const findUsEl = document.getElementById('find-us');

      if (findUsEl && scrollY >= findUsEl.offsetTop - windowHeight / 2) {
        setActiveSection('find-us');
      } else if (menuEl && scrollY >= menuEl.offsetTop - windowHeight / 2) {
        setActiveSection('menu');
      } else if (storyEl && scrollY >= storyEl.offsetTop - windowHeight / 2) {
        setActiveSection('story');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart operations
  const handleAddToCart = (customItem: Omit<CartItem, 'cartId'>) => {
    const extrasKey = customItem.extras.map((e) => e.name).sort().join(',');
    const cartId = `${customItem.item.id}-${customItem.temperature}-${customItem.sweetness}-${customItem.milk}-${extrasKey}`;

    setCart((prev) => {
      const existingIdx = prev.findIndex((itm) => itm.cartId === cartId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += customItem.quantity;
        return updated;
      } else {
        return [...prev, { ...customItem, cartId }];
      }
    });

    showToast(`✨ ${customItem.item.name} 이(가) 바스켓에 담겼습니다.`);
  };

  const handleUpdateQuantity = (cartId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((itm) => (itm.cartId === cartId ? { ...itm, quantity } : itm))
    );
  };

  const handleRemoveItem = (cartId: string) => {
    const removedItem = cart.find((x) => x.cartId === cartId);
    setCart((prev) => prev.filter((itm) => itm.cartId !== cartId));
    if (removedItem) {
      showToast(`☕ ${removedItem.item.name} 이(가) 취소되었습니다.`);
    }
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const cartItemCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleShareButton = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator.share({
        title: "L'Artisan Café",
        text: '장인의 커피와 정통 베이커리가 숨을 쉬는 아늑한 도심 속 피난처.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('🔗 카페 링크 주소가 클립보드에 조용히 저장되었습니다.');
    }
  };

  const handleScrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fff8f5] flex flex-col justify-between selection:bg-[#fbdbb0] selection:text-[#765f3d]">
      {/* Decorative Warm Paper Grain Overlay */}
      <div className="grain-overlay" />

      {/* Top Navbar */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        cartItemCount={cartItemCount}
        activeSection={activeSection}
      />

      <main className="flex-1 pb-16 md:pb-0 pt-0">
        {/* Hero Section */}
        <Hero />

        {/* Brand Story Banner */}
        <Story />

        {/* Highly Interactive Bento Grid Inspired Menu */}
        <MenuSection onSelectItem={(item) => setSelectedItemToCustomize(item)} />

        {/* Barista Matching Quiz */}
        <CoffeeMatchQuiz onAddToBag={handleAddToCart} />

        {/* Find Us Seating Reservation Map & Steps router */}
        <FindUs />

        {/* Guestbook notes (Thoughts paper board) */}
        <FeedbackNotes />
      </main>

      {/* FOOTER SYSTEM */}
      <footer className="bg-[#4b3621] text-[#bd9f83] py-16 px-6 relative mt-auto col-span-1 border-t border-[#33210d]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Trademark and details */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="font-display text-2xl md:text-3xl text-[#fedcbe] tracking-[0.15em] font-semibold">
              L&apos;ARTISAN CAFÉ
            </h2>
            <p className="font-sans text-xs text-[#bd9f83]/80 leading-relaxed max-w-sm">
              우리는 매일 반복되는 단조로운 일상 속에서 잠시 멈추고 깊은 쉼을 고를 수 있는 공감각적 침묵을 창조합니다. 한 분만을 위한 바리스타 고압 저속 추출 원두로 극진히 공헌하겠습니다.
            </p>
          </div>

          {/* Secondary navigational nodes */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-[0.25em] font-sans font-black text-[#fedcbe] uppercase">
              NAVIGATION
            </h5>
            <ul className="space-y-2.5 font-sans text-xs">
              <li>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-[#fedcbe] transition-colors cursor-pointer text-left">
                  Daily Specials
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToId('story')} className="hover:text-[#fedcbe] transition-colors cursor-pointer text-left">
                  Our Coffee Story
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToId('menu')} className="hover:text-[#fedcbe] transition-colors cursor-pointer text-left">
                  Premium Baking Oven
                </button>
              </li>
              <li>
                <button onClick={() => handleScrollToId('find-us')} className="hover:text-[#fedcbe] transition-colors cursor-pointer text-left">
                  Sanctuary Seating Reservation
                </button>
              </li>
            </ul>
          </div>

          {/* Social connections share and emails */}
          <div className="space-y-4">
            <h5 className="text-[10px] tracking-[0.25em] font-sans font-black text-[#fedcbe] uppercase">
              CONNECT WITH US
            </h5>
            <div className="flex gap-3">
              <button
                onClick={handleShareButton}
                className="w-10 h-10 rounded-full bg-[#bd9f83]/10 flex items-center justify-center hover:bg-[#bd9f83]/25 hover:text-[#fedcbe] text-[#bd9f83] transition-all cursor-pointer"
                title="공유하기"
              >
                <Share2 size={16} />
              </button>
              <a
                href="mailto:mascotchurch@gmail.com"
                className="w-10 h-10 rounded-full bg-[#bd9f83]/10 flex items-center justify-center hover:bg-[#bd9f83]/25 hover:text-[#fedcbe] text-[#bd9f83] transition-all"
                title="이메일 문의"
              >
                <Mail size={16} />
              </a>
            </div>
            <p className="text-[10px] text-[#bd9f83]/60 font-sans mt-2">
              Inquiries: mascotchurch@gmail.com
            </p>
          </div>
        </div>

        {/* Legal copyrights details bar */}
        <div className="max-w-7xl mx-auto pt-8 mt-12 border-t border-[#bd9f83]/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-sans text-[#bd9f83]/40">
          <p>© 2026 L&apos;ARTISAN CAFÉ. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline transition-all">Privacy Policy</a>
            <a href="#" className="hover:underline transition-all">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* --- MOBILE BOTTOM NAVIGATION BAR (Matching screenshot spec) --- */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-90 flex justify-around items-center px-4 pb-4 pt-2.5 bg-[#fff8f5] shadow-[0_-4px_25px_rgba(75,54,33,0.12)] border-t border-[#efe0d6] rounded-t-2xl">
        <button
          onClick={() => handleScrollToId('home')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-full transition-all duration-150 cursor-pointer ${
            activeSection === 'home'
              ? 'bg-[#4b3621] text-[#fff8f5] font-semibold'
              : 'text-[#4e453d]'
          }`}
        >
          <Home size={18} />
          <span className="text-[10px] font-semibold font-sans">Home</span>
        </button>

        <button
          onClick={() => handleScrollToId('menu')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-full transition-all duration-150 cursor-pointer ${
            activeSection === 'menu'
              ? 'bg-[#4b3621] text-[#fff8f5] font-semibold'
              : 'text-[#4e453d]'
          }`}
        >
          <Coffee size={18} />
          <span className="text-[10px] font-semibold font-sans">Menu</span>
        </button>

        <button
          onClick={() => handleScrollToId('find-us')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-full transition-all duration-150 cursor-pointer ${
            activeSection === 'find-us'
              ? 'bg-[#4b3621] text-[#fff8f5] font-semibold'
              : 'text-[#4e453d]'
          }`}
        >
          <MapPin size={18} />
          <span className="text-[10px] font-semibold font-sans">Find Us</span>
        </button>

        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-full text-[#4e453d] relative transition-all duration-150 cursor-pointer hover:bg-[#efe0d6]/30"
        >
          <span className="relative">
            <ShoppingBag size={18} />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#725a39] text-[#fff8f5] text-[8px] font-serif w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold border border-[#fff8f5] shadow-xs">
                {cartItemCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-semibold font-sans">Cart</span>
        </button>
      </nav>

      {/* Interactive Customizer Modal */}
      {selectedItemToCustomize && (
        <CustomizerModal
          item={selectedItemToCustomize}
          onClose={() => setSelectedItemToCustomize(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Sliding Drawer Cart Bags */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Ambient Toasted Notifications */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-100 w-max pointer-events-none p-2">
        {toastMessage && (
          <div className="bg-[#33210d]/95 backdrop-blur px-5 py-3 rounded-xl shadow-lg border border-[#efe0d6]/30 text-white text-[11px] font-sans font-medium hover:opacity-90 transform transition-transform duration-300 translate-y-0 text-center flex items-center gap-2">
            <Sparkles size={14} className="text-amber-300" />
            {toastMessage}
          </div>
        )}
      </div>

    </div>
  );
}
