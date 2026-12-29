import React, { useState } from 'react';
import { COMPARE_PRESETS, formatRupiah, getFlowerById } from '../data/bloomifyData';
import { StepProgress } from '../components/Layout';

interface CompareViewProps {
  compareIds: string[];
  onSetComparePair: (ids: [string, string]) => void;
  onAddFlower: (flowerId: string) => void;
  onBackToBuilder: () => void;
  onGoHome: () => void;
}

export const CompareView: React.FC<CompareViewProps> = ({
  compareIds,
  onSetComparePair,
  onAddFlower,
  onBackToBuilder,
  onGoHome,
}) => {
  const initialPair: [string, string] =
    compareIds.length >= 2
      ? [compareIds[0], compareIds[1]]
      : compareIds.length === 1
      ? [compareIds[0], compareIds[0] === 'rose' ? 'peony' : 'rose']
      : ['rose', 'peony'];

  const [pair, setPair] = useState<[string, string]>(initialPair);

  const leftFlower = getFlowerById(pair[0]) ?? getFlowerById('rose')!;
  const rightFlower = getFlowerById(pair[1]) ?? getFlowerById('peony')!;

  const priceDiff = Math.abs(leftFlower.price - rightFlower.price);
  const leftCheaper = leftFlower.price < rightFlower.price;
  const rightCheaper = rightFlower.price < leftFlower.price;

  const choosePreset = (ids: [string, string]) => {
    setPair(ids);
    onSetComparePair(ids);
  };

  const rows = [
    {
      label: 'Harga per tangkai',
      left: formatRupiah(leftFlower.price),
      right: formatRupiah(rightFlower.price),
    },
    { label: 'Asal bunga', left: leftFlower.origin, right: rightFlower.origin },
    { label: 'Status stok', left: leftFlower.stock, right: rightFlower.stock },
    {
      label: 'Cocok untuk',
      left: leftFlower.occasionTag.replace('Cocok untuk ', ''),
      right: rightFlower.occasionTag.replace('Cocok untuk ', ''),
    },
    {
      label: 'Warna dominan',
      left: leftFlower.colorGroup,
      right: rightFlower.colorGroup,
    },
    {
      label: 'Selisih harga',
      left:
        priceDiff === 0
          ? 'Harga sama'
          : leftCheaper
          ? `${leftFlower.shortName} lebih hemat ${formatRupiah(priceDiff)}`
          : `${leftFlower.shortName} lebih mahal ${formatRupiah(priceDiff)}`,
      right:
        priceDiff === 0
          ? 'Harga sama'
          : rightCheaper
          ? `${rightFlower.shortName} lebih hemat ${formatRupiah(priceDiff)}`
          : `${rightFlower.shortName} lebih mahal ${formatRupiah(priceDiff)}`,
    },
  ];

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8] pb-16">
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
                onClick={onBackToBuilder}
                className="hover:text-[#5e0f30] cursor-pointer"
              >
                Rakit Buket
              </button>
              <span className="mx-2 text-[#c9b7be]">/</span>
              <span className="font-medium text-[#5e0f30]">Bandingkan Bunga</span>
            </p>
            <h1 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5e0f30] leading-tight">
              Bandingkan Bunga
            </h1>
            <p className="text-[14px] text-[#6a4754] mt-1">
              Lihat perbedaan dua bunga sebelum menentukan pilihanmu.
            </p>
          </div>
          <StepProgress activeStep={1} onStepClick={() => onBackToBuilder()} />
        </div>

        {/* Presets */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-medium text-[#6a4754] mr-1">Pasangan:</span>
          {COMPARE_PRESETS.map((preset) => {
            const active =
              (pair[0] === preset.ids[0] && pair[1] === preset.ids[1]) ||
              (pair[0] === preset.ids[1] && pair[1] === preset.ids[0]);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => choosePreset(preset.ids)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#5e0f30] text-white border-[#5e0f30]'
                    : 'bg-white text-[#2d1a21] border-[#ebd5dd] hover:border-[#a96fa3]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 space-y-6">
        {/* Two Side-by-Side Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { flower: leftFlower, cheaper: leftCheaper },
            { flower: rightFlower, cheaper: rightCheaper },
          ].map(({ flower, cheaper }) => (
            <div
              key={flower.id}
              className={`rounded-2xl bg-white p-4 sm:p-5 transition-all ${
                cheaper
                  ? 'border-2 border-[#5e0f30] shadow-[0_8px_24px_rgba(75,18,40,0.08)]'
                  : 'border border-[#ebd5dd] shadow-[0_4px_16px_rgba(75,18,40,0.05)]'
              }`}
            >
              <div className="relative h-[240px] sm:h-[290px] w-full overflow-hidden rounded-xl bg-[#f3ede6] ring-1 ring-black/5 mb-4">
                <img
                  src={flower.image}
                  alt={flower.name}
                  style={{ objectPosition: flower.objectPosition ?? '50% 50%' }}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2d1a21]/8 via-transparent to-[#2d1a21]/18" />
                <span className="absolute left-3 top-3 rounded-full bg-white/92 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-[#5e404c] shadow-xs">
                  {flower.origin}
                </span>
                <span
                  className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/92 shadow-xs ring-1 ring-black/5"
                  title={`Nuansa warna: ${flower.colorGroup}`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/10"
                    style={{ backgroundColor: flower.swatchHex }}
                  />
                </span>
              </div>
              {cheaper && (
                <span className="inline-block rounded-full bg-[#5e0f30] px-3 py-0.5 text-[11px] font-semibold text-white mb-2">
                  Lebih hemat
                </span>
              )}
              <h2 className="font-display text-[24px] font-semibold text-[#5e0f30]">
                {flower.name}
              </h2>
              <p className="font-sans text-[19px] font-bold text-[#2d1a21] mt-1 tabular-nums">
                {formatRupiah(flower.price)}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="card-soft rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-[13.5px]">
              <tbody className="divide-y divide-[#f0e6ea]">
                {rows.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 1 ? 'bg-[#fcf9f8]' : 'bg-white'}>
                    <td className="px-5 py-4 text-[#6a4754] font-medium w-[28%]">
                      {row.label}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#2d1a21] w-[36%]">
                      {row.left}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#2d1a21] w-[36%]">
                      {row.right}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            disabled={leftFlower.stock === 'Stok Habis'}
            onClick={() => onAddFlower(leftFlower.id)}
            className="rounded-[10px] bg-[#5e0f30] py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#450b23] disabled:bg-[#d4c3c9] transition-colors cursor-pointer"
          >
            Tambah {leftFlower.shortName}
          </button>
          <button
            type="button"
            disabled={rightFlower.stock === 'Stok Habis'}
            onClick={() => onAddFlower(rightFlower.id)}
            className="rounded-[10px] bg-[#5e0f30] py-3.5 text-[13.5px] font-semibold text-white hover:bg-[#450b23] disabled:bg-[#d4c3c9] transition-colors cursor-pointer"
          >
            Tambah {rightFlower.shortName}
          </button>
          <button
            type="button"
            onClick={onBackToBuilder}
            className="rounded-[10px] border border-[#5e0f30] bg-white py-3.5 text-[13.5px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
          >
            Kembali ke Builder
          </button>
        </div>
      </div>
    </div>
  );
};
