import React, { useState, useEffect } from 'react';
import { MenuItem, CartItem } from '../types';
import { X, Check, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: Omit<CartItem, 'cartId'>) => void;
}

export default function CustomizerModal({ item, onClose, onAddToCart }: CustomizerModalProps) {
  if (!item) return null;

  const hasTemp = item.options.temperatures && item.options.temperatures.length > 0;
  const hasSweetness = item.options.sweetnessLevels && item.options.sweetnessLevels.length > 0;
  const hasMilk = item.options.milkTypes && item.options.milkTypes.length > 0;
  const hasExtras = item.options.extras && item.options.extras.length > 0;

  // Option states
  const [temperature, setTemperature] = useState<'Hot' | 'Iced'>('Hot');
  const [sweetness, setSweetness] = useState<'Sugar-free' | 'Less sweet' | 'Standard' | 'Extra sweet'>('Standard');
  const [milk, setMilk] = useState<'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'No Milk'>('Whole Milk');
  const [selectedExtras, setSelectedExtras] = useState<{ name: string; price: number }[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [customNote, setCustomNote] = useState<string>('');
  const [isSuccessFeedback, setIsSuccessFeedback] = useState<boolean>(false);

  // Auto set first temperature if available
  useEffect(() => {
    if (hasTemp && !item.options.temperatures.includes(temperature)) {
      setTemperature(item.options.temperatures[0]);
    }
  }, [item]);

  // Compute live price
  const basePrice = item.price;
  const extrasCost = selectedExtras.reduce((acc, curr) => acc + curr.price, 0);
  const costPerUnit = basePrice + extrasCost;
  const totalCost = costPerUnit * quantity;

  const handleToggleExtra = (extra: { name: string; price: number }) => {
    setSelectedExtras((prev) =>
      prev.some((x) => x.name === extra.name)
        ? prev.filter((x) => x.name !== extra.name)
        : [...prev, extra]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      item,
      quantity,
      temperature,
      sweetness: hasSweetness ? sweetness : 'Standard',
      milk: hasMilk ? milk : 'No Milk',
      extras: selectedExtras,
      pricePerItem: costPerUnit,
      customNote: customNote.trim() || undefined,
    });

    setIsSuccessFeedback(true);
    setTimeout(() => {
      setIsSuccessFeedback(false);
      onClose();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm">
        {/* Backdrop click */}
        <div className="absolute inset-0" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-lg overflow-hidden bg-surface-cream rounded-2xl shadow-xl max-h-[85vh] flex flex-col border border-accent"
        >
          {/* Header */}
          <div className="sticky top-0 bg-surface-cream/95 backdrop-blur-md px-6 py-4 border-b border-accent flex justify-between items-center z-10">
            <div>
              <p className="text-xs text-secondary font-sans tracking-widest uppercase font-semibold">
                {item.category.toUpperCase()} CUSTOMIZER
              </p>
              <h3 className="font-display text-2xl text-primary font-bold mt-0.5">{item.name}</h3>
            </div>
            <button
              id="close-customizer-btn"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-surface-cream-high text-primary/70 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
            {/* Visual Item Hero in Modal */}
            <div className="flex gap-4 items-center p-4 rounded-xl bg-surface-cream-low border border-accent/60">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-lg object-cover border border-accent shadow-sm"
              />
              <div className="flex-1">
                <span className="text-secondary font-serif text-lg font-bold">
                  ₩{item.price.toLocaleString()}
                </span>
                <p className="text-xs text-text-muted mt-1 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Customizer Option Blocks */}
            <div className="space-y-5">
              {/* Temperature block */}
              {hasTemp && (
                <div className="space-y-2">
                  <label className="text-xs font-sans tracking-wider text-text-muted font-bold block">
                    온도 선택 (Temperature)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {item.options.temperatures.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTemperature(t)}
                        className={`py-2.5 px-4 rounded-xl text-sm font-sans flex items-center justify-center gap-2 border transition-all ${
                          temperature === t
                            ? 'bg-primary text-surface-cream border-primary shadow-sm'
                            : 'bg-surface-cream-low border-accent/60 text-text-dark hover:bg-surface-cream-high'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            t === 'Hot' ? 'bg-red-400' : 'bg-blue-400'
                          }`}
                        />
                        {t === 'Hot' ? '따뜻하게 (Warm)' : '시원하게 (Iced)'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sweetness Block */}
              {hasSweetness && (
                <div className="space-y-2">
                  <label className="text-xs font-sans tracking-wider text-text-muted font-bold block">
                    당도 조절 (Sweetness)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {item.options.sweetnessLevels?.map((sw) => (
                      <button
                        key={sw}
                        type="button"
                        onClick={() => setSweetness(sw)}
                        className={`py-2 px-3 rounded-lg text-xs font-sans text-left flex justify-between items-center border transition-all ${
                          sweetness === sw
                            ? 'bg-secondary text-white border-secondary font-semibold'
                            : 'bg-surface-cream-low border-accent/50 text-text-muted hover:bg-surface-cream-high'
                        }`}
                      >
                        <span>
                          {sw === 'Sugar-free' && '무가당 (0%)'}
                          {sw === 'Less sweet' && '덜 달게 (50%)'}
                          {sw === 'Standard' && '기본 당도 (100%)'}
                          {sw === 'Extra sweet' && '더 달게 (120%)'}
                        </span>
                        {sweetness === sw && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Milk Option Block */}
              {hasMilk && (
                <div className="space-y-2">
                  <label className="text-xs font-sans tracking-wider text-text-muted font-bold block">
                    우유 옵션 (Milk Choice)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {item.options.milkTypes?.map((mk) => (
                      <button
                        key={mk}
                        type="button"
                        onClick={() => setMilk(mk)}
                        className={`py-2 px-3 rounded-lg text-xs font-sans text-left flex justify-between items-center border transition-all ${
                          milk === mk
                            ? 'bg-secondary text-white border-secondary font-semibold'
                            : 'bg-surface-cream-low border-accent/50 text-text-muted hover:bg-surface-cream-high'
                        }`}
                      >
                        <span>
                          {mk === 'Whole Milk' && '일반 우유 (Whole Milk)'}
                          {mk === 'Oat Milk' && '귀리 오트유 (+₩500)'}
                          {mk === 'Almond Milk' && '아몬드유 (+₩500)'}
                          {mk === 'No Milk' && '우유 없음 (No Milk)'}
                        </span>
                        {milk === mk && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Extras Block */}
              {hasExtras && (
                <div className="space-y-2">
                  <label className="text-xs font-sans tracking-wider text-text-muted font-bold block">
                    바리스타 추가 옵션 (Barista Extras)
                  </label>
                  <div className="space-y-2">
                    {item.options.extras?.map((extra) => {
                      const isSelected = selectedExtras.some((x) => x.name === extra.name);
                      return (
                        <button
                          key={extra.name}
                          type="button"
                          onClick={() => handleToggleExtra(extra)}
                          className={`w-full py-2.5 px-4 rounded-xl text-xs font-sans flex items-center justify-between border transition-all ${
                            isSelected
                              ? 'bg-surface-cream-high border-secondary text-primary font-semibold shadow-sm'
                              : 'bg-surface-cream-low border-accent/40 text-text-muted hover:bg-surface-cream-high'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div className={`w-4 h-4 rounded flex items-center justify-center border ${isSelected ? 'bg-secondary border-secondary text-white' : 'border-accent/80'}`}>
                              {isSelected && <Check size={12} />}
                            </div>
                            <span>
                              {extra.name === 'Espresso Shot' && '에스프레소 샷 추가'}
                              {extra.name === 'Artisan Cream Topping' && '수제 생크림 토핑'}
                              {extra.name === 'Vanilla Bean Drizzle' && '유기농 바닐라 시럽 추가'}
                              {extra.name === 'Premium Butter Slice' && '고소한 이즈니 버터 추가'}
                              {extra.name === 'Artisanal Fig Jam' && '새콤달콤 무화과 잼 발림'}
                              {extra.name === 'Whipped Valrhona ganache' && '꾸덕한 발로나 초코크림'}
                              {extra.name === 'Extra Matcha Powder Dust' && '유기농 제주 말차 가루 듬뿍'}
                            </span>
                          </div>
                          <span className="text-secondary font-semibold font-serif">
                            +₩{extra.price.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Custom Barista Message Note */}
              <div className="space-y-2">
                <label className="text-xs font-sans tracking-wider text-text-muted font-bold block">
                  바리스타께 전할 메시지 (Custom Request)
                </label>
                <input
                  type="text"
                  maxLength={50}
                  placeholder="예: 얼음 적게 요청드립니다, 따뜻하게 데워주세요"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full text-xs font-sans p-3 bg-surface-cream-low border border-accent/60 rounded-xl focus:outline-none focus:border-secondary transition-colors text-text-dark"
                />
              </div>

              {/* Quantity selector */}
              <div className="flex items-center justify-between pt-4 border-t border-accent/50">
                <span className="text-xs font-sans font-bold text-text-muted">수량 선택 (Quantity)</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-8 h-8 rounded-full border border-accent text-text-dark disabled:opacity-40 hover:bg-surface-cream-high flex items-center justify-center transition-colors font-bold text-lg"
                  >
                    -
                  </button>
                  <span className="w-6 text-center font-serif text-lg font-bold text-primary">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-full border border-accent text-text-dark hover:bg-surface-cream-high flex items-center justify-center transition-colors font-bold text-lg"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Footer Action Buy Panel */}
          <div className="sticky bottom-0 bg-surface-cream-high p-4 border-t border-accent flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-[10px] text-text-muted tracking-wide font-sans font-medium uppercase">
                총 합계 금액 (Estimated Total)
              </span>
              <span className="font-serif text-2xl font-bold text-primary">
                ₩{totalCost.toLocaleString()}
              </span>
            </div>
            <button
              id="confirm-customizer-add-btn"
              type="submit"
              onClick={handleSubmit}
              disabled={isSuccessFeedback}
              className="flex-1 min-h-[48px] bg-primary text-surface-cream hover:bg-primary/95 text-xs font-sans font-bold tracking-widest uppercase rounded-full transition-all active:scale-[0.98] shadow-md shadow-primary/15 flex items-center justify-center gap-2"
            >
              {isSuccessFeedback ? (
                <>
                  <ShieldCheck size={18} className="text-emerald-400" />
                  바스켓에 추가 완료
                </>
              ) : (
                '주문 바스켓에 담기'
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
