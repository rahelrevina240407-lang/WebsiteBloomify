import React from 'react';
import { AlertCircle, ShieldCheck, Wand2 } from 'lucide-react';
import { formatRupiah, getFlowerById } from '../data/bloomifyData';

interface SmartBudgetGuardProps {
  total: number;
  targetBudget: number;
  stems?: Record<string, number>;
  onAutoAdjust?: () => void;
  demoMode?: 'safe' | 'over';
  compact?: boolean;
}

export const SmartBudgetGuard: React.FC<SmartBudgetGuardProps> = ({
  total,
  targetBudget,
  stems = {},
  onAutoAdjust,
  demoMode,
  compact = false,
}) => {
  const effectiveTotal = demoMode === 'safe' ? 105000 : demoMode === 'over' ? 175000 : total;
  const effectiveTarget = demoMode ? 150000 : targetBudget;
  const diff = effectiveTarget - effectiveTotal;
  const isOver = diff < 0;
  const ratio = effectiveTarget > 0 ? Math.min(100, Math.round((effectiveTotal / effectiveTarget) * 100)) : 0;
  const rawPercent = effectiveTarget > 0 ? Math.round((effectiveTotal / effectiveTarget) * 100) : 0;

  // Smart suggestion message
  let suggestion = '';
  let overSuggestion = '';

  if (!isOver) {
    if (effectiveTotal === 0) {
      suggestion = 'Pilih bunga di sebelah kanan. Total harga dan sisa budget otomatis terhitung.';
    } else if (diff >= 25000) {
      suggestion = 'Masih cukup untuk menambah 2–3 tangkai Baby’s Breath atau pita satin pilihan.';
    } else if (diff >= 10000) {
      const count = Math.min(3, Math.floor(diff / 10000));
      suggestion = `Masih cukup untuk menambah ${count === 1 ? '1' : `1–${count}`} tangkai Baby’s Breath.`;
    } else {
      suggestion = 'Rangkaianmu sangat pas dengan target budget pilihanmu!';
    }
  } else {
    // Find priciest flower currently selected to suggest removing
    const selected = Object.entries(stems)
      .filter(([, q]) => q > 0)
      .map(([id, q]) => ({ flower: getFlowerById(id), qty: q }))
      .filter((item) => Boolean(item.flower))
      .sort((a, b) => (b.flower?.price ?? 0) - (a.flower?.price ?? 0));

    if (demoMode === 'over') {
      overSuggestion = 'Saran: kurangi 2 tangkai Tulip';
    } else if (selected.length > 0 && selected[0].flower) {
      const top = selected[0].flower;
      const needed = Math.min(selected[0].qty, Math.ceil(Math.abs(diff) / top.price));
      overSuggestion = `Saran: kurangi ${needed} tangkai ${top.shortName}`;
    } else {
      overSuggestion = 'Saran: sesuaikan pilihan wrapping atau pita';
    }
  }

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 ${
        compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'
      } ${
        isOver
          ? 'bg-white border-[#f5c2c0] shadow-[0_4px_18px_rgba(179,38,30,0.08)]'
          : 'bg-white border-[#ebd5dd] shadow-[0_1px_3px_0_rgba(75,18,40,0.03),0_4px_16px_0_rgba(75,18,40,0.05)]'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
              isOver ? 'bg-[#fdecec] text-[#b3261e]' : 'bg-[#e6f4ea] text-[#1e7e34]'
            }`}
          >
            {isOver ? (
              <AlertCircle className="h-[18px] w-[18px]" />
            ) : (
              <ShieldCheck className="h-[18px] w-[18px]" />
            )}
          </div>
          <span className="text-[14px] font-semibold text-[#2d1a21]">
            Smart Budget Guard
          </span>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
            isOver
              ? 'bg-[#fdecec] text-[#b3261e] border border-[#f5c2c0]'
              : 'bg-[#e6f4ea] text-[#1e7e34] border border-[#cfe7d4]'
          }`}
        >
          {isOver ? (
            <>▲ Melebihi +{formatRupiah(Math.abs(diff))}</>
          ) : (
            <>Aman · Sisa {formatRupiah(Math.max(0, diff))}</>
          )}
        </span>
      </div>

      {/* Progress Track */}
      <div className="h-3 w-full overflow-hidden rounded-full bg-[#f5e6ec] mb-3">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            isOver ? 'bg-[#b3261e]' : 'bg-[#1e7e34]'
          }`}
          style={{ width: `${Math.max(effectiveTotal > 0 ? 4 : 0, ratio)}%` }}
        />
      </div>

      {/* Amounts */}
      <div className="flex items-center justify-between text-[13px] mb-2.5">
        <span className={`font-semibold ${isOver ? 'text-[#b3261e]' : 'text-[#2d1a21]'}`}>
          {formatRupiah(effectiveTotal)} terpakai
          {isOver && <span className="ml-1">({rawPercent}%)</span>}
        </span>
        <span className="text-[#6a4754]">Target {formatRupiah(effectiveTarget)}</span>
      </div>

      {/* Hint text */}
      <p className="text-[12.5px] leading-relaxed text-[#6a4754]">
        {isOver
          ? 'Total sudah melewati budget yang kamu tentukan. Tekan tombol di bawah, kami bantu sesuaikan rangkaiannya.'
          : suggestion}
      </p>

      {/* Footer row */}
      <div className="mt-4 pt-3 border-t border-[#f0e7ea] flex flex-wrap items-center justify-between gap-3">
        {isOver ? (
          <>
            <span className="text-[12px] font-medium text-[#6a4754]">{overSuggestion}</span>
            {onAutoAdjust ? (
              <button
                type="button"
                onClick={onAutoAdjust}
                className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#b3261e] px-3.5 py-2 text-[12px] font-semibold text-white hover:bg-[#931d17] transition-colors shadow-xs cursor-pointer"
              >
                <Wand2 className="h-3.5 w-3.5" />
                Sesuaikan Otomatis
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#b3261e] px-3.5 py-2 text-[12px] font-semibold text-white">
                <Wand2 className="h-3.5 w-3.5" />
                Sesuaikan Otomatis
              </span>
            )}
          </>
        ) : (
          <>
            <span className="text-[12px] font-medium text-[#1e7e34]">
              {effectiveTotal === 0
                ? 'Status: siap mulai memilih bunga'
                : 'Aman, silakan lanjut ke kartu ucapan'}
            </span>
            <span className="text-[12px] font-semibold text-[#1e7e34]">
              {rawPercent}% terpakai
            </span>
          </>
        )}
      </div>
    </div>
  );
};
