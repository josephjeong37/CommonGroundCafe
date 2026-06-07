import React, { useState } from 'react';
import { INITIAL_GUESTBOOK } from '../data';
import { GuestbookNote } from '../types';
import { Heart, Send, PenTool, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FeedbackNotes() {
  const [notes, setNotes] = useState<GuestbookNote[]>(INITIAL_GUESTBOOK);
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [cozyVibeRating, setCozyVibeRating] = useState(5);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) return;

    // Create current date string
    const now = new Date();
    const dateStr = `${now.getFullYear()}. ${String(now.getMonth() + 1).padStart(2, '0')}. ${String(now.getDate()).padStart(2, '0')}`;

    const newNote: GuestbookNote = {
      id: `note-${Date.now()}`,
      author: author.trim(),
      content: content.trim(),
      date: dateStr,
      cozyVibeRating,
      timestamp: Date.now()
    };

    setNotes((prev) => [newNote, ...prev]);
    setAuthor('');
    setContent('');
    setCozyVibeRating(5);
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  return (
    <section className="py-24 px-6 bg-[#fff8f5] border-t border-[#efe0d6]/70">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section title */}
        <div className="text-center space-y-2">
          <span className="text-[10px] text-[#725a39] tracking-[0.25em] font-sans font-bold uppercase block">
            A GENTLE RECORD OF VISITS
          </span>
          <h2 className="font-display text-3xl md:text-4xl text-[#33210d] font-semibold tracking-wide">
            고요한 생각의 기록 (Quiet Thoughts Guestbook)
          </h2>
          <p className="font-sans text-xs text-[#4e453d] max-w-lg mx-auto leading-relaxed">
            라르티장에서 보낸 향긋하고 평온한 시간에 대한 기록을 깃털 펜으로 남겨주세요.
          </p>
        </div>

        {/* Layout: Input Panel left, Grid notes right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Guestbook input form */}
          <div className="lg:col-span-4 bg-[#fff1e8]/50 p-6 rounded-2xl border border-[#efe0d6] space-y-6">
            <h3 className="font-display text-lg text-[#33210d] font-bold flex items-center gap-2 border-b border-[#efe0d6] pb-3">
              <PenTool size={16} className="text-[#725a39]" />
              생각 남기기
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Author input */}
              <div className="space-y-1">
                <label className="text-[11px] font-sans tracking-tight text-[#4e453d] font-bold block">
                  방문자 이름 (Name)
                </label>
                <input
                  type="text"
                  required
                  maxLength={15}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="예: 민정수"
                  className="w-full text-xs font-sans p-3 bg-white border border-[#efe0d6] rounded-xl focus:outline-none focus:border-[#725a39] text-[#221a14]"
                />
              </div>

              {/* Vibe rating selection */}
              <div className="space-y-1">
                <label className="text-[11px] font-sans tracking-tight text-[#4e453d] font-bold block">
                  아늑함 만족도 (Cozy Vibe Rate)
                </label>
                <div className="flex gap-1.5 focus:outline-none">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setCozyVibeRating(star)}
                      className="p-1 rounded hover:scale-110 transition-transform focus:outline-none cursor-pointer"
                    >
                      <Star
                        size={18}
                        className={star <= cozyVibeRating ? 'fill-[#725a39] text-[#725a39]' : 'text-gray-300'}
                      />
                    </button>
                  ))}
                  <span className="text-[11px] font-sans text-[#725a39] font-bold ml-2 self-center">
                    {cozyVibeRating}점
                  </span>
                </div>
              </div>

              {/* Reflection feedback textarea */}
              <div className="space-y-1">
                <label className="text-[11px] font-sans tracking-tight text-[#4e453d] font-bold block">
                  차분한 기록 (Your Thoughts)
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={150}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="커피의 맛이나 라르티장에서 흘렀던 정적에 한 마디 남겨주세요."
                  className="w-full text-xs font-sans p-3 bg-white border border-[#efe0d6] rounded-xl focus:outline-none focus:border-[#725a39] text-[#221a14] resize-none leading-relaxed"
                />
              </div>

              {/* Button confirmation */}
              <button
                id="submit-thought-btn"
                type="submit"
                className="w-full min-h-[48px] bg-[#33210d] text-[#fff8f5] hover:bg-secondary font-sans text-xs font-bold tracking-widest uppercase rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Send size={14} />
                한 줄 흘려보내기
              </button>
            </form>

            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="bg-emerald-50 border border-emerald-200 p-3 rounded-lg flex items-center gap-2 text-emerald-800 text-[11px] font-sans font-medium"
                >
                  <Sparkles size={14} className="text-emerald-600 animate-spin" />
                  생각이 성공적으로 방명록 한지에 기록되었습니다.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Feedback list columns */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto pr-3 no-scrollbar border-l border-[#efe0d6]/40 pl-0 md:pl-6">
              <AnimatePresence mode="popLayout">
                {notes.map((note) => (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    className="p-5 rounded-2xl bg-white border border-[#efe0d6] hover:border-[#725a39]/40 hover:shadow-md transition-all flex flex-col justify-between space-y-4 shadow-sm"
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-display font-bold text-sm text-[#33210d]">
                          {note.author} 님
                        </span>
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              size={11}
                              className={idx < note.cozyVibeRating ? 'fill-[#725a39] text-[#725a39]' : 'text-gray-200'}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="font-sans text-xs text-[#4e453d] leading-relaxed italic">
                        &ldquo;{note.content}&rdquo;
                      </p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-[#efe0d6]/40 text-[10px] text-[#4e453d]/70 font-sans">
                      <span>방문 기록</span>
                      <span className="font-semibold">{note.date}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
