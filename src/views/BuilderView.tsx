import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  HelpCircle,
  Minus,
  Plus,
  Search,
} from 'lucide-react';
import {
  COLOR_THEMES,
  FLOWERS,
  RIBBONS,
  RIBBON_STYLES,
  WRAP_STYLES,
  SIZE_META,
  WRAPPINGS,
  calculateBouquetTotals,
  formatRupiah,
} from '../data/bloomifyData';
import type {
  BouquetSize,
  BuilderTab,
  ColorTheme,
  FlowerColorGroup,
  FlowerOrigin,
  Occasion,
} from '../types';
import { BouquetThumb, LiveBouquetStage, RibbonThumb } from '../components/LiveBouquetStage';
import { StepProgress } from '../components/Layout';
import { SmartBudgetGuard } from '../components/SmartBudgetGuard';

interface BuilderViewProps {
  occasion: Occasion;
  targetBudget: number;
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  selectedSize: BouquetSize;
  activeTab: BuilderTab;
  compareIds: string[];
  onTabChange: (tab: BuilderTab) => void;
  onUpdateStem: (flowerId: string, delta: number) => void;
  onSelectWrapping: (wrappingId: string) => void;
  onSelectRibbon: (ribbonId: string) => void;
  onSelectSize: (size: BouquetSize) => void;
  onApplyTheme: (theme: ColorTheme) => void;
  onAutoAdjustBudget: () => void;
  onToggleCompare: (flowerId: string) => void;
  onOpenCompare: () => void;
  onOpenHelp: () => void;
  onGoHome: () => void;
  onNextStep: () => void;
}

const ORIGIN_FILTERS: ('Semua' | FlowerOrigin)[] = ['Semua', 'Segar Lokal', 'Impor'];
const CATEGORIES = ['Mawar', 'Tulip', 'Lily', 'Anggrek', 'Daun'];

const COLOR_FILTERS: { label: 'Semua' | FlowerColorGroup; hex?: string }[] = [
  { label: 'Semua' },
  { label: 'Pink', hex: '#ebb4c0' },
  { label: 'Putih & Krem', hex: '#f4eee6' },
  { label: 'Kuning', hex: '#f7c124' },
  { label: 'Ungu', hex: '#c2a6d4' },
  { label: 'Peach', hex: '#f5be9f' },
  { label: 'Merah', hex: '#b3203a' },
  { label: 'Biru', hex: '#93acd6' },
  { label: 'Hijau', hex: '#4f8a3e' },
];
const PRICE_FILTERS: { key: 'all' | 'low' | 'high'; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'low', label: '≤ Rp20.000' },
  { key: 'high', label: '> Rp20.000' },
];

export const BuilderView: React.FC<BuilderViewProps> = ({
  occasion,
  targetBudget,
  stems,
  wrappingId,
  ribbonId,
  selectedSize,
  activeTab,
  compareIds,
  onTabChange,
  onUpdateStem,
  onSelectWrapping,
  onSelectRibbon,
  onSelectSize,
  onApplyTheme,
  onAutoAdjustBudget,
  onToggleCompare,
  onOpenCompare,
  onGoHome,
  onNextStep,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [originFilter, setOriginFilter] = useState<'Semua' | FlowerOrigin>('Semua');
  const [colorFilter, setColorFilter] = useState<'Semua' | FlowerColorGroup>('Semua');
  const [priceFilter, setPriceFilter] = useState<'all' | 'low' | 'high'>('all');

  const [wrapColor, wrapStyle = 'korea'] = wrappingId.split('--');
  const [ribbonColor, ribbonStyle = 'ganda'] = ribbonId.split('--');

  const totals = useMemo(
    () => calculateBouquetTotals(stems, wrappingId, ribbonId),
    [stems, wrappingId, ribbonId]
  );

  const hasBudget = targetBudget > 0;
  const isOverBudget = hasBudget && totals.total > targetBudget;

  const filteredFlowers = useMemo(() => {
    return FLOWERS.filter((f) => {
      const kind = f.id.startsWith('rose') ? 'Mawar' : CATEGORIES.find((c) => f.id.startsWith(c.toLowerCase())) ?? 'Lainnya';
      if (category !== 'Semua' && kind !== category) return false;
      if (
        searchQuery.trim() &&
        !`${f.name} ${f.occasionTag} ${f.origin}`
          .toLowerCase()
          .includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      if (originFilter !== 'Semua' && f.origin !== originFilter) return false;
      if (colorFilter !== 'Semua' && f.colorGroup !== colorFilter) return false;
      if (priceFilter === 'low' && f.price > 20000) return false;
      if (priceFilter === 'high' && f.price <= 20000) return false;
      return true;
    });
  }, [searchQuery, category, originFilter, colorFilter, priceFilter]);

  const activeThemeId = useMemo(() => {
    return (
      COLOR_THEMES.find((theme) => {
        if (theme.wrappingId !== wrappingId || theme.ribbonId !== ribbonId) return false;
        const themeKeys = Object.keys(theme.stems);
        const activeKeys = Object.keys(stems).filter((k) => (stems[k] ?? 0) > 0);
        if (themeKeys.length !== activeKeys.length) return false;
        return themeKeys.every((k) => stems[k] === theme.stems[k]);
      })?.id ?? null
    );
  }, [stems, wrappingId, ribbonId]);

  const resetFilters = () => {
    setSearchQuery('');
    setCategory('Semua');
    setOriginFilter('Semua');
    setColorFilter('Semua');
    setPriceFilter('all');
  };

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8] pb-36 sm:pb-28 lg:pb-32">
      {/* Page Header */}
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-[28px] sm:text-[32px] font-bold text-[#5e0f30] leading-tight">
              Rakit Buketmu
            </h1>
            <p className="text-[14px] text-[#6a4754] mt-1">
              {occasion}, {hasBudget ? `budget ${formatRupiah(targetBudget)}` : 'budget belum diisi'}{' '}
              <button type="button" onClick={onGoHome} className="ml-1 font-semibold text-[#5e0f30] underline underline-offset-4 cursor-pointer">
                Ubah
              </button>
            </p>
          </div>
          <StepProgress activeStep={1} />
        </div>
      </div>

      {/* Main Two-Column Builder Grid */}
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT: Sticky Live Preview + Smart Budget Guard + Help Card */}
          <div className="contents lg:block lg:col-span-5 xl:col-span-4 lg:space-y-5 lg:sticky lg:top-[88px]">
            {/* Preview Card */}
            <div className="order-1 min-w-0 card-soft rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="mx-auto w-full max-w-[340px] lg:max-w-none">
              <LiveBouquetStage
                stems={stems}
                wrappingId={wrappingId}
                ribbonId={ribbonId}
                size={selectedSize}
                totalStems={totals.totalStems}
              />
              </div>
              <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-[12.5px]">
                <dt className="text-[#6a4754]">Kertas</dt>
                <dd className="font-medium text-[#2d1a21]">{totals.wrapping.name}</dd>
                <dt className="text-[#6a4754]">Pita</dt>
                <dd className="font-medium text-[#2d1a21]">{totals.ribbon.name}</dd>
              </dl>

              {/* Segmented Size Selector */}
              <div>
                <p className="text-[12.5px] font-semibold text-[#2d1a21] mb-2">Ukuran Buket</p>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#fde3ec] p-1">
                  {(['Small', 'Medium', 'Large'] as BouquetSize[]).map((sz) => {
                    const active = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onSelectSize(sz)}
                        className={`rounded-[10px] py-2 px-1 text-center transition-all cursor-pointer ${
                          active
                            ? 'bg-[#5e0f30] text-white shadow-xs'
                            : 'text-[#5e0f30] hover:bg-white/60'
                        }`}
                      >
                        <div className="text-[13px] font-semibold leading-tight">{sz}</div>
                        <div
                          className={`text-[10.5px] mt-0.5 leading-tight ${
                            active ? 'text-white/80' : 'text-[#6a4754]'
                          }`}
                        >
                          {SIZE_META[sz].range}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Smart Budget Guard */}
            {hasBudget && <div className="order-3 min-w-0">
            <SmartBudgetGuard
              total={totals.total}
              targetBudget={targetBudget}
              stems={stems}
              onAutoAdjust={onAutoAdjustBudget}
              compact
            />
            </div>}

          </div>

          {/* RIGHT: Customization Tabs Panel */}
          <div className="order-2 min-w-0 lg:col-span-7 xl:col-span-8">
            <div className="card-soft rounded-2xl p-4 sm:p-6 space-y-5">
              {/* Segmented Tab Bar */}
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#fde3ec] p-1">
                {(
                  [
                    { id: 'flowers', label: 'Bunga' },
                    { id: 'wrapping', label: 'Kertas & Pita' },
                    { id: 'themes', label: 'Paket Warna' },
                  ] as { id: BuilderTab; label: string }[]
                ).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onTabChange(tab.id)}
                      className={`flex items-center justify-center text-center rounded-[10px] py-2.5 px-2 text-[12px] sm:text-[13.5px] font-semibold transition-all cursor-pointer leading-tight ${
                        active
                          ? 'bg-white text-[#5e0f30] shadow-[0_1px_3px_rgba(75,18,40,0.08),0_4px_12px_rgba(75,18,40,0.06)]'
                          : 'text-[#6a4754] hover:text-[#5e0f30]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* TAB 1: BUNGA */}
              {activeTab === 'flowers' && (
                <div className="space-y-5 animate-fade-up">
                  {/* Search + Compare */}
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9e8b92]" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder='Cari bunga, misalnya "mawar"'
                        className="w-full rounded-xl border border-[#ebd5dd] bg-[#fcf9f8] pl-10 pr-4 py-2.5 text-[13.5px] text-[#2d1a21] placeholder:text-[#9e8b92] outline-none focus:border-[#5e0f30] focus:bg-white transition-colors"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={onOpenCompare}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#5e0f30] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ArrowLeftRight className="h-4 w-4" />
                      Bandingkan
                      {compareIds.length > 0 && (
                        <span className="rounded-full bg-[#5e0f30] px-1.5 py-0.5 text-[10px] font-bold text-white leading-none">
                          {compareIds.length}
                        </span>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori">
                    {['Semua', ...CATEGORIES, 'Lainnya'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-pressed={category === c}
                        onClick={() => setCategory(c)}
                        className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold cursor-pointer ${category === c ? 'bg-[#5e0f30] border-[#5e0f30] text-white' : 'bg-white border-[#ebd5dd] text-[#2d1a21] hover:border-[#a96fa3]'}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  {/* Filter */}
                  <div className="grid grid-cols-3 gap-2">
                    <select aria-label="Asal bunga" value={originFilter} onChange={(e) => setOriginFilter(e.target.value as typeof originFilter)} className="rounded-xl border border-[#ebd5dd] bg-white px-2 sm:px-3 py-2.5 text-[13px] font-medium text-[#2d1a21] min-w-0 cursor-pointer">
                      {ORIGIN_FILTERS.map((o) => (
                        <option key={o} value={o}>{o === 'Semua' ? 'Asal' : o}</option>
                      ))}
                    </select>
                    <select aria-label="Warna bunga" value={colorFilter} onChange={(e) => setColorFilter(e.target.value as typeof colorFilter)} className="rounded-xl border border-[#ebd5dd] bg-white px-2 sm:px-3 py-2.5 text-[13px] font-medium text-[#2d1a21] min-w-0 cursor-pointer">
                      {COLOR_FILTERS.map((o) => (
                        <option key={o.label} value={o.label}>{o.label === 'Semua' ? 'Warna' : o.label}</option>
                      ))}
                    </select>
                    <select aria-label="Harga per tangkai" value={priceFilter} onChange={(e) => setPriceFilter(e.target.value as typeof priceFilter)} className="rounded-xl border border-[#ebd5dd] bg-white px-2 sm:px-3 py-2.5 text-[13px] font-medium text-[#2d1a21] min-w-0 cursor-pointer">
                      {PRICE_FILTERS.map((o) => (
                        <option key={o.key} value={o.key}>{o.key === 'all' ? 'Harga' : o.label}</option>
                      ))}
                    </select>
                  </div>

                  {(searchQuery || category !== 'Semua' || originFilter !== 'Semua' || colorFilter !== 'Semua' || priceFilter !== 'all') && (
                    <div className="flex items-center justify-between text-[12px] text-[#6a4754]">
                      <span>Menampilkan {filteredFlowers.length} dari {FLOWERS.length} bunga</span>
                      <button type="button" onClick={resetFilters} className="font-semibold text-[#5e0f30] hover:underline cursor-pointer">
                        Reset filter
                      </button>
                    </div>
                  )}

                  {/* Flower Cards Grid */}
                  {filteredFlowers.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-[#d4c3c9] bg-[#fcf9f8] p-10 text-center">
                      <p className="font-display text-[18px] font-semibold text-[#5e0f30]">
                        Tidak ada bunga yang cocok
                      </p>
                      <p className="text-[13px] text-[#6a4754] mt-1 mb-4">
                        Coba ubah kata kunci pencarian atau hapus beberapa filter.
                      </p>
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="rounded-full bg-[#5e0f30] px-4 py-2 text-[12.5px] font-semibold text-white cursor-pointer"
                      >
                        Tampilkan Semua Bunga
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                      {filteredFlowers.map((flower) => {
                        const qty = stems[flower.id] ?? 0;
                        const isOut = flower.stock === 'Stok Habis';
                        const isChecked = compareIds.includes(flower.id);
                        const stockStyles =
                          flower.stock === 'Tersedia'
                            ? 'bg-white/92 text-[#1e7e34] border-[#cfe7d4]/90'
                            : flower.stock === 'Stok Menipis'
                            ? 'bg-white/92 text-[#8a5a00] border-[#f3dfb2]/90'
                            : 'bg-white/92 text-[#b3261e] border-[#f5c2c0]/90';
                        const dotColor =
                          flower.stock === 'Tersedia'
                            ? 'bg-[#1e7e34]'
                            : flower.stock === 'Stok Menipis'
                            ? 'bg-[#d98200]'
                            : 'bg-[#b3261e]';

                        return (
                          <div
                            key={flower.id}
                            className={`group min-w-0 rounded-2xl border p-2.5 flex flex-col transition-all duration-200 ${
                              qty > 0
                                ? 'border-[#5e0f30] bg-[#fffcfd] ring-1 ring-[#f6b3c8] shadow-[0_6px_18px_rgba(75,18,40,0.09)]'
                                : 'border-[#ebd5dd] bg-white hover:border-[#d3b6c2] hover:shadow-[0_8px_20px_rgba(75,18,40,0.07)] shadow-[0_2px_10px_rgba(75,18,40,0.03)]'
                            } ${isOut ? 'opacity-85' : ''}`}
                          >
                            {/* Photo Frame */}
                            <div className="relative h-[132px] w-full overflow-hidden rounded-xl bg-[#f3ede6] ring-1 ring-black/5">
                              <img
                                src={flower.image}
                                alt={flower.name}
                                style={{ objectPosition: flower.objectPosition ?? '50% 50%' }}
                                className={`h-full w-full object-cover transition-transform duration-500 ${
                                  isOut ? 'grayscale-[25%] opacity-75' : 'group-hover:scale-105'
                                }`}
                              />
                              {/* Soft top/bottom vignette */}
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2d1a21]/8 via-transparent to-[#2d1a21]/18" />

                              {/* Top-left Stock Pill */}
                              <span
                                className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full border backdrop-blur-md px-2 py-0.5 text-[10px] font-semibold shadow-xs ${stockStyles}`}
                              >
                                <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                                {flower.stock}
                              </span>

                              {/* Top-right Quantity Badge */}
                              {qty > 0 && (
                                <span className="absolute right-2 top-2 rounded-full bg-[#5e0f30] px-2 py-0.5 text-[10.5px] font-bold text-white shadow-xs">
                                  ×{qty}
                                </span>
                              )}

                              {/* Bottom-left Origin Pill */}
                              <span className="absolute bottom-2 left-2 rounded-full bg-white/88 backdrop-blur-md px-2 py-0.5 text-[10px] font-medium text-[#5e404c] shadow-xs">
                                {flower.origin}
                              </span>

                              {/* Bottom-right Petal Color Swatch */}
                              <span
                                title={`Nuansa warna: ${flower.colorGroup}`}
                                className="absolute bottom-2 right-2 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white/92 backdrop-blur-sm shadow-xs ring-1 ring-black/5"
                              >
                                <span
                                  className="h-2.5 w-2.5 rounded-full border border-black/10"
                                  style={{ backgroundColor: flower.swatchHex }}
                                />
                              </span>

                              {/* Out-of-stock Scrim */}
                              {isOut && (
                                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#fff7f8]/30 backdrop-blur-[1px]">
                                  <span className="rounded-full bg-white/95 border border-[#f5c2c0] px-2.5 py-0.5 text-[10px] font-semibold text-[#b3261e] shadow-xs">
                                    Segera Restock
                                  </span>
                                </div>
                              )}
                            </div>

                            {/* Title & Tag */}
                            <div className="mt-2.5 flex-1">
                              <h3 className="font-display text-[13.5px] font-semibold text-[#5e0f30] leading-snug">
                                {flower.name}
                              </h3>
                              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#fde3ec]/95 px-2 py-0.5 text-[10.5px] font-medium text-[#6e2240]">
                                <span className="h-1 w-1 rounded-full bg-[#c66a8b]" />
                                {flower.occasionTag}
                              </span>
                            </div>

                            {/* Price & Stepper */}
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 min-w-0">
                              <div className="min-w-0">
                                <p className="text-[14px] font-bold text-[#5e0f30] tabular-nums leading-tight whitespace-nowrap">
                                  {formatRupiah(flower.price)}
                                </p>
                                <p className="text-[10.5px] text-[#6a4754]">/ tangkai</p>
                              </div>
                              <div className="flex shrink-0 items-center gap-1 rounded-full border border-[#eedde4] bg-[#faf5f7] p-0.5">
                                <button
                                  type="button"
                                  disabled={isOut || qty === 0}
                                  onClick={() => onUpdateStem(flower.id, -1)}
                                  aria-label={`Kurangi ${flower.name}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#5e0f30] shadow-xs disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed hover:bg-[#fde3ec] transition-colors cursor-pointer"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-5 text-center text-[13px] font-bold text-[#2d1a21] tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  disabled={isOut}
                                  onClick={() => onUpdateStem(flower.id, 1)}
                                  aria-label={`Tambah ${flower.name}`}
                                  className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5e0f30] text-white shadow-xs disabled:bg-[#d4c3c9] disabled:shadow-none disabled:cursor-not-allowed hover:bg-[#450b23] transition-colors cursor-pointer"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>

                            {/* Compare checkbox */}
                            <label
                              className={`mt-2.5 pt-2 border-t border-[#f3ecee] flex items-center gap-2 text-[11px] font-medium cursor-pointer transition-colors ${
                                isChecked ? 'text-[#5e0f30]' : 'text-[#6a4754] hover:text-[#5e0f30]'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => onToggleCompare(flower.id)}
                                className="h-3.5 w-3.5 rounded accent-[#5e0f30] cursor-pointer"
                              />
                              Bandingkan
                            </label>
                          </div>
                        );
                      })}

                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: WRAPPING & PITA */}
              {activeTab === 'wrapping' && (
                <div className="space-y-7 animate-fade-up">
                  <div>
                    <h2 className="font-display text-[20px] font-semibold text-[#5e0f30] mb-3">Model Kertas</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {WRAP_STYLES.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          aria-pressed={st.id === wrapStyle}
                          onClick={() => onSelectWrapping(`${wrapColor}--${st.id}`)}
                          className={`rounded-2xl border-2 p-2 text-center cursor-pointer ${st.id === wrapStyle ? 'border-[#5e0f30] bg-[#fde3ec]' : 'border-[#ebd5dd] bg-white hover:border-[#a96fa3]'}`}
                        >
                          <BouquetThumb wrappingId={`${wrapColor}--${st.id}`} ribbonId={ribbonId} />
                          <span className="block text-[12.5px] font-semibold text-[#2d1a21]">{st.name}</span>
                          <span className="block text-[11.5px] text-[#6a4754]">{st.price ? `+${formatRupiah(st.price)}` : 'Tanpa tambahan'}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Kertas Wrapping */}
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                      Warna Kertas
                    </h2>
                    <p className="text-[13px] text-[#6a4754] mt-0.5 mb-4">
                      Pilih kertas pembungkus. Harganya sudah masuk ke total dan pratinjau langsung
                      menyesuaikan.
                    </p>
                    <div className="grid grid-cols-3 xl:grid-cols-4 gap-3">
                      {WRAPPINGS.map((wrap) => {
                        const active = wrap.id === wrapColor;
                        return (
                          <button
                            key={wrap.id}
                            type="button"
                            onClick={() => onSelectWrapping(`${wrap.id}--${wrapStyle}`)}
                            className={`rounded-2xl p-2.5 text-left transition-all cursor-pointer border ${
                              active
                                ? 'bg-white border-2 border-[#5e0f30] shadow-[0_6px_16px_rgba(75,18,40,0.09)]'
                                : 'bg-white border-[#ebd5dd] hover:border-[#a96fa3]'
                            }`}
                          >
                            <div
                              className="h-[72px] w-full rounded-[10px] border border-[#ebd5dd] mb-2.5 relative overflow-hidden"
                              style={{
                                background: `linear-gradient(145deg, ${wrap.highlightHex} 0%, ${wrap.hex} 65%, ${wrap.shadowHex} 100%)`,
                              }}
                            >
                              {active && (
                                <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#5e0f30] text-white">
                                  <Check className="h-3 w-3" />
                                </span>
                              )}
                            </div>
                            <p className="text-[12.5px] font-semibold text-[#2d1a21] leading-tight">
                              {wrap.name}
                            </p>
                            <p className="text-[11.5px] text-[#6a4754] mt-0.5 tabular-nums">
                              +{formatRupiah(wrap.price)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-[20px] font-semibold text-[#5e0f30] mb-3">Model Pita</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {RIBBON_STYLES.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          aria-pressed={st.id === ribbonStyle}
                          onClick={() => onSelectRibbon(`${ribbonColor}--${st.id}`)}
                          className={`rounded-2xl border-2 p-2 text-center cursor-pointer ${st.id === ribbonStyle ? 'border-[#5e0f30] bg-[#fde3ec]' : 'border-[#ebd5dd] bg-white hover:border-[#a96fa3]'}`}
                        >
                          <RibbonThumb ribbonId={`${ribbonColor}--${st.id}`} />
                          <span className="block text-[12.5px] font-semibold text-[#2d1a21]">{st.name}</span>
                          <span className="block text-[11.5px] text-[#6a4754]">{st.price ? `+${formatRupiah(st.price)}` : 'Tanpa tambahan'}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Warna Pita Satin */}
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                      Warna Pita
                    </h2>
                    <p className="text-[13px] text-[#6a4754] mt-0.5 mb-4">
                      Harga pita {formatRupiah(5000)}, belum termasuk tambahan model.
                    </p>
                    <div className="grid grid-cols-4 sm:grid-cols-6 xl:grid-cols-8 gap-2.5">
                      {RIBBONS.map((rib) => {
                        const active = rib.id === ribbonColor;
                        return (
                          <button
                            key={rib.id}
                            type="button"
                            onClick={() => onSelectRibbon(`${rib.id}--${ribbonStyle}`)}
                            className={`rounded-2xl py-3 px-2 flex flex-col items-center gap-2 transition-all cursor-pointer border ${
                              active
                                ? 'bg-[#fde3ec] border-2 border-[#5e0f30]'
                                : 'bg-white border-[#ebd5dd] hover:border-[#a96fa3]'
                            }`}
                          >
                            <span
                              className="h-9 w-9 rounded-full border border-black/10 shadow-inner"
                              style={{
                                background: `radial-gradient(circle at 35% 30%, ${rib.highlightHex} 0%, ${rib.hex} 58%, ${rib.darkHex} 100%)`,
                              }}
                            />
                            <span className="w-full text-center leading-tight text-[11.5px] font-semibold text-[#2d1a21]">
                              {rib.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Selection Info Box */}
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#fde3ec] border border-[#f6b3c8] px-4 py-3 text-[13px] text-[#5e0f30]">
                    <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#5e0f30]" />
                    <p>
                      Kamu memilih kertas <strong>{totals.wrapping.name}</strong> dengan pita satin{' '}
                      <strong>{totals.ribbon.name}</strong>. Pratinjau buket di sebelah kiri
                      langsung ikut menyesuaikan.
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 3: REKOMENDASI WARNA */}
              {activeTab === 'themes' && (
                <div className="space-y-4 animate-fade-up">
                  <div>
                    <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                      Rekomendasi Warna Harmonis
                    </h2>
                    <p className="text-[13px] text-[#6a4754] mt-0.5">
                      Padanan warna yang sudah dipilih untuk bunga, kertas, dan pita sekaligus.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {COLOR_THEMES.map((theme) => {
                      const themeTotals = calculateBouquetTotals(
                        theme.stems,
                        theme.wrappingId,
                        theme.ribbonId
                      );
                      const isApplied = activeThemeId === theme.id;
                      const isRecommended = theme.recommendedOccasions.includes(occasion);
                      const fitsBudget = themeTotals.total <= targetBudget;

                      return (
                        <div
                          key={theme.id}
                          className={`rounded-2xl p-4 sm:p-5 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                            isApplied
                              ? 'bg-[#fde3ec] border-2 border-[#5e0f30]'
                              : 'bg-white border-[#ebd5dd] hover:border-[#a96fa3]'
                          }`}
                        >
                          <div className="flex items-start sm:items-center gap-4 min-w-0">
                            {/* Palette Swatch Circles */}
                            <div className="flex items-center -space-x-1.5 shrink-0">
                              {theme.swatches.map((hex, idx) => (
                                <span
                                  key={idx}
                                  className="h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 border-white shadow-xs"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>

                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <h3 className="font-display text-[18px] font-semibold text-[#5e0f30]">
                                  {theme.name}
                                </h3>
                                {isRecommended && (
                                  <span className="rounded-full bg-[#5e0f30] px-2 py-0.5 text-[10px] font-semibold text-white">
                                    Direkomendasikan
                                  </span>
                                )}
                                {hasBudget && <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                    fitsBudget
                                      ? 'bg-[#e6f4ea] text-[#1e7e34]'
                                      : 'bg-[#fdecec] text-[#b3261e]'
                                  }`}
                                >
                                  {fitsBudget ? 'Sesuai budget' : 'Di atas budget'}
                                </span>}
                              </div>
                              <p className="text-[12.5px] text-[#6a4754]">{theme.description}</p>
                              <p className="text-[11.5px] text-[#2d1a21]/80 font-medium">
                                {theme.ingredientsText}
                              </p>
                            </div>
                          </div>

                          <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#ece1e5]">
                            <div className="sm:text-right">
                              <p className="font-display text-[18px] font-bold text-[#5e0f30] tabular-nums leading-tight">
                                {formatRupiah(themeTotals.total)}
                              </p>
                              <p className="text-[11px] text-[#6a4754]">estimasi total</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onApplyTheme(theme)}
                              disabled={isApplied}
                              className={`rounded-[10px] px-4 py-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                                isApplied
                                  ? 'bg-[#ebd5dd] text-[#6a4754] cursor-default'
                                  : 'border border-[#5e0f30] bg-white text-[#5e0f30] hover:bg-[#5e0f30] hover:text-white'
                              }`}
                            >
                              {isApplied ? 'Diterapkan' : 'Terapkan'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-[#fcf9f8] border border-[#ebd5dd] px-4 py-3 text-[12.5px] text-[#6a4754] flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-[#a96fa3] shrink-0" />
                    Menerapkan tema akan mengganti bunga, kertas, dan pita. Setelah itu kamu masih
                    bisa mengubah detail apa pun.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* STICKY BOTTOM BUILDER FOOTER BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-30 w-full overflow-x-clip border-t border-[#ebd5dd] bg-white/96 backdrop-blur-md shadow-[0_-6px_24px_rgba(75,18,40,0.08)]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-8 lg:px-16 py-3 sm:py-4 min-w-0">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <div>
              <p className="text-[11.5px] font-medium text-[#6a4754] leading-tight">
                {totals.totalStems} tangkai • {selectedSize}
              </p>
              <div className="flex items-center gap-2">
                <span
                  className={`font-display text-[24px] sm:text-[28px] font-bold tabular-nums leading-tight ${
                    isOverBudget ? 'text-[#b3261e]' : 'text-[#5e0f30]'
                  }`}
                >
                  {formatRupiah(totals.total)}
                </span>
                {isOverBudget && (
                  <span className="rounded-full bg-[#fdecec] border border-[#f5c2c0] px-2.5 py-0.5 text-[11px] font-semibold text-[#b3261e]">
                    ▲ Lebih {formatRupiah(totals.total - targetBudget)}
                  </span>
                )}
              </div>
              {hasBudget && (
                <p className="text-[11.5px] text-[#6a4754] tabular-nums">
                  Budget kamu {formatRupiah(targetBudget)}
                </p>
              )}
            </div>

            <div className="hidden md:flex flex-col border-l border-[#ebd5dd] pl-5">
              <p className="text-[12.5px] font-medium text-[#2d1a21] tabular-nums">
                Bunga {formatRupiah(totals.flowersSubtotal)} • Wrapping{' '}
                {formatRupiah(totals.wrappingPrice)} • Pita {formatRupiah(totals.ribbonPrice)}
              </p>
              <p className="flex items-center gap-1 text-[11.5px] text-[#1e7e34] mt-0.5">
                <Check className="h-3.5 w-3.5" />
                Tanpa biaya tersembunyi. Harga ini sudah final.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onNextStep}
            disabled={totals.totalStems === 0}
            className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#5e0f30] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#450b23] disabled:bg-[#d4c3c9] disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            Lanjut: Kartu Ucapan
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
