import React, { useState } from 'react';
import { MapPin, Clock, Phone, Navigation, Landmark, Sofa, HelpCircle, Armchair, ChevronRight } from 'lucide-react';
import { CaféSeat } from '../types';
import { INITIAL_SEATS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function FindUs() {
  const [seats, setSeats] = useState<CaféSeat[]>(INITIAL_SEATS);
  const [showMapModal, setShowMapModal] = useState(false);
  const [selectedSeatToReserve, setSelectedSeatToReserve] = useState<CaféSeat | null>(null);
  const [reserveName, setReserveName] = useState('');
  
  // Route finder state
  const [startPoint, setStartPoint] = useState('');
  const [selectedTransit, setSelectedTransit] = useState<'walking' | 'subway' | 'car'>('walking');
  const [calculatedRoute, setCalculatedRoute] = useState<{ duration: string; steps: string[] } | null>(null);

  const handleShowRoute = () => {
    if (!startPoint.trim()) return;

    if (selectedTransit === 'walking') {
      setCalculatedRoute({
        duration: '약 7분 (480m)',
        steps: [
          `'${startPoint}'에서 고양로 방면으로 직진합니다.`,
          '메이플 정원 약국 사거리에서 완만히 좌회전하세요.',
          '고요한 길 양 옆의 가로수길을 따라 200m 전진합니다.',
          "고풍스런 붉은 벽돌의 L'Artisan Café 입구에 도착합니다."
        ]
      });
    } else if (selectedTransit === 'subway') {
      setCalculatedRoute({
        duration: '약 12분 (지하철 + 도보)',
        steps: [
          '고요역(3호선) 2번 출구로 나오세요.',
          '고요 중앙공원 산책로 방향으로 곧바로 진입합니다.',
          '시냇가 나무 다리를 건너 우측 샛길로 전진하세요.',
          "아이비 담쟁이 장벽 사이에 위치한 L'Artisan Café가 보입니다."
        ]
      });
    } else {
      setCalculatedRoute({
        duration: '약 5분 (주차 가능)',
        steps: [
          '고요로 서남로 주행 중 백합 주유소에서 우회전하세요.',
          "카페 뒷마당 내에 위치한 무료 '자갈터 전용 주차장'에 진입합니다.",
          '발레 주차 요원분이 편안한 안식을 위해 무료 주차를 도와드립니다.'
        ]
      });
    }
  };

  const handleOpenReserve = (seat: CaféSeat) => {
    if (seat.status === 'reserved') return;
    setSelectedSeatToReserve(seat);
    setReserveName('');
  };

  const handleConfirmReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveName.trim() || !selectedSeatToReserve) return;

    setSeats(prev =>
      prev.map(s =>
        s.id === selectedSeatToReserve.id
          ? { ...s, status: 'reserved', reservedBy: `${reserveName} 님` }
          : s
      )
    );
    setSelectedSeatToReserve(null);
  };

  const handleCancelReservation = (seatId: string) => {
    setSeats(prev =>
      prev.map(s =>
        s.id === seatId
          ? { ...s, status: 'available', reservedBy: undefined }
          : s
      )
    );
  };

  return (
    <section id="find-us" className="py-24 px-6 bg-[#fbebe1]/60">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Simulated Map Image Clicking Trigger */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative group overflow-hidden rounded-2xl shadow-lg border-4 border-white cursor-pointer" onClick={() => setShowMapModal(true)}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQKYptipPTgZfZLfnrscHgAsQNyN1-lDLfYMQlaLVZXhwvs6viRFFAo9ol7c0wKMmfFhdEl2hBwVRWzr7rF4_suSz-y8EaIIRPvHnHaOeMMXPcOJubndEJByenHQeT3QxLVEqVJ5zn0pYzI3-uvIvhOpsTBPjk5iboglh-GAGgAPu6rylPrZh2tzX-FZAVIxlTdlvgzg1p9OTQ5QRzMGGTEV0m5cSTRHmMBe26kjm6X-31eYHE21bkszeuJyl2zEhGK9ZXVQ0xIAI"
                alt="Stylized map showing our secret valley"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover transition-transform duration-[6s] group-hover:scale-103"
              />
              {/* Overlay mask prompt */}
              <div className="absolute inset-0 bg-[#33210d]/10 group-hover:bg-[#33210d]/20 transition-colors flex items-center justify-center">
                <div className="bg-[#fff8f5]/95 backdrop-blur-md px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 border border-[#efe0d6] transform transition-transform group-hover:scale-105">
                  <Sofa className="text-[#725a39] animate-bounce" size={20} />
                  <div>
                    <p className="text-xs font-semibold text-[#33210d]">실시간 조용한 안식 공간 확인</p>
                    <p className="text-[10px] text-[#725a39] font-sans">Click to View Seating Layout</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Classic Contact Details Panel */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-8">
            <div className="inline-block px-4 py-1.5 bg-[#33210d]/5 rounded-lg">
              <h2 className="font-display text-4xl text-[#33210d] font-semibold tracking-wide flex items-center gap-2">
                Find Us
              </h2>
            </div>

            <div className="space-y-6">
              {/* Address detail */}
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[#725a39]/10 rounded-lg text-[#725a39] mt-1">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-display text-xl text-[#33210d] font-bold">고양시 고요동 고요한로 123</h4>
                  <p className="font-sans text-xs text-[#4e453d] mt-1">Serene Valley, 123 Calm Street</p>
                </div>
              </div>

              {/* Schedules detail */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#efe0d6]">
                <div className="p-2 bg-[#725a39]/10 rounded-lg text-[#725a39] mt-1">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-sans text-xs tracking-wider font-bold text-[#725a39] uppercase">Opening Hours</h4>
                  <ul className="font-sans text-xs text-[#4e453d] mt-2 space-y-1.5 leading-relaxed">
                    <li className="flex justify-between w-64"><span>평일 (Weekdays):</span> <span className="font-semibold text-[#33210d]">09:00 - 21:00</span></li>
                    <li className="flex justify-between w-64"><span>주말 및 공휴일:</span> <span className="font-semibold text-[#33210d]">10:00 - 22:00</span></li>
                    <li className="text-red-600 font-semibold italic mt-1 text-[11px]">* 매주 월요일은 원두 로스팅을 위해 하루 쉽니다.</li>
                  </ul>
                </div>
              </div>

              {/* Call detail */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#efe0d6]">
                <div className="p-2 bg-[#725a39]/10 rounded-lg text-[#725a39] mt-1">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-sans text-xs tracking-wider font-bold text-[#725a39] uppercase">Contact Phone</h4>
                  <p className="font-sans text-sm font-semibold text-[#33210d] mt-1">02-1234-5678</p>
                </div>
              </div>
            </div>

            {/* Dynamic Step-by-Step Route Assistant */}
            <div className="p-5 rounded-2xl bg-[#fff8f5] border border-[#efe0d6] space-y-4">
              <p className="text-xs font-sans tracking-wide font-bold text-[#33210d]">
                디지털 길서우 도우미 (Route Assistant)
              </p>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="예: 고양역 3번출구, 시청광장"
                  value={startPoint}
                  onChange={(e) => setStartPoint(e.target.value)}
                  className="flex-1 text-xs font-sans p-2 border border-[#efe0d6] rounded-xl focus:outline-none focus:border-[#725a39] bg-white text-text-dark"
                />
                <button
                  id="seek-route-btn"
                  onClick={handleShowRoute}
                  className="px-4 py-2 bg-[#725a39] hover:bg-[#33210d] text-[#fff8f5] rounded-xl text-xs font-semibold transition-all"
                >
                  길 찾기
                </button>
              </div>

              {/* Transit selectors */}
              <div className="flex gap-2 justify-between">
                {[
                  { key: 'walking', text: '도보 (Walk)' },
                  { key: 'subway', text: '지하철 (Metro)' },
                  { key: 'car', text: '자가용 (Car)' }
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => {
                      setSelectedTransit(item.key as any);
                      if (calculatedRoute) handleShowRoute();
                    }}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-semibold border ${
                      selectedTransit === item.key
                        ? 'bg-[#33210d] text-[#fff8f5] border-[#33210d]'
                        : 'bg-white border-[#efe0d6]/70 text-[#4e453d]'
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </div>

              {/* Output step routes */}
              <AnimatePresence mode="popLayout">
                {calculatedRoute && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-[#fff1e8]/50 border border-[#efe0d6] rounded-xl space-y-2 mt-2 overflow-hidden"
                  >
                    <p className="text-[11px] font-sans font-bold text-[#725a39] flex justify-between items-center bg-[#fff8f5] px-2 py-1 rounded">
                      <span>예상 소요시간:</span>
                      <span className="text-sm text-[#33210d] italic font-serif font-bold">{calculatedRoute.duration}</span>
                    </p>
                    <div className="space-y-1.5 text-[11px] text-[#4e453d] font-sans leading-relaxed">
                      {calculatedRoute.steps.map((st, sIdx) => (
                        <div key={sIdx} className="flex gap-2 items-start">
                          <span className="text-[#725a39] font-bold font-serif">{sIdx + 1}.</span>
                          <span>{st}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

        {/* --- MAP SEATING MODAL PANEL --- */}
        <AnimatePresence>
          {showMapModal && (
            <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-md">
              <div className="absolute inset-0" onClick={() => setShowMapModal(false)} />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full max-w-2xl bg-[#fff8f5] border border-[#efe0d6] rounded-2xl shadow-xl flex flex-col p-6 overflow-hidden max-h-[90vh]"
              >
                <div className="flex justify-between items-start border-b border-[#efe0d6] pb-4">
                  <div>
                    <h3 className="font-display text-2xl text-[#33210d] font-bold flex items-center gap-2">
                      <Sofa className="text-[#725a39]" />
                      안식 서재 좌석지도 및 실시간 예약
                    </h3>
                    <p className="text-xs text-[#4e453d] mt-1">
                      원하시는 평화로운 자리를 클릭해 무료로 단기 선점할 수 있습니다. 30분간 좌석이 보호됩니다.
                    </p>
                  </div>
                  <button
                    id="close-seating-modal"
                    onClick={() => setShowMapModal(false)}
                    className="p-1 rounded-full hover:bg-[#efe0d6] text-primary"
                  >
                    ✕
                  </button>
                </div>

                {/* Simulated visual layout representation */}
                <div className="my-6 grid grid-cols-2 gap-4">
                  {seats.map((seat) => {
                    const isReserved = seat.status === 'reserved';
                    return (
                      <div
                        key={seat.id}
                        onClick={() => handleOpenReserve(seat)}
                        className={`p-4 rounded-xl border flex flex-col justify-between h-36 transition-all ${
                          isReserved
                            ? 'bg-[#efe0d6]/40 border-[#efe0d6] opacity-80 cursor-not-allowed'
                            : 'bg-white border-[#725a39]/30 hover:border-[#725a39] hover:shadow-md cursor-pointer'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] font-sans tracking-wide uppercase px-2 py-0.5 rounded bg-[#f5e5dc] text-[#33210d] font-bold">
                              {seat.type}
                            </span>
                            <span className={`w-2.5 h-2.5 rounded-full ${isReserved ? 'bg-[#725a39]' : 'bg-green-500 animate-ping'}`} />
                          </div>
                          <h4 className="font-display font-bold text-sm text-[#33210d] mt-1.5">{seat.name}</h4>
                          <p className="text-[10px] text-[#4e453d] leading-relaxed line-clamp-2">
                            {seat.cozyPoints}
                          </p>
                        </div>

                        <div className="border-t border-[#efe0d6]/50 pt-2 flex justify-between items-center">
                          {isReserved ? (
                            <>
                              <span className="text-[10px] font-sans text-[#725a39] font-medium">
                                🔒 {seat.reservedBy} 완료
                              </span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCancelReservation(seat.id);
                                }}
                                className="text-[9px] hover:underline text-red-700 font-sans"
                              >
                                예약 취소
                              </button>
                            </>
                          ) : (
                            <>
                              <span className="text-[10px] font-sans text-emerald-600 font-semibold">
                                🟢 예약 가능
                              </span>
                              <span className="text-[10px] text-[#725a39] hover:underline font-bold flex items-center">
                                예약하기 <ChevronRight size={12} />
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Sub Reservation Input */}
                <AnimatePresence>
                  {selectedSeatToReserve && (
                    <motion.form
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      onSubmit={handleConfirmReservation}
                      className="p-4 bg-[#fff1e8] border border-[#efe0d6] rounded-xl flex items-center justify-between gap-4"
                    >
                      <div className="flex-1">
                        <p className="text-xs font-sans font-bold text-[#33210d]">
                          [{selectedSeatToReserve.name}] 예약 신청
                        </p>
                        <input
                          type="text"
                          required
                          placeholder="성함을 입력해주세요 (예: 김서재)"
                          value={reserveName}
                          onChange={(e) => setReserveName(e.target.value)}
                          className="w-full text-xs font-sans mt-2 p-2 rounded bg-white border border-[#efe0d6] focus:outline-none focus:border-[#725a39] text-[#221a14]"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSeatToReserve(null)}
                          className="px-3.5 py-2 bg-transparent text-[#4e453d] font-sans text-xs hover:bg-[#efe0d6]/50 rounded-lg"
                        >
                          취소
                        </button>
                        <button
                          id="confirm-seat-reservation-btn"
                          type="submit"
                          className="px-5 py-2 bg-[#33210d] text-[#fff8f5] font-sans text-xs font-bold rounded-lg hover:bg-secondary"
                        >
                          예약 확정
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
                
                <div className="mt-4 pt-4 border-t border-[#efe0d6] flex justify-end">
                  <button
                    onClick={() => setShowMapModal(false)}
                    className="px-6 py-2 bg-[#33210d] text-[#fff8f5] rounded-xl text-xs tracking-wider uppercase font-semibold hover:bg-secondary"
                  >
                    닫기
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
