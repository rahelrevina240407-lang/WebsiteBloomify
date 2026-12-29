import React from 'react';
import { ASSETS } from '../data/bloomifyData';
import type { GreetingCardState } from '../types';

interface GreetingCardPreviewProps {
  card: GreetingCardState;
  compact?: boolean;
}

const CornerSprig: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 64"
    className={`pointer-events-none h-11 w-11 opacity-75 ${className}`}
    fill="none"
  >
    <path d="M8,8 C22,12 34,24 42,40" stroke="#a6b29a" strokeWidth="1.2" strokeLinecap="round" />
    <ellipse cx="20" cy="14" rx="5" ry="2.6" transform="rotate(-24 20 14)" fill="#c9d2c0" />
    <ellipse cx="30" cy="24" rx="5" ry="2.6" transform="rotate(35 30 24)" fill="#c9d2c0" />
    <circle cx="14" cy="14" r="4" fill="#f0c7d3" />
    <circle cx="24" cy="18" r="2.6" fill="#f5dce4" />
    <circle cx="38" cy="34" r="2.2" fill="#d9c2da" />
  </svg>
);

export const GreetingCardPreview: React.FC<GreetingCardPreviewProps> = ({
  card,
  compact = false,
}) => {
  const isRose = card.paper === 'Soft Dusty Rose';
  const fontClass =
    card.font === 'Serif'
      ? 'font-display'
      : card.font === 'Italic'
      ? 'font-display italic'
      : 'font-sans';

  return (
    <div
      className={`rounded-2xl transition-colors duration-300 ${
        compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-8'
      }`}
      style={{
        background: isRose
          ? 'linear-gradient(145deg, #fde3ec 0%, #f5d8e2 100%)'
          : 'linear-gradient(145deg, #fdf3f6 0%, #f9e6ec 100%)',
      }}
    >
      <div
        className={`relative paper-grain rounded-2xl border shadow-[0_8px_24px_rgba(75,18,40,0.08)] transition-all duration-300 ${
          isRose
            ? 'bg-[#fff4f7] border-[#e8bfd0]'
            : 'bg-[#fffdf8] border-[#e8dcc8]'
        } ${compact ? 'px-5 py-6' : 'px-7 py-10 sm:px-10 sm:py-12'}`}
      >
        {/* Subtle inner hairline border */}
        <div
          className={`pointer-events-none absolute inset-2.5 rounded-xl border ${
            isRose ? 'border-[#e8bfd0]/70' : 'border-[#e6dac6]/80'
          }`}
        />

        {/* Corner botanical illustrations */}
        <CornerSprig className="absolute left-3 top-3" />
        <CornerSprig className="absolute right-3 bottom-3 rotate-180" />

        <div className="relative z-10 flex flex-col items-center text-center">
          <span className="text-[10px] font-semibold tracking-[0.22em] text-[#9a7b66] uppercase mb-3">
            BLOOMIFY • GREETING CARD
          </span>

          <h3
            className={`${fontClass} text-[#5e0f30] font-bold leading-snug mb-3 ${
              compact ? 'text-[18px]' : 'text-[22px] sm:text-[26px]'
            }`}
          >
            Untuk: {card.to.trim() || 'Nama Penerima'},
          </h3>

          <p
            className={`${fontClass} text-[#3f2931] leading-relaxed whitespace-pre-wrap max-w-[440px] mb-4 ${
              compact ? 'text-[12.5px]' : 'text-[14.5px] sm:text-[15.5px]'
            }`}
          >
            {card.message.trim() || 'Tuliskan pesan hangatmu untuk penerima buket ini...'}
          </p>

          <p
            className={`font-display italic text-[#5e3a46] mb-4 ${
              compact ? 'text-[12.5px]' : 'text-[14px]'
            }`}
          >
            — Dengan hangat, {card.from.trim() || 'Namamu'}
          </p>

          <div className="flex items-center gap-1.5 opacity-80">
            <img
              src={ASSETS.logo}
              alt="Bloomify"
              className="h-5 w-5 rounded-full object-cover mix-blend-multiply"
            />
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#8c6b77]">
              BLOOMIFY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
