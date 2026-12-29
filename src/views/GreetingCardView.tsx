import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import {
  GREETING_SAMPLES,
  calculateBouquetTotals,
  formatRupiah,
  getReferenceBouquetImage,
} from '../data/bloomifyData';
import type {
  BouquetSize,
  CardFont,
  CardPaper,
  GreetingCardState,
  Occasion,
} from '../types';
import { GreetingCardPreview } from '../components/GreetingCardPreview';
import { StepProgress } from '../components/Layout';

interface GreetingCardViewProps {
  occasion: Occasion;
  selectedSize: BouquetSize;
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  card: GreetingCardState;
  onCardChange: (next: Partial<GreetingCardState>) => void;
  onGoHome: () => void;
  onBack: () => void;
  onNext: () => void;
}

const MAX_MESSAGE = 200;

export const GreetingCardView: React.FC<GreetingCardViewProps> = ({
  occasion,
  selectedSize,
  stems,
  wrappingId,
  ribbonId,
  card,
  onCardChange,
  onGoHome,
  onBack,
  onNext,
}) => {
  const totals = calculateBouquetTotals(stems, wrappingId, ribbonId);
  const samples = GREETING_SAMPLES[occasion];
  const refImg = getReferenceBouquetImage(stems, wrappingId);

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8] pb-16">
      {/* Header */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 pt-7 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-[12.5px] text-[#6a4754] mb-1.5">
              <button
                type="button"
                onClick={onGoHome}
                className="hover:text-[#5e0f30] cursor-pointer"
              >
                Beranda
              </button>
              <span className="mx-2 text-[#c9b7be]">/</span>
              <button
                type="button"
                onClick={onBack}
                className="hover:text-[#5e0f30] cursor-pointer"
              >
                Rakit Buket
              </button>
              <span className="mx-2 text-[#c9b7be]">/</span>
              <span className="font-medium text-[#5e0f30]">Kartu Ucapan</span>
            </p>
            <h1 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5e0f30] leading-tight">
              Kartu Ucapan Personal
            </h1>
            <p className="text-[14px] text-[#6a4754] mt-1">
              Tulis pesan untuk penerima. Kartu di sebelah ikut berubah selagi kamu mengetik.
            </p>
          </div>
          <StepProgress
            activeStep={2}
            onStepClick={(s) => {
              if (s === 1) onBack();
              if (s === 3) onNext();
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Form */}
          <div className="min-w-0 lg:col-span-5">
            <div className="card-soft rounded-2xl p-5 sm:p-6 space-y-5">
              <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                Detail Kartu Ucapan
              </h2>

              {/* Untuk */}
              <div>
                <label className="block text-[13px] font-semibold text-[#2d1a21] mb-1.5">
                  Untuk:
                </label>
                <input
                  type="text"
                  value={card.to}
                  onChange={(e) => onCardChange({ to: e.target.value })}
                  placeholder="Nama penerima"
                  className="w-full rounded-xl border border-[#d4c3c9] bg-white px-4 py-2.5 text-[14px] text-[#2d1a21] outline-none focus:border-[#5e0f30] focus:ring-2 focus:ring-[#fde3ec] transition-all"
                />
                <p className="text-[11.5px] text-[#6a4754] mt-1">
                  Nama ini tampil di bagian atas kartu.
                </p>
              </div>

              {/* Dari */}
              <div>
                <label className="block text-[13px] font-semibold text-[#2d1a21] mb-1.5">
                  Dari:
                </label>
                <input
                  type="text"
                  value={card.from}
                  onChange={(e) => onCardChange({ from: e.target.value })}
                  placeholder="Namamu"
                  className="w-full rounded-xl border border-[#d4c3c9] bg-white px-4 py-2.5 text-[14px] text-[#2d1a21] outline-none focus:border-[#5e0f30] focus:ring-2 focus:ring-[#fde3ec] transition-all"
                />
                <p className="text-[11.5px] text-[#6a4754] mt-1">
                  Namamu tampil di bagian bawah kartu.
                </p>
              </div>

              {/* Pesan Ucapan */}
              <div>
                <label className="block text-[13px] font-semibold text-[#2d1a21] mb-1.5">
                  Pesan Ucapan:
                </label>
                <textarea
                  rows={4}
                  maxLength={MAX_MESSAGE}
                  value={card.message}
                  onChange={(e) => onCardChange({ message: e.target.value })}
                  placeholder="Tulis ucapan yang hangat di sini..."
                  className="w-full rounded-xl border border-[#5e0f30]/55 bg-white px-4 py-3 text-[13.5px] leading-relaxed text-[#2d1a21] outline-none focus:border-[#5e0f30] focus:ring-2 focus:ring-[#fde3ec] transition-all resize-none"
                />
                <div className="flex items-center justify-between text-[11.5px] text-[#6a4754] mt-1">
                  <span>Maksimal {MAX_MESSAGE} karakter</span>
                  <span className="tabular-nums font-medium">
                    {card.message.length} / {MAX_MESSAGE}
                  </span>
                </div>
              </div>

              {/* Contoh Kalimat */}
              <div>
                <p className="text-[13px] font-semibold text-[#2d1a21]">Contoh Kalimat Ucapan</p>
                <p className="text-[11.5px] text-[#6a4754] mt-0.5 mb-2.5">
                  Sesuai momen <strong className="text-[#2d1a21]">{occasion}</strong>. Tekan
                  “Pakai” untuk memakainya.
                </p>
                <div className="space-y-2">
                  {samples.map((sample, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#ebd5dd] bg-[#fcf9f8] px-3.5 py-2.5"
                    >
                      <p className="text-[12px] leading-relaxed text-[#4f3840] flex-1">
                        {sample}
                      </p>
                      <button
                        type="button"
                        onClick={() => onCardChange({ message: sample.slice(0, MAX_MESSAGE) })}
                        className="shrink-0 rounded-lg border border-[#5e0f30] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#5e0f30] hover:bg-[#5e0f30] hover:text-white transition-colors cursor-pointer"
                      >
                        Pakai
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Warna Kertas */}
              <div>
                <p className="text-[13px] font-semibold text-[#2d1a21] mb-2">Warna Kertas</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      { name: 'Classic Ivory', hex: '#fbf7f0' },
                      { name: 'Soft Dusty Rose', hex: '#f8d5e1' },
                    ] as { name: CardPaper; hex: string }[]
                  ).map((p) => {
                    const active = card.paper === p.name;
                    return (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => onCardChange({ paper: p.name })}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-[12.5px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-2 border-[#5e0f30] bg-white text-[#5e0f30]'
                            : 'border-[#ebd5dd] bg-white text-[#6a4754] hover:border-[#a96fa3]'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-[#d9cbb4]"
                            style={{ backgroundColor: p.hex }}
                          />
                          <span className="truncate">{p.name}</span>
                        </span>
                        {active && (
                          <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#5e0f30] text-white">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gaya Font */}
              <div>
                <p className="text-[13px] font-semibold text-[#2d1a21] mb-2">Gaya Font</p>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#fde3ec] p-1">
                  {(['Serif', 'Sans', 'Italic'] as CardFont[]).map((font) => {
                    const active = card.font === font;
                    const cls =
                      font === 'Serif'
                        ? 'font-display'
                        : font === 'Italic'
                        ? 'font-display italic'
                        : 'font-sans';
                    return (
                      <button
                        key={font}
                        type="button"
                        onClick={() => onCardChange({ font })}
                        className={`rounded-[10px] py-2 text-[13px] font-semibold transition-all cursor-pointer ${cls} ${
                          active
                            ? 'bg-white text-[#5e0f30] shadow-xs'
                            : 'text-[#6a4754] hover:text-[#5e0f30]'
                        }`}
                      >
                        Aa <span className="ml-0.5 font-sans font-medium text-[12px]">{font}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex items-center justify-center gap-1.5 rounded-[10px] border border-[#5e0f30] bg-white px-4 py-3 text-[13px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Kembali ke Builder
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-[10px] bg-[#5e0f30] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
                >
                  Lihat Ringkasan & Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Live Preview */}
          <div className="min-w-0 lg:col-span-7 lg:sticky lg:top-[104px]">
            <div className="card-soft rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                  Pratinjau Kartu Ucapan
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f4ea] border border-[#cfe7d4] px-2.5 py-1 text-[11px] font-semibold text-[#1e7e34]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1e7e34]" />
                  Live
                </span>
              </div>

              <GreetingCardPreview card={card} />

              {/* Mini Bouquet Summary Bar */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#ebd5dd] bg-[#fcf9f8] p-3.5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={refImg}
                    alt="Buket pilihan"
                    className="h-14 w-14 shrink-0 rounded-xl object-cover border border-[#ebd5dd]"
                  />
                  <div className="min-w-0">
                    <p className="text-[13.5px] text-[#2d1a21] truncate">
                      Buket <strong className="font-semibold">{occasion}</strong> • {selectedSize}{' '}
                      • {totals.totalStems} tangkai
                    </p>
                    <p className="text-[12px] text-[#6a4754] truncate mt-0.5">
                      {totals.wrapping.name} + Pita {totals.ribbon.name}
                    </p>
                  </div>
                </div>
                <span className="font-display text-[20px] font-bold text-[#5e0f30] tabular-nums shrink-0">
                  {formatRupiah(totals.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
