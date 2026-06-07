import React, { useState } from 'react';
import { MATCH_QUIZ } from '../data';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data';
import { Coffee, HelpCircle, Heart, Flame, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CoffeeMatchQuizProps {
  onAddToBag: (cartItem: Omit<CartItem, 'cartId'>) => void;
}

export default function CoffeeMatchQuiz({ onAddToBag }: CoffeeMatchQuizProps) {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [quizScores, setQuizScores] = useState<Record<string, number>>({});
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);
  const [recommendedBundle, setRecommendedBundle] = useState<{
    drink: MenuItem;
    pastry: MenuItem;
    title: string;
    vibeReason: string;
    bundlePrice: number;
  } | null>(null);
  const [quizAddedToCart, setQuizAddedToCart] = useState(false);

  const handleAnswerSelect = (pointsFor: string) => {
    // Keep track of counts
    const newScores = { ...quizScores };
    newScores[pointsFor] = (newScores[pointsFor] || 0) + 1;
    setQuizScores(newScores);

    if (currentQuestionIdx < MATCH_QUIZ.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      // Completed, calculate favorite profile
      setIsQuizCompleted(true);
      calculateBestRecommendation(newScores);
    }
  };

  const calculateBestRecommendation = (scores: Record<string, number>) => {
    let bestItemId = 'espresso';
    let highestCount = -1;

    for (const [id, value] of Object.entries(scores)) {
      if (value > highestCount) {
        highestCount = value;
        bestItemId = id;
      }
    }

    // Pair items up matching the user preference
    let recommendedDrink = MENU_ITEMS.find((x) => x.id === 'espresso')!;
    let recommendedPastry = MENU_ITEMS.find((x) => x.id === 'croissant')!;
    let title = '안식의 아메리칸 아그레망 세트';
    let vibeReason = '오늘 완벽히 가라앉은 고요와 무겁게 누르는 초콜릿 풍미가 필요하시네요. 정성스런 시그니처 에스프레소와 겹겹이 고소한 크루아상을 강력 추천합니다.';
    
    if (bestItemId === 'croissant' || bestItemId === 'espresso') {
      recommendedDrink = MENU_ITEMS.find((x) => x.id === 'espresso')!;
      recommendedPastry = MENU_ITEMS.find((x) => x.id === 'croissant')!;
      title = '장인의 초코렛 에스프레소 & 크루아상 앙상블';
      vibeReason = '지친 일상에 수려한 버터 결의 크루아상 한 점과 달고 묵직한 이즈 에스프레소의 농밀함이 우아하게 감싸 안는 위로의 세트입니다.';
    } else if (bestItemId === 'hand-drip') {
      recommendedDrink = MENU_ITEMS.find((x) => x.id === 'hand-drip')!;
      recommendedPastry = MENU_ITEMS.find((x) => x.id === 'croissant')!;
      title = '바리스타 사색의 깊이 예가체프 드립 세트';
      vibeReason = '깊은 독서와 잔잔한 영감을 사모하시는 마음입니다. 에티오피아의 화사한 재스민 향을 극대화한 예가체프 드립과 클래식 크루아상 세트로 나를 채워보세요.';
    } else if (bestItemId === 'vanilla-latte' || bestItemId === 'peach-oolong') {
      recommendedDrink = MENU_ITEMS.find((x) => x.id === 'vanilla-latte')!;
      recommendedPastry = MENU_ITEMS.find((x) => x.id === 'pain-chocolat')!;
      title = '달콤한 마다가스카르 바닐라 & 뺑 오 쇼콜라 달콤 세트';
      vibeReason = '포근하면서 달짝지근한 대화와 위로가 필요한 당신. 천연 마다가스카르산 바닐라 향과 발로나 다크초콜릿이 가득 찬 페이스트리가 완벽한 풍요를 약속합니다.';
    } else {
      recommendedDrink = MENU_ITEMS.find((x) => x.id === 'matcha-einspanner')!;
      recommendedPastry = MENU_ITEMS.find((x) => x.id === 'croissant')!;
      title = '유기농 제주 녹차 숲 무드 아인슈페너 세트';
      vibeReason = '정신의 창조적인 자극과 산뜻한 감동이 필요한 순간입니다. 달콤 쌉싸름한 녹차 아인슈페너의 쫀득함과 고소한 크루아상이 특별한 감흥을 피워낼 것입니다.';
    }

    const calculatedPrice = Math.floor((recommendedDrink.price + recommendedPastry.price) * 0.88); // 12% off pairing discount

    setRecommendedBundle({
      drink: recommendedDrink,
      pastry: recommendedPastry,
      title,
      vibeReason,
      bundlePrice: calculatedPrice
    });
  };

  const handleAddBundleToCart = () => {
    if (!recommendedBundle) return;
    
    // Add drink
    onAddToBag({
      item: recommendedBundle.drink,
      quantity: 1,
      temperature: recommendedBundle.drink.options.temperatures[0] || 'Hot',
      sweetness: 'Standard',
      milk: 'Whole Milk',
      extras: [],
      pricePerItem: recommendedBundle.drink.price
    });

    // Add pastry
    onAddToBag({
      item: recommendedBundle.pastry,
      quantity: 1,
      temperature: 'Hot',
      sweetness: 'Standard',
      milk: 'No Milk',
      extras: [],
      pricePerItem: recommendedBundle.pastry.price
    });

    setQuizAddedToCart(true);
    setTimeout(() => {
      setQuizAddedToCart(false);
    }, 2000);
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setQuizScores({});
    setIsQuizCompleted(false);
    setRecommendedBundle(null);
  };

  const currentQuestion = MATCH_QUIZ[currentQuestionIdx];

  return (
    <section className="py-20 px-6 bg-[#efe0d6]/30 border-y border-[#efe0d6] opacity-95">
      <div className="max-w-4xl mx-auto bg-[#fff8f5] border border-[#efe0d6] rounded-2xl p-6 md:p-10 shadow-md">
        
        {/* Head line description */}
        <div className="flex items-center gap-2 text-[#725a39] mb-4">
          <Coffee size={21} />
          <span className="text-[10px] md:text-xs font-sans tracking-[0.2em] font-bold uppercase">
            BARISTA PAIRING GAME
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!isQuizCompleted ? (
            /* ACTIVE QUIZ FORM PART */
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-sans font-bold text-[#725a39] uppercase tracking-wider">
                  질문 {currentQuestion.id} / 3
                </span>
                <h3 className="font-display text-xl md:text-2xl text-[#33210d] font-bold">
                  {currentQuestion.question}
                </h3>
                <p className="font-sans text-[11px] text-[#4e453d]/75 italic mt-1">
                  {currentQuestion.questionEn}
                </p>
              </div>

              {/* Quiz Selection List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {currentQuestion.options.map((option, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleAnswerSelect(option.pointsFor)}
                    className="p-4 rounded-xl border border-[#efe0d6] text-left hover:border-[#725a39] hover:bg-[#efe0d6]/10 hover:shadow-sm bg-[#fff8f5] transition-all cursor-pointer group flex flex-col justify-between h-24"
                  >
                    <span className="text-xs font-semibold text-[#33210d] group-hover:text-[#725a39] transition-colors leading-relaxed">
                      {option.text}
                    </span>
                    <span className="text-[10px] text-[#4e453d]/60 italic font-sans font-normal mt-1 leading-snug line-clamp-2">
                      {option.textEn}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            /* COMPLETED RECOMMENDATION RESULT */
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2 border-b border-[#efe0d6] pb-4">
                <span className="inline-block px-3 py-1 bg-[#fbdbb0] text-[#765f3d] font-sans text-[10px] uppercase font-bold rounded-full tracking-widest">
                  마침내 추천하는 장인의 페어링
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-[#33210d] font-bold mt-1">
                  {recommendedBundle?.title}
                </h3>
              </div>

              <p className="font-sans text-xs md:text-sm text-[#4e453d] leading-relaxed text-center px-4 max-w-2xl mx-auto bg-[#fff1e8]/60 py-4 rounded-xl italic border border-[#efe0d6]/70">
                &ldquo;{recommendedBundle?.vibeReason}&rdquo;
              </p>

              {/* Visual recommendation pairing block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Drink matched card */}
                {recommendedBundle && (
                  <div className="flex gap-4 p-4 rounded-xl bg-white border border-[#efe0d6] items-center">
                    <img
                      src={recommendedBundle.drink.image}
                      alt={recommendedBundle.drink.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover border border-[#efe0d6]"
                    />
                    <div>
                      <p className="text-[9px] font-sans text-[#725a39] uppercase font-black">DRINK SPECIALTY</p>
                      <h4 className="font-display text-sm font-bold text-[#33210d] mt-1">{recommendedBundle.drink.name}</h4>
                      <p className="text-[10px] text-[#725a39] font-serif font-semibold mt-1">₩{recommendedBundle.drink.price.toLocaleString()}</p>
                    </div>
                  </div>
                )}

                {/* Pastry matched card */}
                {recommendedBundle && (
                  <div className="flex gap-4 p-4 rounded-xl bg-white border border-[#efe0d6] items-center">
                    <img
                      src={recommendedBundle.pastry.image}
                      alt={recommendedBundle.pastry.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover border border-[#efe0d6]"
                    />
                    <div>
                      <p className="text-[9px] font-sans text-[#725a39] uppercase font-black">FRENCH PASTRY</p>
                      <h4 className="font-display text-sm font-bold text-[#33210d] mt-1">{recommendedBundle.pastry.name}</h4>
                      <p className="text-[10px] text-[#725a39] font-serif font-semibold mt-1">₩{recommendedBundle.pastry.price.toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Buy bundle at discount or restart */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#efe0d6]">
                <div className="flex flex-col text-center sm:text-left">
                  <span className="text-[10px] text-[#4e453d] font-sans font-medium uppercase">
                    12% 앙상블 번들 할인가 (Promo Price)
                  </span>
                  <p className="flex items-center gap-2">
                    <span className="text-xs text-[#4e453d]/60 line-through font-serif mt-1">
                      ₩{((recommendedBundle?.drink.price || 0) + (recommendedBundle?.pastry.price || 0)).toLocaleString()}
                    </span>
                    <span className="font-serif text-2xl font-black text-[#33210d]">
                      ₩{recommendedBundle?.bundlePrice.toLocaleString()}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={handleRestartQuiz}
                    className="flex-1 sm:flex-none py-2.5 px-4 font-sans text-xs tracking-wider border border-[#efe0d6]/95 text-[#4e453d] rounded-xl font-bold hover:bg-[#efe0d6]/20 transition-all cursor-pointer"
                  >
                    다시 하기
                  </button>
                  <button
                    id="add-match-bundle-btn"
                    onClick={handleAddBundleToCart}
                    disabled={quizAddedToCart}
                    className="flex-2 sm:flex-none min-h-[44px] py-2.5 px-6 font-sans text-xs text-[#fff8f5] bg-[#33210d] hover:bg-secondary rounded-xl font-bold tracking-wider uppercase transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    {quizAddedToCart ? (
                      <>
                        <Check size={14} className="text-green-400" />
                        번들 바스켓에 담김
                      </>
                    ) : (
                      '번들 1-클릭 일괄 담기'
                    )}
                  </button>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
