import React, { useState } from 'react';
import { Check } from 'lucide-react';
import {
  calculateBouquetTotals,
  formatRupiah,
  getReferenceBouquetImage,
} from '../data/bloomifyData';
import type { ConfirmedOrder } from '../types';

interface TrackOrderViewProps {
  order: ConfirmedOrder | null;
  onStartBuilder: () => void;
  onGoHome: () => void;
  onOpenShare: () => void;
  onOpenHelp: () => void;
  onShowToast: (msg: string) => void;
}

export const TrackOrderView: React.FC<TrackOrderViewProps> = ({
  order,
  onStartBuilder,
  onGoHome,
  onOpenShare,
  onOpenHelp,
  onShowToast,
}) => {
  const [queryId, setQueryId] = useState(order?.orderId ?? '');
  const [trackedId, setTrackedId] = useState(order?.orderId ?? '');
  const found = order && trackedId === order.orderId ? order : null;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryId.trim()) {
      onShowToast('Masukkan nomor pesanan terlebih dahulu.');
      return;
    }
    setTrackedId(queryId.trim().toUpperCase());
  };

  const totals = found && calculateBouquetTotals(found.stems, found.wrappingId, found.ribbonId);
  const refImg = found ? getReferenceBouquetImage(found.stems, found.wrappingId) : '';

  const timelineSteps = !found ? [] : [
    {
      title: 'Pesanan diterima',
      desc: found.customer.paymentMethod === 'COD' ? 'Dibayar tunai saat buket diterima.' : 'Pembayaranmu sudah kami terima.',
      time: `${found.createdAt}`,
      status: 'done' as const,
    },
    {
      title: 'Buket sedang dirangkai',
      desc: 'Florist kami merangkai sesuai pesananmu.',
      time: 'Diperbarui baru saja',
      status: 'active' as const,
    },
    {
      title: 'Dalam perjalanan',
      desc: 'Kurir mengantar ke alamat penerima.',
      time: '',
      status: 'pending' as const,
    },
    {
      title: 'Buket tiba',
      desc: `Diterima oleh ${found.customer.recipientName}.`,
      time: '',
      status: 'pending' as const,
    },
  ];

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8] pb-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 pt-7 pb-6">
        <p className="text-[12.5px] text-[#6a4754] mb-1.5">
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-[#5e0f30] cursor-pointer"
          >
            Beranda
          </button>
          <span className="mx-2 text-[#c9b7be]">/</span>
          <span className="font-medium text-[#5e0f30]">Lacak Pesanan</span>
        </p>
        <h1 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5e0f30] leading-tight">
          Lacak Pesanan
        </h1>
        <p className="text-[14px] text-[#6a4754] mt-1">
          Pantau status buketmu dari dirangkai sampai tiba.
        </p>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16">
        <div className={found ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-start' : 'mx-auto max-w-[640px]'}>
          {/* Left Column */}
          <div className={`min-w-0 space-y-5 ${found ? 'lg:col-span-7' : ''}`}>
            {/* Search Box */}
            <form onSubmit={handleTrack} className="card-soft rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                Cek Status Pesanan
              </h2>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1.5">
                  Nomor Pesanan
                </label>
                <input
                  type="text"
                  value={queryId}
                  onChange={(e) => setQueryId(e.target.value)}
                  placeholder="Contoh: BLM-261228-0042"
                  className="w-full rounded-xl border border-[#d4c3c9] bg-white px-4 py-3 text-[14.5px] font-medium text-[#2d1a21] outline-none focus:border-[#5e0f30]"
                />
                <p className="text-[11.5px] text-[#6a4754] mt-1.5">
                  Nomor ada di pesan konfirmasi WhatsApp.
                </p>
              </div>
              <button
                type="submit"
                className="w-full rounded-[10px] bg-[#5e0f30] py-3.5 text-[14px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
              >
                Lacak Pesanan
              </button>
            </form>

            {!found && (
              <div className="card-soft rounded-2xl p-8 text-center space-y-3">
                <h2 className="font-display text-[20px] font-semibold text-[#5e0f30]">
                  {trackedId ? 'Pesanan tidak ditemukan' : 'Belum ada pesanan'}
                </h2>
                <p className="text-[13px] text-[#6a4754]">
                  {trackedId
                    ? `Nomor ${trackedId} belum terdaftar. Periksa lagi nomor di pesan konfirmasimu.`
                    : 'Status buketmu akan muncul di sini setelah kamu memesan.'}
                </p>
                <button
                  type="button"
                  onClick={onStartBuilder}
                  className="rounded-[10px] bg-[#5e0f30] px-6 py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] cursor-pointer"
                >
                  Rakit Buket
                </button>
              </div>
            )}

            {/* Status Timeline */}
            {found && (
            <div className="card-soft rounded-2xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                  Status Pesanan
                </h2>
                <span className="rounded-full bg-[#fde3ec] border border-[#f6b3c8] px-3 py-1 text-[11.5px] font-semibold text-[#5e0f30]">
                  {trackedId}
                </span>
              </div>

              <div className="rounded-xl bg-[#fde3ec] border border-[#f5e1e8] px-4 py-3 text-[13px] text-[#5e0f30]">
                Perkiraan tiba: <strong>{found.deliveryLabel}</strong>
              </div>

              <div className="relative pl-1">
                {timelineSteps.map((step, idx) => (
                  <div key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                    {idx < timelineSteps.length - 1 && (
                      <span
                        className={`absolute left-[13px] top-7 bottom-0 w-[2px] ${
                          step.status === 'done' ? 'bg-[#5e0f30]' : 'bg-[#ebd5dd]'
                        }`}
                      />
                    )}
                    <div className="relative z-10 mt-0.5 shrink-0">
                      {step.status === 'done' ? (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5e0f30] text-white">
                          <Check className="h-4 w-4 stroke-[2.5]" />
                        </span>
                      ) : step.status === 'active' ? (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5e0f30] ring-4 ring-[#fde3ec]">
                          <span className="h-2.5 w-2.5 rounded-full bg-white" />
                        </span>
                      ) : (
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white border-2 border-[#ebd5dd]" />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p
                          className={`text-[14px] font-semibold ${
                            step.status === 'pending' ? 'text-[#6a4754]' : 'text-[#2d1a21]'
                          }`}
                        >
                          {step.title}
                        </p>
                        {step.status === 'active' && (
                          <span className="rounded-full bg-[#1e7e34] px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                            Sedang berlangsung
                          </span>
                        )}
                      </div>
                      <p className="text-[12.5px] text-[#6a4754] mt-0.5">{step.desc}</p>
                      {step.time && (
                        <p className="text-[11px] font-medium text-[#a96fa3] mt-0.5">
                          {step.time}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            )}
          </div>

          {found && totals && (
          <div className="min-w-0 lg:col-span-5 space-y-3.5">
            <div className="card-soft rounded-2xl p-6 space-y-5">
              <h2 className="font-display text-[22px] font-semibold text-[#5e0f30]">
                Detail Pesanan
              </h2>
              <div className="flex items-center gap-3.5 pb-4 border-b border-[#f0e6ea]">
                <img
                  src={refImg}
                  alt="Buket pesanan"
                  className="h-14 w-14 rounded-xl object-cover border border-[#ebd5dd]"
                />
                <div>
                  <p className="text-[14.5px] font-semibold text-[#2d1a21]">
                    Buket {found.occasion}
                  </p>
                  <p className="text-[12px] text-[#6a4754]">
                    {found.size} • {totals.totalStems} tangkai
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 text-[13px] pb-4 border-b border-[#f0e6ea]">
                {totals.lineItems.map((item) => (
                  <div key={item.id} className="flex justify-between gap-2">
                    <span className="text-[#2d1a21]">
                      {item.name} <span className="text-[#6a4754]">×{item.qty}</span>
                    </span>
                    <span className="font-semibold text-[#5e0f30] tabular-nums">
                      {formatRupiah(item.subtotal)}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between gap-2">
                  <span className="text-[#2d1a21]">
                    Wrapping {totals.wrapping.name} <span className="text-[#6a4754]">×1</span>
                  </span>
                  <span className="font-semibold text-[#5e0f30] tabular-nums">
                    {formatRupiah(totals.wrappingPrice)}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#2d1a21]">
                    Pita Satin {totals.ribbon.name} <span className="text-[#6a4754]">×1</span>
                  </span>
                  <span className="font-semibold text-[#5e0f30] tabular-nums">
                    {formatRupiah(totals.ribbonPrice)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[14px] text-[#6a4754]">Total</span>
                <span className="font-display text-[24px] font-bold text-[#5e0f30] tabular-nums">
                  {formatRupiah(totals.total)}
                </span>
              </div>

              <p className="text-[12px] leading-relaxed text-[#6a4754]">
                Penerima: {found.customer.recipientName}. Kurir akan menghubungi penerima lewat
                WhatsApp sebelum tiba.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenShare}
              className="w-full rounded-[10px] border border-[#5e0f30] bg-white py-3 text-[13.5px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
            >
              Bagikan Pratinjau Buket
            </button>
            <button
              type="button"
              onClick={onOpenHelp}
              className="w-full rounded-[10px] border border-[#5e0f30] bg-white py-3 text-[13.5px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
            >
              Hubungi Admin
            </button>
            <button
              type="button"
              onClick={onGoHome}
              className="w-full rounded-[10px] bg-[#5e0f30] py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
            >
              Kembali ke Beranda
            </button>
          </div>
          )}
        </div>
      </div>
    </div>
  );
};
