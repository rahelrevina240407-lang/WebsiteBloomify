import React, { useMemo, useState } from 'react';
import { Camera, Flower2, Sparkles } from 'lucide-react';
import {
  getFlowerById,
  getReferenceBouquetImage,
  getRibbonById,
  getWrappingById,
} from '../data/bloomifyData';
import type { BouquetSize, Flower, RibbonOption, WrappingOption } from '../types';

interface LiveBouquetStageProps {
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  size: BouquetSize;
  totalStems: number;
}

const STEM_IMAGES: Record<string, { src: string; aspect: number; scale: number }> = {
  rose: { src: '/assets/stems/rose.png', aspect: 0.675, scale: 0.94 },
  tulip: { src: '/assets/stems/tulip.png', aspect: 0.329, scale: 1.06 },
  peony: { src: '/assets/stems/peony.png', aspect: 0.605, scale: 0.97 },
  lily: { src: '/assets/stems/lily.png', aspect: 0.503, scale: 1.08 },
  hydrangea: { src: '/assets/stems/hydrangea.png', aspect: 0.682, scale: 0.94 },
  sunflower: { src: '/assets/stems/sunflower.png', aspect: 0.657, scale: 0.97 },
  'peony-coral': { src: '/assets/stems/peony-coral.png', aspect: 0.773, scale: 0.96 },
  'lisianthus': { src: '/assets/stems/lisianthus.png', aspect: 0.467, scale: 1.02 },
  'dusty-miller': { src: '/assets/stems/dusty-miller.png', aspect: 0.843, scale: 1 },
  'asparagus': { src: '/assets/stems/asparagus.png', aspect: 0.674, scale: 1 },
  'eucalyptus-seeded': { src: '/assets/stems/eucalyptus-seeded.png', aspect: 0.643, scale: 1 },
  'rose-merah': { src: '/assets/stems/rose-merah.png', aspect: 0.675, scale: 0.94 },
  'rose-ungu': { src: '/assets/stems/rose-ungu.png', aspect: 0.675, scale: 0.94 },
  'rose-oranye': { src: '/assets/stems/rose-oranye.png', aspect: 0.675, scale: 0.94 },
  'rose-kuning': { src: '/assets/stems/rose-kuning.png', aspect: 0.675, scale: 0.94 },
  'tulip-merah': { src: '/assets/stems/tulip-merah.png', aspect: 0.329, scale: 1.06 },
  'tulip-pink': { src: '/assets/stems/tulip-pink.png', aspect: 0.329, scale: 1.06 },
  'tulip-ungu': { src: '/assets/stems/tulip-ungu.png', aspect: 0.329, scale: 1.06 },
  'tulip-kuning': { src: '/assets/stems/tulip-kuning.png', aspect: 0.329, scale: 1.06 },
  'hydrangea-biru': { src: '/assets/stems/hydrangea-biru.png', aspect: 0.779, scale: 0.94 },
  'hydrangea-pink': { src: '/assets/stems/hydrangea-pink.png', aspect: 0.682, scale: 0.94 },
  'lily-pink': { src: '/assets/stems/lily-pink.png', aspect: 0.503, scale: 1.08 },
  'lily-oranye': { src: '/assets/stems/lily-oranye.png', aspect: 0.503, scale: 1.08 },
  'lily-kuning': { src: '/assets/stems/lily-kuning.png', aspect: 0.503, scale: 1.08 },
  'anggrek-putih': { src: '/assets/stems/anggrek-putih.png', aspect: 0.442, scale: 1.1 },
  'anggrek-ungu': { src: '/assets/stems/anggrek-ungu.png', aspect: 0.442, scale: 1.1 },
  'daun-eucalyptus': { src: '/assets/stems/daun-eucalyptus.png', aspect: 0.313, scale: 1.0 },
  'daun-pakis': { src: '/assets/stems/daun-pakis.png', aspect: 0.549, scale: 1.0 },
  'daun-ruscus': { src: '/assets/stems/daun-ruscus.png', aspect: 0.431, scale: 1.0 },
  'daun-monstera': { src: '/assets/stems/daun-monstera.png', aspect: 0.592, scale: 0.92 },
  ranunculus: { src: '/assets/stems/rose.png', aspect: 0.675, scale: 0.92 },
};

/** Delicate feathery Baby's Breath (Gypsophila) upright sprig with tiny 5-petal florets */
const BabysBreathSprig: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => {
  const florets = [
    { x: 50, y: 14, s: 1.08, rot: 12 }, { x: 41, y: 19, s: 0.94, rot: 35 }, { x: 59, y: 20, s: 0.98, rot: 54 },
    { x: 48, y: 26, s: 0.88, rot: 22 }, { x: 56, y: 10, s: 0.78, rot: 40 }, { x: 34, y: 27, s: 1.02, rot: 8 },
    { x: 23, y: 31, s: 1.08, rot: 28 }, { x: 16, y: 38, s: 0.92, rot: 62 }, { x: 29, y: 38, s: 0.98, rot: 15 },
    { x: 22, y: 46, s: 0.86, rot: 46 }, { x: 13, y: 49, s: 0.8, rot: 19 }, { x: 31, y: 21, s: 0.82, rot: 58 },
    { x: 77, y: 30, s: 1.06, rot: 32 }, { x: 85, y: 37, s: 0.92, rot: 11 }, { x: 71, y: 37, s: 0.98, rot: 49 },
    { x: 78, y: 45, s: 0.88, rot: 25 }, { x: 88, y: 47, s: 0.78, rot: 60 }, { x: 68, y: 24, s: 0.82, rot: 18 },
    { x: 46, y: 39, s: 1.12, rot: 20 }, { x: 57, y: 42, s: 1.06, rot: 44 }, { x: 50, y: 50, s: 0.98, rot: 7 },
    { x: 37, y: 53, s: 0.94, rot: 36 }, { x: 64, y: 54, s: 0.96, rot: 51 }, { x: 27, y: 58, s: 0.9, rot: 14 },
    { x: 74, y: 58, s: 0.9, rot: 39 }, { x: 43, y: 63, s: 0.92, rot: 26 }, { x: 58, y: 65, s: 0.88, rot: 55 },
    { x: 10, y: 30, s: 0.72, rot: 31 }, { x: 91, y: 29, s: 0.7, rot: 16 }, { x: 43, y: 9, s: 0.72, rot: 47 },
    { x: 66, y: 15, s: 0.72, rot: 23 }, { x: 19, y: 56, s: 0.75, rot: 41 }, { x: 82, y: 56, s: 0.74, rot: 9 },
    { x: 49, y: 32, s: 0.82, rot: 34 }, { x: 34, y: 46, s: 0.8, rot: 12 }, { x: 63, y: 46, s: 0.8, rot: 48 },
    { x: 39, y: 34, s: 0.76, rot: 29 }, { x: 61, y: 32, s: 0.76, rot: 6 }, { x: 51, y: 59, s: 0.8, rot: 37 },
  ];

  const buds = [
    { x: 28, y: 26 }, { x: 72, y: 27 }, { x: 45, y: 17 },
    { x: 18, y: 42 }, { x: 83, y: 42 }, { x: 53, y: 36 },
  ];

  return (
    <svg
      viewBox="0 0 100 185"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      fill="none"
    >
      <g stroke="#6d8664" strokeWidth="1.25" strokeLinecap="round" opacity="0.88">
        <path d="M50,182 C48,136 51,82 50,15" />
        <path d="M49,138 C40,98 31,64 23,32" strokeWidth="1.05" />
        <path d="M51,140 C60,100 69,66 77,31" strokeWidth="1.05" />
        <path d="M35,84 C26,64 19,50 11,34" strokeWidth="0.85" />
        <path d="M65,86 C74,66 81,51 89,33" strokeWidth="0.85" />
        <path d="M49,96 C41,76 34,62 28,53" strokeWidth="0.82" />
        <path d="M51,98 C59,78 66,64 73,53" strokeWidth="0.82" />
        <path d="M50,52 C43,36 38,28 33,22" strokeWidth="0.78" />
        <path d="M50,53 C57,38 62,29 67,22" strokeWidth="0.78" />
        <path d="M31,37 L18,46" strokeWidth="0.68" />
        <path d="M69,37 L82,46" strokeWidth="0.68" />
      </g>
      {buds.map((b, i) => (
        <circle key={`bud-${i}`} cx={b.x} cy={b.y} r="1.45" fill="#d9e4d0" stroke="#7d9575" strokeWidth="0.4" />
      ))}
      {florets.map((fl, i) => (
        <g key={i} transform={`translate(${fl.x} ${fl.y}) rotate(${fl.rot}) scale(${fl.s})`}>
          {/* Soft drop depth */}
          <circle cx="0" cy="0.65" r="3.9" fill="rgba(75,54,62,0.10)" />
          {/* Delicate 5-petal scalloped white star blossom */}
          <ellipse cx="0" cy="-2.2" rx="1.55" ry="2.05" fill="#ffffff" />
          <ellipse cx="2.1" cy="-0.68" rx="1.5" ry="2" transform="rotate(72 2.1 -0.68)" fill="#fefcf8" />
          <ellipse cx="1.3" cy="1.78" rx="1.5" ry="1.95" transform="rotate(144 1.3 1.78)" fill="#f8f5ee" />
          <ellipse cx="-1.3" cy="1.78" rx="1.5" ry="1.95" transform="rotate(216 -1.3 1.78)" fill="#fcfaf5" />
          <ellipse cx="-2.1" cy="-0.68" rx="1.5" ry="2" transform="rotate(288 -2.1 -0.68)" fill="#ffffff" />
          {/* Tiny warm ivory center */}
          <circle cx="0" cy="0" r="1.1" fill="#ebe3ce" />
          <circle cx="-0.2" cy="-0.2" r="0.55" fill="#fffdf6" />
        </g>
      ))}
    </svg>
  );
};

/** Back Luxury Korean Pleated Wrapping Paper (soft flowing sheets, real cast shadows, ruffled tissue) */
const KoreanWrappingBack: React.FC<{ wrapping: WrappingOption }> = ({ wrapping }) => (
  <svg
    viewBox="0 0 360 360"
    className="pointer-events-none absolute inset-0 h-full w-full transition-all duration-500"
    style={{ zIndex: 4 }}
  >
    <defs>
      <linearGradient id={`kwb-tallL-${wrapping.id}`} x1="10%" y1="0%" x2="90%" y2="100%">
        <stop offset="0%" stopColor={wrapping.highlightHex} />
        <stop offset="48%" stopColor={wrapping.hex} />
        <stop offset="100%" stopColor={wrapping.shadowHex} />
      </linearGradient>
      <linearGradient id={`kwb-tallR-${wrapping.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={wrapping.hex} />
        <stop offset="55%" stopColor={wrapping.shadowHex} />
        <stop offset="100%" stopColor={wrapping.borderHex} />
      </linearGradient>
      <linearGradient id={`kwb-center-${wrapping.id}`} x1="20%" y1="0%" x2="80%" y2="100%">
        <stop offset="0%" stopColor={wrapping.highlightHex} />
        <stop offset="72%" stopColor={wrapping.hex} />
        <stop offset="100%" stopColor={wrapping.shadowHex} />
      </linearGradient>
      <linearGradient id={`kwb-wingL-${wrapping.id}`} x1="0%" y1="10%" x2="100%" y2="90%">
        <stop offset="0%" stopColor={wrapping.highlightHex} />
        <stop offset="40%" stopColor={wrapping.hex} />
        <stop offset="100%" stopColor={wrapping.shadowHex} />
      </linearGradient>
      <linearGradient id={`kwb-wingR-${wrapping.id}`} x1="100%" y1="10%" x2="0%" y2="90%">
        <stop offset="0%" stopColor={wrapping.hex} />
        <stop offset="50%" stopColor={wrapping.shadowHex} />
        <stop offset="100%" stopColor={wrapping.borderHex} />
      </linearGradient>
      <linearGradient id="kwb-tissue" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="rgba(255,254,251,0.96)" />
        <stop offset="65%" stopColor="rgba(251,248,242,0.9)" />
        <stop offset="100%" stopColor="rgba(232,224,216,0.88)" />
      </linearGradient>
      <filter id="kwb-sheet-sh" x="-18%" y="-12%" width="136%" height="130%">
        <feDropShadow dx="0" dy="5" stdDeviation="5.5" floodColor="#450b23" floodOpacity="0.11" />
      </filter>
      <filter id="kwb-layer-sh" x="-15%" y="-10%" width="130%" height="125%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#450b23" floodOpacity="0.09" />
      </filter>
      {/* Delicate matte Korean paper grain */}
      <filter id="kwb-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="n" />
        <feColorMatrix type="saturate" values="0" in="n" result="g" />
        <feComponentTransfer in="g" result="t">
          <feFuncA type="linear" slope="0.045" />
        </feComponentTransfer>
        <feComposite in="t" in2="SourceGraphic" operator="in" />
      </filter>
    </defs>

    {/* Soft global cast halo behind entire paper fan */}
    <g filter="url(#kwb-sheet-sh)">
      {/* 1. Back-center softly arching tall fan sheet */}
      <path
        d="M180,264 C150,210 120,126 112,56 Q146,28 180,18 Q216,30 250,58 C240,128 210,210 180,264 Z"
        fill={`url(#kwb-center-${wrapping.id})`}
      />
      <path
        d="M112,56 Q146,28 180,18 Q216,30 250,58"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Gentle central vertical valley crease */}
      <path d="M180,20 Q176,120 180,248" stroke={wrapping.shadowHex} strokeWidth="1" opacity="0.28" fill="none" />

      {/* 2. Tall pleated left sheet with curved upper drape */}
      <g filter="url(#kwb-layer-sh)">
        <path
          d="M178,266 C130,224 72,158 58,92 Q90,60 132,38 Q162,118 180,224 Z"
          fill={`url(#kwb-tallL-${wrapping.id})`}
        />
        <path d="M58,92 Q90,60 132,38" stroke="rgba(255,255,255,0.68)" strokeWidth="1.15" fill="none" />
        <path d="M96,62 Q132,140 170,228" stroke={wrapping.shadowHex} strokeWidth="1" opacity="0.22" fill="none" />
      </g>

      {/* 3. Tall pleated right sheet */}
      <g filter="url(#kwb-layer-sh)">
        <path
          d="M182,266 C230,224 288,158 302,92 Q270,60 228,38 Q198,118 180,224 Z"
          fill={`url(#kwb-tallR-${wrapping.id})`}
        />
        <path d="M302,92 Q270,60 228,38" stroke="rgba(255,255,255,0.52)" strokeWidth="1" fill="none" />
        <path d="M264,62 Q228,140 190,228" stroke={wrapping.borderHex} strokeWidth="1" opacity="0.24" fill="none" />
      </g>

      {/* 4. Wide billowing side wing — LEFT */}
      <g filter="url(#kwb-layer-sh)">
        <path
          d="M176,268 C118,242 54,196 28,136 Q48,108 82,88 C116,136 146,192 178,244 Z"
          fill={`url(#kwb-wingL-${wrapping.id})`}
        />
        <path d="M28,136 Q48,108 82,88" stroke="rgba(255,255,255,0.72)" strokeWidth="1.2" fill="none" />
        {/* Soft diagonal roll sheen */}
        <path d="M52,118 C92,158 130,204 168,246" stroke="rgba(255,255,255,0.28)" strokeWidth="8" strokeLinecap="round" fill="none" />
      </g>

      {/* 5. Wide billowing side wing — RIGHT */}
      <g filter="url(#kwb-layer-sh)">
        <path
          d="M184,268 C242,242 306,196 332,136 Q312,108 278,88 C244,136 214,192 182,244 Z"
          fill={`url(#kwb-wingR-${wrapping.id})`}
        />
        <path d="M332,136 Q312,108 278,88" stroke="rgba(255,255,255,0.5)" strokeWidth="1.1" fill="none" />
        <path d="M308,118 C268,158 230,204 192,246" stroke="rgba(255,255,255,0.16)" strokeWidth="8" strokeLinecap="round" fill="none" />
      </g>

      {/* 6. Soft lower flared cuff petals peeking left & right */}
      <path
        d="M178,270 C122,250 64,218 32,172 Q52,148 76,138 C114,174 148,214 178,256 Z"
        fill={wrapping.hex}
      />
      <path
        d="M182,270 C238,250 296,218 328,172 Q308,148 284,138 C246,174 212,214 182,256 Z"
        fill={wrapping.shadowHex}
        opacity="0.92"
      />
    </g>

    {/* 7. Soft ruffled frosted inner silk-tissue collar */}
    <g filter="url(#kwb-layer-sh)">
      <path
        d="M74,162 Q88,128 112,126 Q128,94 152,108 Q168,78 180,92 Q192,78 208,108 Q232,94 248,126 Q272,128 286,162 C258,202 220,234 180,256 C140,234 102,202 74,162 Z"
        fill="url(#kwb-tissue)"
      />
      {/* Delicate translucent ruffle edge highlights */}
      <path
        d="M76,161 Q88,128 112,126 Q128,94 152,108 Q168,78 180,92 Q192,78 208,108 Q232,94 248,126 Q272,128 284,161"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="1.2"
        fill="none"
      />
      {/* Subtle valley pleats inside tissue */}
      <path d="M112,128 C128,166 150,206 174,242" stroke="rgba(180,165,160,0.2)" strokeWidth="1" fill="none" />
      <path d="M248,128 C232,166 210,206 186,242" stroke="rgba(180,165,160,0.2)" strokeWidth="1" fill="none" />
      <path d="M180,96 C179,148 180,196 180,244" stroke="rgba(180,165,160,0.16)" strokeWidth="1" fill="none" />
    </g>

    {/* Subtle dark cavity shadow behind stems */}
    <path d="M98,178 Q180,206 262,178 L180,258 Z" fill="rgba(58,18,32,0.09)" />

    {/* Ultra-light tactile paper grain over back fan */}
    <rect width="360" height="360" fill="#ffffff" opacity="0.01" filter="url(#kwb-grain)" />
  </svg>
);

/** Front Sculpted Korean Cross-Over Wrapping Collar + Luxury Double-Loop Silk Satin Bow */
const KoreanWrappingFrontAndBow: React.FC<{
  wrapping: WrappingOption;
  hasStems: boolean;
}> = ({ wrapping, hasStems }) => (
  <svg
    viewBox="0 0 360 360"
    className="pointer-events-none absolute inset-0 h-full w-full transition-all duration-500"
    style={{ zIndex: 32 }}
  >
    <defs>
      {/* Paper gradients */}
      <linearGradient id={`kwf-skirt-${wrapping.id}`} x1="8%" y1="0%" x2="92%" y2="100%">
        <stop offset="0%" stopColor={wrapping.highlightHex} />
        <stop offset="48%" stopColor={wrapping.hex} />
        <stop offset="100%" stopColor={wrapping.shadowHex} />
      </linearGradient>
      <linearGradient id={`kwf-lapelL-${wrapping.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={wrapping.highlightHex} />
        <stop offset="52%" stopColor={wrapping.hex} />
        <stop offset="100%" stopColor={wrapping.shadowHex} />
      </linearGradient>
      <linearGradient id={`kwf-lapelR-${wrapping.id}`} x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={wrapping.hex} />
        <stop offset="55%" stopColor={wrapping.shadowHex} />
        <stop offset="100%" stopColor={wrapping.borderHex} />
      </linearGradient>
      <linearGradient id="kwf-pocket-shadow" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="rgba(58,18,32,0.16)" />
        <stop offset="100%" stopColor="rgba(58,18,32,0)" />
      </linearGradient>

      {/* Soft realistic shadows */}
      <filter id="kwf-fold-sh" x="-15%" y="-15%" width="130%" height="135%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#450b23" floodOpacity="0.14" />
      </filter>
      <filter id="bow-shadow" x="-30%" y="-18%" width="160%" height="165%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#2d1a21" floodOpacity="0.28" />
      </filter>
      <filter id="bow-loop-sh" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#2d1a21" floodOpacity="0.22" />
      </filter>
    </defs>

    {/* Peeking natural cut stems at very bottom */}
    {hasStems && (
      <g opacity="0.88">
        <line x1="168" y1="316" x2="164" y2="346" stroke="#536b4d" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="176" y1="316" x2="175" y2="350" stroke="#6c8564" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="184" y1="316" x2="185" y2="349" stroke="#5d7657" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="192" y1="316" x2="196" y2="345" stroke="#4a6144" strokeWidth="3" strokeLinecap="round" />
      </g>
    )}

    {/* 1. FLARED PLEATED BOTTOM SKIRT (real gathered Korean paper folds!) */}
    <g filter="url(#kwf-fold-sh)">
      <path
        d="M159,256 L201,256 C214,284 226,312 234,335 Q204,344 180,340 Q154,346 126,335 C135,310 147,282 159,256 Z"
        fill={`url(#kwf-skirt-${wrapping.id})`}
      />
      {/* Soft center pleat highlight & deep valleys */}
      <path
        d="M167,258 C161,288 153,316 146,340 L166,342 C170,314 174,286 176,258 Z"
        fill="rgba(255,255,255,0.28)"
      />
      <path
        d="M184,258 C189,288 197,316 206,339 L232,334 C222,308 210,282 200,257 Z"
        fill={wrapping.shadowHex}
        opacity="0.46"
      />
      <path
        d="M174,260 C172,288 168,314 166,340"
        stroke={wrapping.borderHex}
        strokeWidth="0.9"
        opacity="0.42"
        fill="none"
      />
      <path
        d="M186,260 C191,288 199,314 206,337"
        stroke={wrapping.borderHex}
        strokeWidth="0.9"
        opacity="0.42"
        fill="none"
      />
      {/* Subtle ribbon shadow cast onto top of skirt */}
      <path d="M155,256 L205,256 L208,274 L152,274 Z" fill="url(#kwf-pocket-shadow)" />
    </g>

    {/* 2. SOFT INNER COLLAR POCKET (keeps all stems tucked inside cleanly) */}
    <path
      d="M78,192 Q180,226 282,192 L204,260 L156,260 Z"
      fill={`url(#kwf-skirt-${wrapping.id})`}
    />
    {/* Delicate billowing white silk-tissue rim */}
    <path
      d="M90,192 Q132,216 180,214 Q228,216 270,192 Q226,227 180,225 Q134,227 90,192 Z"
      fill="rgba(255,254,250,0.92)"
    />

    {/* 3. RIGHT CURVED KOREAN CORSET WRAP (tucked softly behind left overlap) */}
    <g filter="url(#kwf-fold-sh)">
      <path
        d="M294,182 C264,202 228,224 176,260 L206,264 C248,238 286,216 312,194 C308,188 302,184 294,182 Z"
        fill={`url(#kwf-lapelR-${wrapping.id})`}
      />
      <path
        d="M293,184 C264,202 228,224 180,257"
        stroke="rgba(255,255,255,0.58)"
        strokeWidth="1.3"
        fill="none"
      />
      {/* Subtle inner paper crease */}
      <path
        d="M286,204 C252,222 224,240 202,258"
        stroke={wrapping.shadowHex}
        strokeWidth="1.2"
        opacity="0.35"
        fill="none"
      />
    </g>

    {/* 4. LEFT CURVED KOREAN CORSET WRAP (overlapping gracefully in front!) */}
    <g filter="url(#kwf-fold-sh)">
      <path
        d="M66,180 C98,200 138,222 192,260 L158,264 C116,238 78,216 48,194 C52,188 58,184 66,180 Z"
        fill={`url(#kwf-lapelL-${wrapping.id})`}
      />
      {/* Soft top edge highlight catching studio light */}
      <path
        d="M68,182 C98,201 138,222 188,258"
        stroke="rgba(255,255,255,0.78)"
        strokeWidth="1.4"
        fill="none"
      />
      {/* Silky sheen sweep across front lapel */}
      <path
        d="M72,194 C106,214 140,234 170,254"
        stroke="rgba(255,255,255,0.32)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
    </g>

  </svg>
);

type RibbonProps = { ribbon: RibbonOption; wrapStyle?: string };

/** Half width of each paper model at the waist, so ribbon bands reach both edges */
/**
 * Ukuran tiap bentuk wrapping (kanvas 360x360). Pita dan bunga membaca dari sini,
 * jadi otomatis menyesuaikan saat model diganti.
 * cy = tinggi ikatan pita, half = setengah lebar wrapping di titik itu, bow = skala simpul,
 * rim = batas bibir wadah, fit/dy = skala dan posisi rangkaian bunga.
 */
const WRAP_GEOMETRY: Record<string, { cy: number; half: number; bow: number; rim: number; left: number; right: number; fit: number; dy: number; taper?: number }> = {
  korea: { cy: 255, half: 30, bow: 1, rim: 194, left: 79, right: 281, fit: 0.96, dy: 0 },
  kerucut: { cy: 260, half: 56, bow: 0.82, rim: 192, left: 86, right: 274, fit: 0.9, dy: 0, taper: 0.55 },
  bulat: { cy: 262, half: 29, bow: 0.8, rim: 200, left: 100, right: 260, fit: 0.88, dy: 4 },
  kipas: { cy: 263, half: 21, bow: 0.8, rim: 196, left: 82, right: 278, fit: 0.92, dy: 0 },
  kotak: { cy: 264, half: 97, bow: 0.8, rim: 204, left: 82, right: 278, fit: 0.84, dy: 18, taper: 0.08 },
  keranjang: { cy: 260, half: 87, bow: 0.8, rim: 208, left: 84, right: 276, fit: 0.83, dy: 20, taper: 0.23 },
};

const Bow: React.FC<RibbonProps> = ({ ribbon, wrapStyle = 'korea' }) => {
  const geo = WRAP_GEOMETRY[wrapStyle] ?? WRAP_GEOMETRY.korea;
  const half = geo.half;
  // Setengah lebar wrapping pada ketinggian y, supaya tiap lilitan berhenti tepat di tepi kertas.
  const halfAt = (y: number) => half - (geo.taper ?? 0) * (y - 255);
  const band = (y: number, h: number) =>
    `M${180 - halfAt(y)},${y} Q180,${y + 8} ${180 + halfAt(y)},${y} L${180 + halfAt(y + h)},${y + h} Q180,${y + h + 8} ${180 - halfAt(y + h)},${y + h} Z`;
  const cord = (y: number) => `M${180 - halfAt(y)},${y} Q180,${y + 8} ${180 + halfAt(y)},${y}`;
  const c = ribbon.hex;
  const d = ribbon.darkHex;
  const style = ribbon.style ?? 'ganda';
  const knot = <rect x="170" y="245" width="20" height="20" rx="6" fill={c} stroke={d} strokeWidth="1.5" />;
  const loops = (
    <g fill={c} stroke={d} strokeWidth="1.5">
      <path d="M176,252 C140,212 108,240 130,262 C144,276 164,264 176,258 Z" />
      <path d="M184,252 C220,212 252,240 230,262 C216,276 196,264 184,258 Z" />
    </g>
  );
  const tails = (y: number) => (
    <g fill={c} stroke={d} strokeWidth="1.2">
      <path d={`M174,260 C160,${y - 50} 160,${y - 30} 140,${y} L150,${y - 6} L158,${y + 4} C172,${y - 30} 176,${y - 50} 182,262 Z`} />
      <path d={`M186,260 C200,${y - 50} 200,${y - 30} 220,${y} L210,${y - 6} L202,${y + 4} C188,${y - 30} 184,${y - 50} 178,262 Z`} />
    </g>
  );
  return (
    <svg viewBox="0 0 360 360" className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 60 }}>
      <defs>
      {/* Luxury Silk Satin Ribbon Gradients */}
      <linearGradient id={`bow-outerL-${ribbon.id}`} x1="0%" y1="15%" x2="100%" y2="85%">
        <stop offset="0%" stopColor={ribbon.highlightHex} />
        <stop offset="32%" stopColor={ribbon.hex} />
        <stop offset="76%" stopColor={ribbon.darkHex} />
        <stop offset="100%" stopColor={ribbon.hex} />
      </linearGradient>
      <linearGradient id={`bow-outerR-${ribbon.id}`} x1="100%" y1="15%" x2="0%" y2="85%">
        <stop offset="0%" stopColor={ribbon.highlightHex} />
        <stop offset="30%" stopColor={ribbon.hex} />
        <stop offset="74%" stopColor={ribbon.darkHex} />
        <stop offset="100%" stopColor={ribbon.hex} />
      </linearGradient>
      <linearGradient id={`bow-innerL-${ribbon.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={ribbon.hex} />
        <stop offset="48%" stopColor={ribbon.highlightHex} stopOpacity="0.92" />
        <stop offset="100%" stopColor={ribbon.darkHex} />
      </linearGradient>
      <linearGradient id={`bow-innerR-${ribbon.id}`} x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={ribbon.hex} />
        <stop offset="48%" stopColor={ribbon.highlightHex} stopOpacity="0.88" />
        <stop offset="100%" stopColor={ribbon.darkHex} />
      </linearGradient>
      <linearGradient id={`bow-tailL-${ribbon.id}`} x1="0%" y1="0%" x2="100%" y2="95%">
        <stop offset="0%" stopColor={ribbon.darkHex} />
        <stop offset="28%" stopColor={ribbon.hex} />
        <stop offset="56%" stopColor={ribbon.highlightHex} stopOpacity="0.92" />
        <stop offset="82%" stopColor={ribbon.hex} />
        <stop offset="100%" stopColor={ribbon.darkHex} />
      </linearGradient>
      <linearGradient id={`bow-tailR-${ribbon.id}`} x1="100%" y1="0%" x2="0%" y2="95%">
        <stop offset="0%" stopColor={ribbon.darkHex} />
        <stop offset="32%" stopColor={ribbon.hex} />
        <stop offset="60%" stopColor={ribbon.highlightHex} stopOpacity="0.88" />
        <stop offset="84%" stopColor={ribbon.hex} />
        <stop offset="100%" stopColor={ribbon.darkHex} />
      </linearGradient>
      <linearGradient id={`bow-knot-${ribbon.id}`} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor={ribbon.highlightHex} />
        <stop offset="42%" stopColor={ribbon.hex} />
        <stop offset="100%" stopColor={ribbon.darkHex} />
      </linearGradient>
      <linearGradient id={`bow-band-${ribbon.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={ribbon.highlightHex} />
        <stop offset="38%" stopColor={ribbon.hex} />
        <stop offset="100%" stopColor={ribbon.darkHex} />
      </linearGradient>

      {/* Soft realistic shadows */}
      <filter id="kwf-fold-sh" x="-15%" y="-15%" width="130%" height="135%">
        <feDropShadow dx="0" dy="3" stdDeviation="3.5" floodColor="#450b23" floodOpacity="0.14" />
      </filter>
      <filter id="bow-shadow" x="-30%" y="-18%" width="160%" height="165%">
        <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#2d1a21" floodOpacity="0.28" />
      </filter>
      <filter id="bow-loop-sh" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#2d1a21" floodOpacity="0.22" />
      </filter>
      </defs>
      <g transform={`translate(0 ${geo.cy - 255})`}>
        {style === 'lilit' ? (
          <g fill={c} stroke={d} strokeWidth="1">
            <path d={band(236, 7)} />
            <path d={band(248, 7)} />
            <path d={band(260, 7)} />
          </g>
        ) : style !== 'tali' ? (
          <path d={band(247, 14)} fill={style === 'panjang' || style === 'ganda' ? c : d} />
        ) : (
          <path d={`${cord(250)} ${cord(256)} ${cord(262)}`} fill="none" stroke={c} strokeWidth="3" strokeLinecap="round" />
        )}
        <g transform={`translate(180 255) scale(${geo.bow}) translate(-180 -255)`}>

      {style === 'ganda' && (
        <>
    {/* 5. LUXURY DOUBLE-LOOP SILK SATIN BOW */}
    <g filter="url(#bow-shadow)">
      {/* Tiny horizontal tension gather creases near knot */}
      <path d="M152,251 Q166,253 176,251" stroke={ribbon.highlightHex} strokeWidth="0.9" opacity="0.55" fill="none" />
      <path d="M152,259 Q166,261 176,259" stroke={ribbon.darkHex} strokeWidth="1" opacity="0.45" fill="none" />
      <path d="M208,251 Q194,253 184,251" stroke={ribbon.highlightHex} strokeWidth="0.9" opacity="0.55" fill="none" />
      <path d="M208,259 Q194,261 184,259" stroke={ribbon.darkHex} strokeWidth="1" opacity="0.45" fill="none" />

      {/* Graceful long silk ribbon TAILS (draped asymmetrically with scissors-cut notch!) */}
      {/* Left flowing tail */}
      <path
        d="M174,258 C166,278 156,300 132,332 Q144,328 150,338 C166,306 175,282 181,260 Z"
        fill={`url(#bow-tailL-${ribbon.id})`}
      />
      {/* Satin ridge sheen down left tail */}
      <path
        d="M175,263 C166,282 156,304 143,326"
        stroke="rgba(255,255,255,0.42)"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Right flowing tail (slightly longer & gently curved outward) */}
      <path
        d="M184,258 C194,280 206,306 230,336 Q216,331 208,342 C196,308 187,284 180,260 Z"
        fill={`url(#bow-tailR-${ribbon.id})`}
      />
      {/* Satin ridge sheen down right tail */}
      <path
        d="M187,264 C196,284 206,306 219,329"
        stroke="rgba(255,255,255,0.38)"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />

      {/* BACK SHADOWED OPENINGS inside loops (gives lush 3D puffy volume!) */}
      <path
        d="M174,256 C140,238 112,248 119,267 C126,282 154,274 176,260 Z"
        fill={ribbon.darkHex}
        opacity="0.72"
      />
      <path
        d="M186,256 C220,238 248,248 241,267 C234,282 206,274 184,260 Z"
        fill={ribbon.darkHex}
        opacity="0.72"
      />

      {/* OUTER WIDE LEFT LOOP (drooping silk curve) */}
      <g filter="url(#bow-loop-sh)">
        <path
          d="M176,252 C148,224 108,222 106,246 C104,268 140,270 176,258 Z"
          fill={`url(#bow-outerL-${ribbon.id})`}
        />
        {/* Silky specular sheen wave */}
        <path
          d="M168,249 C144,232 118,232 115,246"
          stroke={ribbon.highlightHex}
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </g>

      {/* OUTER WIDE RIGHT LOOP */}
      <g filter="url(#bow-loop-sh)">
        <path
          d="M184,252 C212,224 252,222 254,246 C256,268 220,270 184,258 Z"
          fill={`url(#bow-outerR-${ribbon.id})`}
        />
        <path
          d="M192,249 C216,232 242,232 245,246"
          stroke={ribbon.highlightHex}
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.58"
        />
      </g>

      {/* INNER TUCKED LEFT LOOP (creates multi-layer luxury double bow!) */}
      <path
        d="M176,255 C154,240 128,246 126,261 C125,274 152,272 176,259 Z"
        fill={`url(#bow-innerL-${ribbon.id})`}
      />
      <path
        d="M168,255 C150,247 136,251 134,259"
        stroke="rgba(255,255,255,0.46)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* INNER TUCKED RIGHT LOOP */}
      <path
        d="M184,255 C206,240 232,246 234,261 C235,274 208,272 184,259 Z"
        fill={`url(#bow-innerR-${ribbon.id})`}
      />
      <path
        d="M192,255 C210,247 224,251 226,259"
        stroke="rgba(255,255,255,0.44)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Deep pinch creases entering knot */}
      <path d="M166,251 L176,255 L164,261" stroke={ribbon.darkHex} strokeWidth="1.1" opacity="0.48" fill="none" />
      <path d="M194,251 L184,255 L196,261" stroke={ribbon.darkHex} strokeWidth="1.1" opacity="0.48" fill="none" />

      {/* PLUSH SCULPTED CENTER KNOT (soft hourglass pillow shape!) */}
      <g filter="url(#bow-loop-sh)">
        <path
          d="M170,246 Q180,243 190,246 Q193,255 190,264 Q180,267 170,264 Q167,255 170,246 Z"
          fill={`url(#bow-knot-${ribbon.id})`}
        />
        {/* Soft silk sheen highlight across knot top */}
        <path
          d="M173,249 Q180,247 187,249"
          stroke="rgba(255,255,255,0.62)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Delicate horizontal pinched knot wrinkle */}
        <path
          d="M171,256 Q180,258 189,256"
          stroke={ribbon.darkHex}
          strokeWidth="0.9"
          opacity="0.32"
          fill="none"
        />
      </g>
    </g>
        </>
      )}
      {style === 'simpul' && (
        <g>
          
          {tails(318)}
          {loops}
          {knot}
        </g>
      )}
      {style === 'mawar' && (
        <g>
          
          {tails(312)}
          <g fill={c} stroke={d} strokeWidth="1.3">
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a) => (
              <ellipse key={a} cx="180" cy="233" rx="11" ry="22" transform={`rotate(${a} 180 255)`} />
            ))}
            <circle cx="180" cy="255" r="18" fill={d} />
            <circle cx="180" cy="255" r="10" />
          </g>
        </g>
      )}
      {style === 'panjang' && (
        <g>
          
          <g fill="none" stroke={c} strokeWidth="11" strokeLinecap="round">
            <path d="M174,260 C130,290 190,310 138,354" />
            <path d="M186,260 C230,290 170,310 222,354" />
          </g>
          {loops}
          {knot}
        </g>
      )}
      {style === 'lilit' && (
        <g>
          
          <g fill={c} stroke={d} strokeWidth="1.3">
            <path d="M176,254 C158,236 142,250 152,262 C160,270 170,262 176,258 Z" />
            <path d="M184,254 C202,236 218,250 208,262 C200,270 190,262 184,258 Z" />
            <path d="M175,260 L164,290 L172,286 L178,292 L182,260 Z" />
            <path d="M185,260 L196,290 L188,286 L182,292 L178,260 Z" />
            <rect x="173" y="249" width="14" height="14" rx="4" />
          </g>
        </g>
      )}
      {style === 'tali' && (
        <g fill="none" stroke={c} strokeWidth="3" strokeLinecap="round">
          <path d="M180,256 C145,225 135,265 180,256 C225,225 225,265 180,256" />
          <path d="M180,256 C172,285 165,295 160,315 M180,256 C190,285 196,295 204,310" />
        </g>
      )}
        </g>
      </g>
    </svg>
  );
};

/** Wrapping models other than the Korean fold */
const ShapeBack: React.FC<{ wrapping: WrappingOption }> = ({ wrapping: w }) => (
  <svg viewBox="0 0 360 360" className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 4 }}>
    <g fill={w.shadowHex} stroke={w.borderHex} strokeWidth="1.5">
      {w.style === 'kerucut' && <path d="M180,320 L34,112 Q90,46 180,40 Q270,46 326,112 Z" />}
      {w.style === 'bulat' && (
        <g>
          {Array.from({ length: 18 }, (_, i) => (
            <circle key={i} cx={180 + 104 * Math.cos((i * Math.PI) / 9)} cy={152 + 104 * Math.sin((i * Math.PI) / 9)} r="24" fill={w.hex} />
          ))}
          <circle cx="180" cy="152" r="112" stroke="none" />
        </g>
      )}
      {w.style === 'kipas' && (
        <g>
          <path d="M180,266 L34,138 Q62,34 180,24 Q298,34 326,138 Z" />
          <path d="M180,266 L78,66 M180,266 L130,36 M180,266 L180,24 M180,266 L230,36 M180,266 L282,66" stroke={w.highlightHex} fill="none" />
        </g>
      )}
      {w.style === 'kotak' && <path d="M78,200 L96,150 L264,150 L282,200 Z" />}
      {w.style === 'keranjang' && <path d="M88,212 C80,40 280,40 272,212" fill="none" stroke={w.shadowHex} strokeWidth="12" />}
    </g>
  </svg>
);

const ShapeFront: React.FC<{ wrapping: WrappingOption }> = ({ wrapping: w }) => (
  <svg viewBox="0 0 360 360" className="pointer-events-none absolute inset-0 h-full w-full" style={{ zIndex: 30 }}>
    <g fill={w.hex} stroke={w.borderHex} strokeWidth="2">
      {w.style === 'kerucut' && (
        <g>
          <path d="M82,184 Q180,232 278,184 L192,340 Q180,348 168,340 Z" />
          <path d="M82,184 Q150,226 204,230 L174,344 L168,340 Z" fill={w.highlightHex} />
          <path d="M278,184 Q232,220 190,236 L182,345 L192,340 Z" fill={w.highlightHex} />
        </g>
      )}
      {w.style === 'bulat' && (
        <g>
          <path d="M92,192 Q114,222 136,206 Q158,236 180,214 Q202,236 224,206 Q246,222 268,192 Q250,250 208,262 L232,332 Q206,318 180,338 Q154,318 128,332 L152,262 Q110,250 92,192 Z" />
        </g>
      )}
      {w.style === 'kipas' && (
        <g>
          <path d="M72,190 Q180,246 288,190 L200,264 L238,334 Q180,350 122,334 L160,264 Z" />
          <path d="M72,190 L180,262 L160,264 Z" fill={w.highlightHex} />
        </g>
      )}
      {w.style === 'kotak' && (
        <g>
          <path d="M78,200 Q180,222 282,200 L272,330 Q180,344 88,330 Z" />
          <path d="M78,200 Q180,222 282,200 L281,218 Q180,240 79,218 Z" fill={w.highlightHex} />
        </g>
      )}
      {w.style === 'keranjang' && (
        <g>
          <path d="M80,204 Q180,230 280,204 L252,326 Q180,344 108,326 Z" />
          <path d="M87,236 Q180,262 273,236 M95,268 Q180,294 265,268 M102,298 Q180,322 258,298 M126,218 L144,332 M180,222 L180,336 M234,218 L216,332" fill="none" stroke={w.shadowHex} strokeWidth="5" />
          <path d="M80,204 Q180,230 280,204" fill="none" stroke={w.shadowHex} strokeWidth="12" strokeLinecap="round" />
        </g>
      )}
    </g>
  </svg>
);

const WrapBack: React.FC<{ wrapping: WrappingOption }> = ({ wrapping }) =>
  wrapping.style === 'korea' ? <KoreanWrappingBack wrapping={wrapping} /> : <ShapeBack wrapping={wrapping} />;

const WrapFront: React.FC<{ wrapping: WrappingOption; hasStems: boolean }> = ({ wrapping, hasStems }) =>
  wrapping.style === 'korea' ? <KoreanWrappingFrontAndBow wrapping={wrapping} hasStems={hasStems} /> : <ShapeFront wrapping={wrapping} />;

/** Close-up of the ribbon model */
export const RibbonThumb: React.FC<{ ribbonId: string }> = ({ ribbonId }) => (
  <span className="relative mx-auto block h-[104px] w-[110px] overflow-hidden" aria-hidden="true">
    <span className="absolute block h-[360px] w-[360px] origin-top-left" style={{ left: -71, top: -144, transform: 'scale(0.7)' }}>
      <Bow ribbon={getRibbonById(ribbonId)} />
    </span>
  </span>
);

/** Small preview used by the model pickers */
export const BouquetThumb: React.FC<{ wrappingId: string; ribbonId: string }> = ({ wrappingId, ribbonId }) => (
  <span className="relative mx-auto block h-[90px] w-[90px] overflow-hidden" aria-hidden="true">
    <span className="absolute left-0 top-0 block h-[360px] w-[360px] origin-top-left scale-25">
      <WrapBack wrapping={getWrappingById(wrappingId)} />
      <WrapFront wrapping={getWrappingById(wrappingId)} hasStems={false} />
      <Bow ribbon={getRibbonById(ribbonId)} wrapStyle={getWrappingById(wrappingId).style} />
    </span>
  </span>
);

/** Bunga bebas di atas bibir wadah; di bawahnya hanya terlihat di dalam mulut wrapping. */
function flowerClip(style: string): string {
  const g = WRAP_GEOMETRY[style] ?? WRAP_GEOMETRY.korea;
  const low = g.rim + 58;
  return `polygon(-90px -90px, 450px -90px, 450px ${g.rim}px, ${g.right}px ${g.rim}px, 205px ${low}px, 155px ${low}px, ${g.left}px ${g.rim}px, -90px ${g.rim}px)`;
}

interface PlacedStem {
  key: string;
  flower: Flower;
  angleDeg: number;
  offsetX: number;
  heightPx: number;
  bottomPx: number;
  zIndex: number;
  flip: boolean;
}

const BOUQUET_SCALE: Record<BouquetSize, number> = { Small: 0.8, Medium: 0.9, Large: 1 };

/**
 * Wide, airy, authentic florist hand-tied bouquet fan:
 * Spreads stems cleanly from -38° to +38° across back / mid / front tiers
 * so every single flower variety added by the user stays distinctly visible!
 */
function buildFloristFan(stems: Record<string, number>, size: BouquetSize): PlacedStem[] {
  const fillers: Flower[] = [];
  const focals: Flower[] = [];
  const leaves: Flower[] = [];

  for (const [id, qty] of Object.entries(stems)) {
    const f = getFlowerById(id);
    if (!f || qty <= 0) continue;
    const cap = f.isFiller ? Math.min(qty, 4) : Math.min(qty, 8);
    for (let i = 0; i < cap; i++) {
      if (f.isLeaf) leaves.push(f);
      else if (f.isFiller) fillers.push(f);
      else focals.push(f);
    }
  }

  // Round-robin interleave so mixed flower types alternate nicely across the fan
  const buckets = new Map<string, Flower[]>();
  for (const f of focals) {
    const list = buckets.get(f.id) ?? [];
    list.push(f);
    buckets.set(f.id, list);
  }
  const bucketArr = Array.from(buckets.values());
  const interleaved: Flower[] = [];
  let r = 0;
  while (interleaved.length < focals.length) {
    let pushed = false;
    for (const list of bucketArr) {
      if (r < list.length) {
        interleaved.push(list[r]);
        pushed = true;
      }
    }
    if (!pushed) break;
    r++;
  }

  const sizeScale = 1; // ukuran diatur BOUQUET_SCALE agar bunga, wrapping, dan pita sebanding
  void size;

  const fanMap: Record<
    number,
    { angle: number; ox: number; h: number; b: number; z: number }[]
  > = {
    1: [{ angle: 0, ox: 0, h: 205, b: 84, z: 20 }],
    2: [
      { angle: -18, ox: -12, h: 198, b: 84, z: 18 },
      { angle: 16, ox: 12, h: 194, b: 84, z: 20 },
    ],
    3: [
      { angle: -27, ox: -16, h: 188, b: 82, z: 16 },
      { angle: 0, ox: 0, h: 208, b: 86, z: 19 },
      { angle: 26, ox: 16, h: 186, b: 82, z: 17 },
    ],
    4: [
      { angle: -31, ox: -18, h: 184, b: 80, z: 15 },
      { angle: -10, ox: -6, h: 210, b: 86, z: 18 },
      { angle: 12, ox: 8, h: 204, b: 86, z: 19 },
      { angle: 31, ox: 18, h: 180, b: 80, z: 16 },
    ],
    5: [
      { angle: -34, ox: -20, h: 182, b: 78, z: 14 },
      { angle: -15, ox: -8, h: 210, b: 88, z: 17 },
      { angle: 14, ox: 8, h: 206, b: 88, z: 18 },
      { angle: 34, ox: 20, h: 178, b: 78, z: 15 },
      { angle: 0, ox: 0, h: 162, b: 74, z: 23 },
    ],
    6: [
      { angle: -36, ox: -20, h: 180, b: 78, z: 13 },
      { angle: -19, ox: -10, h: 212, b: 88, z: 15 },
      { angle: 2, ox: 0, h: 218, b: 90, z: 16 },
      { angle: 21, ox: 10, h: 204, b: 86, z: 17 },
      { angle: 36, ox: 20, h: 174, b: 78, z: 14 },
      { angle: -6, ox: -4, h: 156, b: 72, z: 23 },
    ],
  };

  const placed: PlacedStem[] = [];

  const fillerSlots = [
    { angle: -40, ox: -20, h: 196, b: 86, z: 9 },
    { angle: 40, ox: 20, h: 194, b: 86, z: 9 },
    { angle: -20, ox: -8, h: 216, b: 90, z: 10 },
    { angle: 20, ox: 8, h: 214, b: 90, z: 10 },
  ];
  fillers.forEach((f, idx) => {
    const slot = fillerSlots[idx % fillerSlots.length];
    placed.push({
      key: `filler-${idx}`,
      flower: f,
      angleDeg: slot.angle,
      offsetX: slot.ox,
      heightPx: Math.round(slot.h * sizeScale),
      bottomPx: slot.b,
      zIndex: slot.z,
      flip: idx % 2 === 1,
    });
  });
  if (fillers.length >= 2) {
    placed.push({
      key: 'filler-crown',
      flower: fillers[0],
      angleDeg: 0,
      offsetX: 0,
      heightPx: Math.round(224 * sizeScale),
      bottomPx: 92,
      zIndex: 8,
      flip: false,
    });
  }

  // Foliage fans out behind the blooms, alternating left and right
  leaves.slice(0, 10).forEach((f, idx) => {
    const side = idx % 2 === 0 ? -1 : 1;
    const meta = STEM_IMAGES[f.id];
    placed.push({
      key: `leaf-${f.id}-${idx}`,
      flower: f,
      angleDeg: side * (42 - Math.floor(idx / 2) * 9),
      offsetX: side * 14,
      heightPx: Math.round(236 * meta.scale * sizeScale),
      bottomPx: 84,
      zIndex: 9,
      flip: side > 0,
    });
  });

  if (interleaved.length > 0 && interleaved.length <= 6) {
    const slots = fanMap[interleaved.length];
    interleaved.forEach((f, idx) => {
      const slot = slots[idx];
      const meta = STEM_IMAGES[f.id] ?? STEM_IMAGES.rose;
      placed.push({
        key: `stem-${f.id}-${idx}`,
        flower: f,
        angleDeg: slot.angle,
        offsetX: slot.ox,
        heightPx: Math.round(slot.h * meta.scale * sizeScale),
        bottomPx: slot.b,
        zIndex: slot.z,
        flip: idx % 2 === 1,
      });
    });
  } else if (interleaved.length > 6) {
    const total = interleaved.length;
    const backCount = Math.ceil(total * 0.56);
    interleaved.forEach((f, idx) => {
      const isBack = idx < backCount;
      const tierIdx = isBack ? idx : idx - backCount;
      const tierTotal = isBack ? backCount : total - backCount;
      const t = tierTotal === 1 ? 0.5 : tierIdx / (tierTotal - 1);
      const spread = isBack ? 72 : 46;
      const angle = (t - 0.5) * spread;
      const arch = (1 - Math.abs(t - 0.5) * 2) * 24;
      const meta = STEM_IMAGES[f.id] ?? STEM_IMAGES.rose;
      const baseH = isBack ? 184 + arch : 148 + arch * 0.7;

      placed.push({
        key: `stem-${f.id}-${idx}`,
        flower: f,
        angleDeg: Math.round(angle),
        offsetX: Math.round((t - 0.5) * (isBack ? 34 : 24)),
        heightPx: Math.round(baseH * meta.scale * sizeScale),
        bottomPx: isBack ? 84 : 72,
        zIndex: isBack ? 12 + (tierIdx % 3) : 21 + (tierIdx % 3),
        flip: idx % 2 === 1,
      });
    });
  }

  return placed;
}

export const LiveBouquetStage: React.FC<LiveBouquetStageProps> = ({
  stems,
  wrappingId,
  ribbonId,
  size,
  totalStems,
}) => {
  const [viewMode, setViewMode] = useState<'live' | 'photo'>('live');
  const wrapping = getWrappingById(wrappingId);
  const ribbon = getRibbonById(ribbonId);
  const referenceImg = getReferenceBouquetImage(stems, wrappingId);

  const placedStems = useMemo(() => buildFloristFan(stems, size), [stems, size]);

  const paletteDots = useMemo(() => {
    const unique: { id: string; hex: string; name: string }[] = [];
    for (const [id, qty] of Object.entries(stems)) {
      if (qty <= 0) continue;
      const f = getFlowerById(id);
      if (f) unique.push({ id: f.id, hex: f.swatchHex, name: f.shortName });
    }
    return unique;
  }, [stems]);

  return (
    <div
      className="relative h-[400px] w-full overflow-hidden rounded-[14px] border border-[#ebd5dd] transition-all duration-500 select-none"
      style={{ background: wrapping.stageTint }}
    >
      {/* Warm editorial sunlight + luminous floral aura behind crown */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.68) 0%, rgba(255,246,249,0.22) 38%, transparent 66%), radial-gradient(ellipse at 22% 10%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 58%), linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(75,18,40,0.06) 100%)',
        }}
      />

      {/* Warm tabletop surface */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[88px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.38) 0%, rgba(246,241,236,0.92) 40%, rgba(232,224,216,0.97) 100%)',
          borderTop: '1px solid rgba(255,255,255,0.7)',
        }}
      />

      {/* Top Controls Row (prevents overlap on narrow screens) */}
      <div className="absolute left-3 right-3 top-3 z-40 flex items-center justify-between gap-2">
        {/* View Mode Toggle */}
        <div className="flex shrink-0 items-center gap-1 rounded-full bg-white/90 backdrop-blur-md p-1 border border-[#ebd5dd]/80 shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode('live')}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
              viewMode === 'live'
                ? 'bg-[#5e0f30] text-white shadow-xs'
                : 'text-[#6a4754] hover:text-[#5e0f30]'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            Live
          </button>
          <button
            type="button"
            onClick={() => setViewMode('photo')}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
              viewMode === 'photo'
                ? 'bg-[#5e0f30] text-white shadow-xs'
                : 'text-[#6a4754] hover:text-[#5e0f30]'
            }`}
          >
            <Camera className="h-3 w-3" />
            Studio
          </button>
        </div>

      </div>

      {/* MODE: STUDIO PHOTO */}
      {viewMode === 'photo' ? (
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={referenceImg}
            alt="Pratinjau Studio Buket"
            className="h-full w-full object-cover object-center transition-all duration-500"
          />
          <div
            className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-[0.12] transition-colors duration-500"
            style={{ backgroundColor: wrapping.hex }}
          />
        </div>
      ) : (
        /* MODE: LUXURY KOREAN HAND-TIED BOUQUET */
        <div className="relative h-full w-full flex items-end justify-center pb-[46px] bg-[radial-gradient(circle_at_50%_38%,#fff3f6_0%,#f6d3de_60%,#e9b9c9_100%)]">
          {/* Soft table contact shadow */}
          <div
            className="pointer-events-none absolute bottom-[58px] left-1/2 -translate-x-1/2 h-4 rounded-full blur-md transition-all duration-500"
            style={{
              width:
                totalStems === 0
                  ? '96px'
                  : size === 'Large'
                  ? '168px'
                  : size === 'Small'
                  ? '120px'
                  : '146px',
              backgroundColor: 'rgba(58, 18, 32, 0.22)',
            }}
          />

          {/* Bouquet Canvas (scales smoothly on narrow mobile & lg sidebars) */}
          <div className="relative h-[360px] w-[360px] shrink-0 origin-bottom scale-[0.82] min-[400px]:scale-[0.94] sm:scale-100 lg:scale-[0.84] xl:scale-[0.88] 2xl:scale-100 transition-transform duration-300">
            <div className="absolute inset-0 transition-transform duration-500" style={{ transform: `scale(${BOUQUET_SCALE[size]})`, transformOrigin: '50% 95%' }}>
            {/* 1. Back Korean Wrapping Paper */}
            <WrapBack wrapping={wrapping} />

            {/* 2. Graceful Silver-Dollar Eucalyptus foliage */}
            {totalStems > 0 && (
              <svg
                viewBox="0 0 360 360"
                className="pointer-events-none absolute inset-0 h-full w-full"
                style={{ zIndex: 7 }}
              >
                <defs>
                  <linearGradient id="euc-leaf-a" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9ab398" />
                    <stop offset="55%" stopColor="#779374" />
                    <stop offset="100%" stopColor="#567054" />
                  </linearGradient>
                  <linearGradient id="euc-leaf-b" x1="100%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#aec3aa" />
                    <stop offset="55%" stopColor="#86a082" />
                    <stop offset="100%" stopColor="#607b5e" />
                  </linearGradient>
                  <filter id="euc-sh" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" floodColor="#2d1a21" floodOpacity="0.14" />
                  </filter>
                </defs>
                {/* Left arching silver-dollar eucalyptus sprig */}
                <g transform="translate(88 186) rotate(-36)" filter="url(#euc-sh)" opacity="0.94">
                  <path d="M22,78 C12,42 2,8 -6,-36" stroke="#4f674b" strokeWidth="1.7" fill="none" strokeLinecap="round" />
                  <ellipse cx="-6" cy="-28" rx="7.5" ry="6.5" transform="rotate(-16 -6 -28)" fill="url(#euc-leaf-b)" />
                  <ellipse cx="-12" cy="-8" rx="10.5" ry="8.5" transform="rotate(-24 -12 -8)" fill="url(#euc-leaf-a)" />
                  <path d="M-4,-6 L-18,-10" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
                  <ellipse cx="9" cy="-2" rx="9.5" ry="8" transform="rotate(24 9 -2)" fill="url(#euc-leaf-b)" />
                  <path d="M2,0 L15,-4" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
                  <ellipse cx="-8" cy="18" rx="11.5" ry="9" transform="rotate(-22 -8 18)" fill="url(#euc-leaf-a)" />
                  <path d="M1,20 L-16,16" stroke="rgba(255,255,255,0.26)" strokeWidth="0.8" />
                  <ellipse cx="14" cy="24" rx="10.5" ry="8" transform="rotate(22 14 24)" fill="url(#euc-leaf-b)" />
                  <ellipse cx="0" cy="40" rx="10" ry="7.5" transform="rotate(-16 0 40)" fill="url(#euc-leaf-a)" />
                </g>
                {/* Right arching silver-dollar eucalyptus sprig */}
                <g transform="translate(272 186) rotate(36)" filter="url(#euc-sh)" opacity="0.94">
                  <path d="M-22,78 C-12,42 -2,8 6,-36" stroke="#4f674b" strokeWidth="1.7" fill="none" strokeLinecap="round" />
                  <ellipse cx="6" cy="-28" rx="7.5" ry="6.5" transform="rotate(16 6 -28)" fill="url(#euc-leaf-b)" />
                  <ellipse cx="12" cy="-8" rx="10.5" ry="8.5" transform="rotate(24 12 -8)" fill="url(#euc-leaf-a)" />
                  <path d="M4,-6 L18,-10" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
                  <ellipse cx="-9" cy="-2" rx="9.5" ry="8" transform="rotate(-24 -9 -2)" fill="url(#euc-leaf-b)" />
                  <path d="M-2,0 L-15,-4" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
                  <ellipse cx="8" cy="18" rx="11.5" ry="9" transform="rotate(22 8 18)" fill="url(#euc-leaf-a)" />
                  <path d="M-1,20 L16,16" stroke="rgba(255,255,255,0.26)" strokeWidth="0.8" />
                  <ellipse cx="-14" cy="24" rx="10.5" ry="8" transform="rotate(-22 -14 24)" fill="url(#euc-leaf-b)" />
                  <ellipse cx="0" cy="40" rx="10" ry="7.5" transform="rotate(16 0 40)" fill="url(#euc-leaf-a)" />
                </g>
                {/* Soft subtle crown sprig peeking behind back-center blooms */}
                <g transform="translate(180 120) rotate(-6)" opacity="0.82">
                  <path d="M0,48 C-2,24 -1,2 2,-22" stroke="#5a7456" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                  <ellipse cx="-8" cy="-8" rx="8" ry="6.2" transform="rotate(-26 -8 -8)" fill="url(#euc-leaf-b)" />
                  <ellipse cx="9" cy="-4" rx="8" ry="6.2" transform="rotate(26 9 -4)" fill="url(#euc-leaf-a)" />
                  <ellipse cx="2" cy="-22" rx="6.5" ry="5.5" fill="url(#euc-leaf-b)" />
                </g>
              </svg>
            )}

            {/* 3. Standing Flower Stems */}
            {totalStems === 0 ? (
              <div
                className="absolute left-1/2 top-[134px] -translate-x-1/2 flex flex-col items-center justify-center text-center px-4 w-[180px]"
                style={{ zIndex: 25 }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/92 border border-dashed border-[#d4c3c9] text-[#a96fa3] shadow-xs mb-2">
                  <Flower2 className="h-5 w-5" />
                </div>
                <p className="text-[11.5px] font-semibold text-[#5e0f30] leading-snug">
                  Buket masih kosong
                </p>
                <p className="text-[10.5px] text-[#6a4754] leading-snug mt-0.5">
                  Tekan + pada bunga favoritmu
                </p>
              </div>
            ) : (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: 18, clipPath: flowerClip(wrapping.style ?? 'korea') }}
              >
              <div
                className="absolute inset-0 transition-transform duration-500"
                style={{
                  transform: `translateY(${(WRAP_GEOMETRY[wrapping.style ?? 'korea'] ?? WRAP_GEOMETRY.korea).dy}px) scale(${(WRAP_GEOMETRY[wrapping.style ?? 'korea'] ?? WRAP_GEOMETRY.korea).fit})`,
                  transformOrigin: '50% 60%',
                }}
              >
                {placedStems.map((stem) => {
                  if (stem.flower.isFiller) {
                    return (
                      <div
                        key={stem.key}
                        className="pointer-events-none absolute left-1/2"
                        style={{
                          bottom: `${stem.bottomPx}px`,
                          height: `${stem.heightPx}px`,
                          width: `${Math.round(stem.heightPx * 0.56)}px`,
                          marginLeft: `${-Math.round(stem.heightPx * 0.28) + stem.offsetX}px`,
                          transformOrigin: '50% 94%',
                          transform: `rotate(${stem.angleDeg}deg)`,
                          zIndex: stem.zIndex,
                        }}
                      >
                        <div className="h-full w-full animate-stem-enter">
                          <BabysBreathSprig
                            className="h-full w-full drop-shadow-[0_3px_6px_rgba(45,26,33,0.11)]"
                            flip={stem.flip}
                          />
                        </div>
                      </div>
                    );
                  }

                  const meta = STEM_IMAGES[stem.flower.id] ?? STEM_IMAGES.rose;
                  const widthPx = Math.round(stem.heightPx * meta.aspect);
                  const isFrontTier = stem.zIndex >= 19;
                  return (
                    <div
                      key={stem.key}
                      className="pointer-events-none absolute left-1/2"
                      style={{
                        bottom: `${stem.bottomPx}px`,
                        height: `${stem.heightPx}px`,
                        width: `${widthPx}px`,
                        marginLeft: `${-widthPx / 2 + stem.offsetX}px`,
                        transformOrigin: '50% 92%',
                        transform: `rotate(${stem.angleDeg}deg)`,
                        zIndex: stem.zIndex,
                      }}
                    >
                      <div className="h-full w-full animate-stem-enter">
                        <img
                          src={meta.src}
                          alt={stem.flower.name}
                          style={{
                            filter: isFrontTier
                              ? 'saturate(1.22) contrast(1.08) drop-shadow(0 8px 14px rgba(45,26,33,0.22))'
                              : 'saturate(1.14) contrast(1.05) drop-shadow(0 5px 10px rgba(45,26,33,0.16))',
                          }}
                          className={`h-full w-full object-contain object-bottom ${
                            stem.flip ? '-scale-x-100' : ''
                          }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              </div>

            )}

            {/* 4. Front Sculpted Wrapping Collar + Luxury Double-Loop Satin Bow */}
            <WrapFront wrapping={wrapping} hasStems={totalStems > 0} />
            <Bow ribbon={ribbon} wrapStyle={wrapping.style} />
            </div>
          </div>
        </div>
      )}

      {/* Bottom Controls Row (prevents overlap on narrow screens) */}
      <div className="absolute bottom-3 left-3 right-3 z-40 flex items-center justify-between gap-2">
        {/* Size • Stem Count Chip */}
        <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white/94 backdrop-blur-md px-3 py-1.5 text-[12px] font-semibold text-[#2d1a21] shadow-xs border border-[#ebd5dd]/80">
          <span>
            {size} • {totalStems} tangkai
          </span>
        </div>

        {/* Active Flower Color Palette Dots */}
        {paletteDots.length > 0 && viewMode === 'live' && (
          <div
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/94 backdrop-blur-md px-2.5 py-1.5 shadow-xs border border-[#ebd5dd]/80"
            title={`Palet aktif: ${paletteDots.map((p) => p.name).join(', ')}`}
          >
            {paletteDots.slice(0, 5).map((dot) => (
              <span
                key={dot.id}
                className="h-3 w-3 rounded-full border border-[#2d1a21]/15 transition-transform hover:scale-125"
                style={{ backgroundColor: dot.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
