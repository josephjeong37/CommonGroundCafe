import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, ShoppingBag, Trash2, CheckCircle, Table, ArrowRight, CornerDownRight, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, quantity: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [isDineIn, setIsDineIn] = useState<boolean>(true);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'receipt'>('cart');
  const [orderId, setOrderId] = useState<string>('');
  const [prepareProgress, setPrepareProgress] = useState(10);

  // Subtotal calculations
  const subtotal = cartItems.reduce((acc, curr) => acc + curr.pricePerItem * curr.quantity, 0);
  const tax = Math.round(subtotal * 0.1);
  const serviceCharge = isDineIn ? 0 : 500; // Eco packing fee if take-out
  const totalPrice = subtotal + tax + serviceCharge;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    const randomizedId = `L-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(randomizedId);
    setCheckoutStep('receipt');

    // Simulate barista brewing progress bar
    setPrepareProgress(10);
    const interval = setInterval(() => {
      setPrepareProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 15;
      });
    }, 1500);
  };

  const handleConfirmDone = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex justify-end">
        {/* Backdrop click close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-[#33210d]/40 backdrop-blur-xs cursor-pointer"
          onClick={onClose}
        />

        {/* Dynamic Drawer content */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="relative w-full max-w-md bg-[#fff8f5] h-full shadow-2xl flex flex-col justify-between border-l border-[#efe0d6] z-10"
        >
          {/* Header */}
          <div className="p-6 border-b border-[#efe0d6] flex justify-between items-center bg-[#fff8f5]/95 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-[#725a39]" />
              <h3 className="font-display text-xl text-[#33210d] font-bold">
                {checkoutStep === 'cart' ? '주문 바스켓 (Cart Bag)' : '장인의 영수증 (Receipt)'}
              </h3>
            </div>
            <button
              id="close-cart-drawer-btn"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-[#efe0d6]/50 text-text-muted transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Core scroll view */}
          <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
            {checkoutStep === 'cart' ? (
              cartItems.length === 0 ? (
                /* EMPTY BASKET CHOKING STATE */
                <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#f5e5dc] flex items-center justify-center text-[#725a39]">
                    <ShoppingBag size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="font-display text-lg text-[#33210d] font-semibold">바스켓이 조용히 비어 있습니다</h4>
                    <p className="font-sans text-xs text-[#4e453d] mt-2 leading-relaxed">
                      L&apos;Artisan Cafe의 시그니처 에스프레소나 갓 구운 무화과 베이커리를 추가해보세요.
                    </p>
                  </div>
                </div>
              ) : (
                /* CART CHIPS LIST */
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.cartId}
                      className="p-4 rounded-xl bg-white border border-[#efe0d6] space-y-3 relative overflow-hidden group hover:shadow-xs transition-shadow"
                    >
                      {/* Top main name */}
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h4 className="font-display font-medium text-sm text-[#33210d]">{item.item.name}</h4>
                          <span className="text-[10px] text-[#725a39] font-sans font-medium uppercase tracking-widest">{item.item.nameEn}</span>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.cartId)}
                          className="p-1 rounded text-red-700 hover:bg-red-50 transition-colors"
                          title="삭제"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      {/* Option custom breakdown tags */}
                      <div className="space-y-1.5 text-[10px] font-sans text-text-muted border-l border-[#efe0d6] pl-2.5">
                        <p className="flex items-center gap-1">
                          <span className="font-semibold text-[#725a39]">온도:</span>
                          <span>{item.temperature === 'Hot' ? '따뜻하게 (Warm)' : '아이스 (Iced)'}</span>
                        </p>
                        {item.item.options.sweetnessLevels && (
                          <p className="flex items-center gap-1">
                            <span className="font-semibold text-[#725a39]">당도:</span>
                            <span>{item.sweetness}</span>
                          </p>
                        )}
                        {item.item.options.milkTypes && (
                          <p className="flex items-center gap-1">
                            <span className="font-semibold text-[#725a39]">우유:</span>
                            <span>{item.milk}</span>
                          </p>
                        )}
                        {item.extras.length > 0 && (
                          <div className="flex flex-wrap gap-1 items-center">
                            <span className="font-semibold text-[#725a39]">추가:</span>
                            {item.extras.map((ex) => (
                              <span key={ex.name} className="bg-[#fff1e8] text-[#33210d] px-1 py-0.5 rounded text-[9px] border border-[#efe0d6]/70">
                                {ex.name}
                              </span>
                            ))}
                          </div>
                        )}
                        {item.customNote && (
                          <p className="flex items-start gap-1 text-[9px] text-[#725a39] font-serif border border-[#fbebe1] bg-[#fff8f5] p-1 rounded mt-1 italic">
                            <CornerDownRight size={10} className="mt-0.5" />
                            <span>요청: &quot;{item.customNote}&quot;</span>
                          </p>
                        )}
                      </div>

                      {/* Quantity & interactive prices */}
                      <div className="flex justify-between items-center pt-2.5 border-t border-[#efe0d6]/40">
                        <span className="font-serif text-xs font-semibold text-[#33210d]">
                          ₩{(item.pricePerItem * item.quantity).toLocaleString()}
                        </span>
                        
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, Math.max(1, item.quantity - 1))}
                            className="w-6 h-6 rounded border border-[#efe0d6] text-[#33210d] flex items-center justify-center font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="w-5 text-center font-serif text-xs font-bold text-primary">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.cartId, item.quantity + 1)}
                            className="w-6 h-6 rounded border border-[#efe0d6] text-[#33210d] flex items-center justify-center font-bold text-xs"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              /* CHEKCOUT COMPLETED VINTAGE THERMAL RECEIPT DISPLAY */
              <div className="space-y-6">
                <motion.div
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ type: 'spring', delay: 0.1 }}
                  className="bg-white border-2 border-dashed border-[#80756c] p-6 font-mono text-xs text-[#221a14] space-y-4 shadow-md leading-relaxed rounded-md"
                >
                  <div className="text-center font-bold space-y-1">
                    <p className="text-sm">*** L'ARTISAN CAFE ***</p>
                    <p className="text-[10px] font-normal font-sans">고양시 고요역 2번출구 고요로 123</p>
                    <p className="text-[10px] font-normal">TEL: 02-1234-5678</p>
                    <p className="border-t border-dashed border-gray-400 my-2" />
                    <p className="text-base text-primary font-serif">☕ 주문 완료 영수증 ☕</p>
                    <p className="text-[11px] font-sans text-secondary">대단히 감사드립니다</p>
                  </div>

                  <div className="space-y-1.5 pt-2 text-[11px]">
                    <div className="flex justify-between">
                      <span>주문번호 (Order #):</span>
                      <span className="font-bold text-[#33210d]">{orderId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>주문 유형 (Type):</span>
                      <span className="bg-[#fbdbb0] text-[#765f3d] px-2 py-0.5 rounded text-[10px] font-sans font-bold">
                        {isDineIn ? '매장 식사 (Dine-in)' : '포장 테이크아웃'}
                      </span>
                    </div>
                    {isDineIn && (
                      <div className="flex justify-between text-yellow-800 bg-amber-50 p-1.5 rounded border border-amber-100 font-sans text-[10px]">
                        <span className="flex items-center gap-1"><Table size={12} /> 가점선 특별 배치석:</span>
                        <span className="font-bold">Window Nook 정원 명당</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>발행 시각 (Time):</span>
                      <span className="font-semibold text-[#4e453d]">2026-06-07 13:02 UTC</span>
                    </div>
                  </div>

                  <hr className="border-t border-dashed border-gray-300 my-3" />

                  {/* Receipt Items breakdown */}
                  <div className="space-y-3 pt-1">
                    {cartItems.map((item) => (
                      <div key={item.cartId} className="space-y-1 text-[11px]">
                        <div className="flex justify-between">
                          <span className="font-bold">{item.item.name} x {item.quantity}</span>
                          <span>₩{(item.pricePerItem * item.quantity).toLocaleString()}</span>
                        </div>
                        <div className="pl-3 text-[10px] text-gray-500">
                          - {item.temperature} / {item.sweetness} / {item.milk}
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr className="border-t border-dashed border-gray-300 my-3" />

                  {/* Calculations details */}
                  <div className="space-y-1 text-[11px] font-sans">
                    <div className="flex justify-between">
                      <span>주문 금액 합계 (Subtotal):</span>
                      <span>₩{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>부가 가치세 (VAT 10%):</span>
                      <span>₩{tax.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>서비스/친환경봉투 요금:</span>
                      <span>₩{serviceCharge.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-[#33210d] pt-2 border-t border-dashed border-gray-300 mt-2 font-mono">
                      <span>총 결제금액 (Total Paid):</span>
                      <span className="text-sm text-primary font-bold">₩{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>

                  <hr className="border-t-2 border-dashed border-[#80756c] my-4" />

                  {/* Live preparation queue bar helper */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-sans font-bold text-secondary">
                      <span>💻 실시간 바리스타 추출 제조 대기</span>
                      <span>{prepareProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden border border-gray-300">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${prepareProgress}%` }}
                        className="bg-[#725a39] h-full"
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                    <p className="text-[10px] text-gray-500 text-center font-sans mt-2">
                      {prepareProgress < 100
                        ? '바리스타가 스페셜티 우롱과 AOP 버터 뽈 오븐을 다듬는 중입니다...'
                        : '🎉 완벽히 제조되었습니다! 바 카운터에서 영수증을 보여주세요.'}
                    </p>
                  </div>
                </motion.div>
              </div>
            )}
          </div>

          {/* Bottom Billing Details and Action buttons */}
          {checkoutStep === 'cart' ? (
            cartItems.length > 0 && (
              <div className="p-6 bg-[#f5e5dc]/50 border-t border-[#efe0d6] space-y-4">
                {/* Dine in option toggle badge selectors */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsDineIn(true)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-sans tracking-tight font-bold flex items-center justify-center gap-2 border cursor-pointer ${
                      isDineIn
                        ? 'bg-[#33210d] text-[#fff8f5] border-[#33210d] shadow-xs'
                        : 'bg-white border-[#efe0d6] text-[#4e453d]'
                    }`}
                  >
                    🏡 매장 식사 (Dine-in)
                  </button>
                  <button
                    onClick={() => setIsDineIn(false)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-sans tracking-tight font-bold flex items-center justify-center gap-2 border cursor-pointer ${
                      !isDineIn
                        ? 'bg-[#33210d] text-[#fff8f5] border-[#33210d] shadow-xs'
                        : 'bg-white border-[#efe0d6] text-[#4e453d]'
                    }`}
                  >
                    🎒 테이크아웃 (To-Go)
                  </button>
                </div>

                {/* Sub Total breakdowns */}
                <div className="space-y-1.5 text-xs font-sans text-text-muted">
                  <div className="flex justify-between">
                    <span>선택 메뉴 합계:</span>
                    <span className="font-serif">₩{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>세금 (VAT 10% 포함):</span>
                    <span className="font-serif">₩{tax.toLocaleString()}</span>
                  </div>
                  {!isDineIn && (
                    <div className="flex justify-between text-amber-800 font-semibold font-serif">
                      <span>친환경 종이컵 봉투 패키징:</span>
                      <span>+₩500</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm font-bold text-primary pt-3 border-t border-[#efe0d6] mt-3">
                    <span>총 결제 예상금액:</span>
                    <span className="font-serif text-lg font-black text-primary">₩{totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {/* Button actions checkout */}
                <button
                  id="checkout-confirm-btn"
                  onClick={handleCheckout}
                  className="w-full min-h-[48px] bg-[#33210d] text-[#fff8f5] hover:bg-secondary rounded-full text-xs font-sans font-bold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2"
                >
                  장인께 주문 요청하기
                  <ArrowRight size={14} />
                </button>
              </div>
            )
          ) : (
            <div className="p-6 bg-[#f5e5dc]/40 border-t border-[#efe0d6]">
              <button
                id="receipt-confirm-done-btn"
                onClick={handleConfirmDone}
                className="w-full min-h-[48px] bg-primary text-surface-cream hover:bg-primary/95 rounded-full text-xs font-sans font-bold tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2"
              >
                맛있게 쉼표 찍기
                <CheckCircle size={15} />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
