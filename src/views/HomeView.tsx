import React, { useState } from 'react';
import { Check, ChevronDown, Sparkles } from 'lucide-react';
import {
  ASSETS,
  BUDGET_MIN,
  OCCASIONS,
  TEMPLATES,
  calculateBouquetTotals,
  formatRupiah,
} from '../data/bloomifyData';
import type { BouquetTemplate, Occasion } from '../types';

interface HomeViewProps {
  occasion: Occasion;
  targetBudget: number;
  onOccasionChange: (o: Occasion) => void;
  onBudgetChange: (b: number) => void;
  onStartBuilder: (startEmpty?: boolean, initialTab?: 'flowers' | 'wrapping' | 'themes') => void;
  onApplyTemplate: (template: BouquetTemplate) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  occasion,
  targetBudget,
  onOccasionChange,
  onBudgetChange,
  onStartBuilder,
  onApplyTemplate,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [budgetText, setBudgetText] = useState('');
  const [isBudgetFocused, setIsBudgetFocused] = useState(false);

  const [raised, setRaised] = useState(false);
  const typed = Number(budgetText.replace(/\D/g, ''));
  const belowMin = isBudgetFocused && typed > 0 && typed < BUDGET_MIN;
  const savedText = targetBudget > 0 ? targetBudget.toLocaleString('id-ID') : '';

  const displayedBudget = isBudgetFocused
    ? budgetText
    : savedText;

  const handleBudgetInputChange = (raw: string) => {
    const digitsOnly = raw.replace(/\D/g, '');
    if (!digitsOnly) {
      setBudgetText('');
      onBudgetChange(0);
      return;
    }
    const parsed = Math.min(10000000, Number(digitsOnly));
    setBudgetText(parsed.toLocaleString('id-ID'));
    if (parsed >= BUDGET_MIN) {
      onBudgetChange(parsed);
    }
  };

  const handleBudgetBlur = () => {
    setIsBudgetFocused(false);
    const digitsOnly = budgetText.replace(/\D/g, '');
    const parsed = digitsOnly ? Number(digitsOnly) : 0;
    // Kosong tetap kosong; hanya angka di bawah minimal yang dinaikkan
    const finalBudget = parsed === 0 ? 0 : Math.max(BUDGET_MIN, Math.min(10000000, parsed));
    onBudgetChange(finalBudget);
    setRaised(parsed > 0 && parsed < BUDGET_MIN);
    setBudgetText(finalBudget > 0 ? finalBudget.toLocaleString('id-ID') : '');
  };

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8]">
      {/* HERO SECTION (D1 / M1) */}
      <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy & Quick Setup */}
          <div className="min-w-0 lg:col-span-6 space-y-6 animate-fade-up">
            {/* H1 Headline */}
            <h1 className="font-display text-[36px] sm:text-[44px] lg:text-[48px] font-bold leading-[1.15] tracking-[-0.015em] text-[#5e0f30]">
              Rakit Buket Impianmu
              <br className="hidden sm:block" /> Sendiri Tanpa Takut
              <br className="hidden sm:block" /> Over-Budget
            </h1>

            {/* Subtitle */}
            <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-[#6a4754] max-w-[560px]">
              Susun buket sesuai seleramu, lihat hasilnya langsung, dan tenang karena total harga
              selalu terpantau. Dari bunga sampai kartu ucapan, semuanya kamu yang atur.
            </p>

            {/* Quick Setup Panel */}
            <div className="card-soft rounded-2xl p-5 sm:p-6 space-y-5 mt-2">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#5e0f30] leading-snug">
                  Mulai dari momen dan budget
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Occasion Dropdown */}
              <div className="relative">
                <label className="block text-[13px] font-semibold text-[#2d1a21] mb-2">
                  Momen Acara
                </label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left text-[15px] font-medium text-[#2d1a21] transition-colors cursor-pointer ${
                    dropdownOpen
                      ? 'border-[#5e0f30] ring-2 ring-[#fde3ec]'
                      : 'border-[#d4c3c9] hover:border-[#a96fa3]'
                  }`}
                >
                  <span>{occasion}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#6a4754] transition-transform ${
                      dropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {dropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-20 rounded-xl border border-[#ebd5dd] bg-white p-1.5 shadow-[0_12px_32px_rgba(75,18,40,0.12)] animate-fade-up">
                      {OCCASIONS.map((item) => {
                        const active = item === occasion;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => {
                              onOccasionChange(item);
                              setDropdownOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[14px] transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#fde3ec] font-semibold text-[#5e0f30]'
                                : 'text-[#2d1a21] hover:bg-[#fff7f8]'
                            }`}
                          >
                            <span>{item}</span>
                            {active && <Check className="h-4 w-4 text-[#5e0f30]" />}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {/* Target Budget Input (langsung diketik) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="target-budget-input"
                    className="text-[13px] font-semibold text-[#2d1a21]"
                  >
                    Target Budget
                  </label>
                </div>

                <div className="relative flex items-center">
                  <span className="pointer-events-none absolute left-4 text-[15px] font-semibold text-[#5e0f30]">
                    Rp
                  </span>
                  <input
                    id="target-budget-input"
                    type="text"
                    inputMode="numeric"
                    value={displayedBudget}
                    onFocus={() => {
                      setIsBudgetFocused(true);
                      setRaised(false);
                      setBudgetText(savedText);
                    }}
                    onChange={(e) => handleBudgetInputChange(e.target.value)}
                    onBlur={handleBudgetBlur}
                    onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                    aria-invalid={belowMin}
                    placeholder="Masukkan budget"
                    aria-label="Target Budget"
                    className="w-full rounded-xl border border-[#d4c3c9] bg-white pl-11 pr-4 py-3 text-[16px] font-semibold text-[#2d1a21] tabular-nums placeholder:text-[#9e8b92] outline-none transition-all hover:border-[#a96fa3] focus:border-[#5e0f30] focus:ring-2 focus:ring-[#fde3ec]"
                  />
                </div>

                <p
                  role="status"
                  className={`text-[11.5px] ${belowMin || raised ? 'font-semibold text-[#b3261e]' : 'text-[#6a4754]'}`}
                >
                  {belowMin
                    ? `Tidak bisa di bawah ${formatRupiah(BUDGET_MIN)}`
                    : raised
                      ? `Diubah ke minimal ${formatRupiah(BUDGET_MIN)}`
                      : `Minimal ${formatRupiah(BUDGET_MIN)}`}
                </p>
              </div>
              </div>

              {/* CTA */}
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => onStartBuilder(false, 'flowers')}
                  className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#5e0f30] py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#450b23] transition-colors shadow-sm cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[#f6b3c8]" />
                  Mulai Rakit
                </button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => onStartBuilder(true, 'flowers')}
                    className="text-[13px] font-medium text-[#6a4754] underline underline-offset-4 hover:text-[#5e0f30] transition-colors cursor-pointer"
                  >
                    Atau mulai dari buket kosong
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="min-w-0 lg:col-span-6 flex flex-col items-center lg:items-end gap-4">
            <div className="relative w-full max-w-[580px] aspect-[4/3] lg:aspect-square rounded-[24px] overflow-hidden border border-[#ebd5dd] shadow-[0_18px_44px_rgba(75,18,40,0.12)] bg-[#e9e0d5]">
              <img
                src={ASSETS.bouquetBlush}
                alt="Buket Mawar Blush dan Tulip Peach BLOOMIFY"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

          </div>
        </div>
      </section>

      {/* TEMPLATE BUKET SECTION */}
      <section
        id="template-section"
        className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-14 border-t border-[#efe7ea]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-[30px] sm:text-[36px] font-semibold text-[#5e0f30] tracking-[-0.01em] leading-tight">
              Atau pilih template
            </h2>
            <p className="text-[15px] text-[#6a4754] mt-1.5">
              Pilih rangkaian yang paling mirip bayanganmu, lalu ubah bunga, kertas, dan pitanya
              sampai pas.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onStartBuilder(false, 'themes')}
            className="self-start sm:self-auto rounded-[10px] border border-[#5e0f30] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer whitespace-nowrap"
          >
            Lihat Semua Template
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TEMPLATES.map((template) => {
            const totals = calculateBouquetTotals(
              template.stems,
              template.wrappingId,
              template.ribbonId
            );
            return (
              <article
                key={template.id}
                className="card-soft card-soft-hover min-w-0 h-full rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative h-[200px] w-full overflow-hidden bg-[#ece4dc]">
                  <img
                    src={template.image}
                    alt={template.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-[#5e0f30] shadow-xs border border-[#ebd5dd]">
                    {template.badgeText}
                  </span>
                </div>
                <div className="p-4 sm:p-5 flex flex-col flex-1">
                  <h3 className="font-display text-[19px] font-semibold text-[#5e0f30] leading-snug">
                    {template.name}
                  </h3>
                  <p className="text-[12.5px] leading-relaxed text-[#6a4754] mt-1.5 flex-1">
                    {template.summary}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#f2eaed] flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-[18px] font-bold text-[#5e0f30] tabular-nums leading-tight">
                        {formatRupiah(totals.total)}
                      </p>
                      <p className="text-[11px] text-[#6a4754] mt-0.5">Siap dimodifikasi</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onApplyTemplate(template)}
                      className="shrink-0 rounded-[10px] bg-[#5e0f30] px-4 py-2 text-[12.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
                    >
                      Modifikasi
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CARA KERJA SECTION */}
      <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-14">
        <div className="text-center max-w-[540px] mx-auto mb-10">
          <h2 className="font-display text-[30px] sm:text-[36px] font-semibold text-[#5e0f30] tracking-[-0.01em]">
            Cara Kerja BLOOMIFY
          </h2>
          <p className="text-[15px] text-[#6a4754] mt-1.5">
            Tiga langkah singkat dari ide sampai buket tiba di tangan penerima.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: 1,
              title: 'Pilih Momen & Budget',
              desc: 'Pilih momen dan tentukan budgetmu. Kami siapkan rekomendasi awal yang sesuai.',
            },
            {
              num: 2,
              title: 'Rakit Buketmu Sendiri',
              desc: 'Pilih bunga dan jumlah tangkai, lalu tentukan kertas dan pita. Hasilnya langsung terlihat.',
            },
            {
              num: 3,
              title: 'Kartu Ucapan & Checkout',
              desc: 'Tulis pesan untuk penerima, periksa ringkasan pesanan, lalu konfirmasi.',
            },
          ].map((step) => (
            <div key={step.num} className="card-soft rounded-2xl p-6 sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5e0f30] text-[15px] font-bold text-white mb-4">
                {step.num}
              </div>
              <h3 className="font-display text-[20px] font-semibold text-[#5e0f30] mb-2">
                {step.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[#6a4754]">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
