import React, { useState } from 'react';
import { Check, Share2, X } from 'lucide-react';
import {
  calculateBouquetTotals,
  formatRupiah,
  getReferenceBouquetImage,
} from '../data/bloomifyData';
import type { BouquetSize, ConfirmedOrder, GreetingCardState, Occasion } from '../types';

interface SuccessModalProps {
  order: ConfirmedOrder;
  onTrack: () => void;
  onGoHome: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({ order, onTrack, onGoHome }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-[#2d1a21]/50 backdrop-blur-xs" onClick={onGoHome} />
    <div className="relative z-10 w-full max-w-[460px] rounded-3xl bg-white p-7 sm:p-8 shadow-2xl text-center animate-modal-in space-y-5">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#e6f4ea] text-[#1e7e34]">
        <Check className="h-8 w-8 stroke-[2.6]" />
      </div>

      <div>
        <h2 className="font-display text-[28px] font-bold text-[#5e0f30]">
          Pesanan Terkonfirmasi!
        </h2>
        <p className="text-[13.5px] leading-relaxed text-[#6a4754] mt-2">
          Terima kasih, {order.customer.senderName.split(' ')[0]}. Buket pesananmu untuk{' '}
          {order.customer.recipientName} sedang kami rangkai dan akan segera kami antar.
        </p>
      </div>

      <div className="rounded-2xl bg-[#fff7f8] border border-[#ebd5dd] p-4 space-y-2.5 text-[13px]">
        <div className="flex justify-between gap-2">
          <span className="text-[#6a4754]">Atas Nama</span>
          <span className="font-semibold text-[#2d1a21]">{order.customer.senderName}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#6a4754]">No. Pesanan</span>
          <span className="font-semibold text-[#2d1a21]">{order.orderId}</span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#6a4754]">Total Akhir</span>
          <span className="font-bold text-[#5e0f30] tabular-nums">
            {formatRupiah(order.total)}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-[#6a4754]">Pengiriman</span>
          <span className="font-semibold text-[#2d1a21]">{order.deliveryLabel}</span>
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={onTrack}
          className="w-full rounded-[10px] border border-[#5e0f30] bg-white py-3 text-[13.5px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
        >
          Lacak Pesanan
        </button>
        <button
          type="button"
          onClick={onGoHome}
          className="w-full rounded-[10px] bg-[#5e0f30] py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
        >
          Kembali ke Beranda
        </button>
      </div>

      <p className="text-[11.5px] text-[#6a4754]">Detail pesanan juga kami kirim lewat WhatsApp.</p>
    </div>
  </div>
);

interface ShareModalProps {
  orderId: string;
  occasion: Occasion;
  size: BouquetSize;
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  card: GreetingCardState;
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  orderId,
  occasion,
  size,
  stems,
  wrappingId,
  ribbonId,
  card,
  onClose,
  onShowToast,
}) => {
  const [hidePrice, setHidePrice] = useState(true);
  const [includeCard, setIncludeCard] = useState(false);

  const totals = calculateBouquetTotals(stems, wrappingId, ribbonId);
  const refImg = getReferenceBouquetImage(stems, wrappingId);
  const shareUrl = `bloomify.id/p/${orderId}${hidePrice ? '?noprice=1' : ''}${
    includeCard ? (hidePrice ? '&card=1' : '?card=1') : ''
  }`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`https://${shareUrl}`);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
    onShowToast('Link pratinjau berhasil disalin!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#2d1a21]/50 backdrop-blur-xs" onClick={onClose} />
      <div className="relative z-10 w-full max-w-[500px] rounded-3xl bg-white p-6 sm:p-7 shadow-2xl animate-modal-in space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-[24px] font-bold text-[#5e0f30]">
              Bagikan Pratinjau Buket
            </h2>
            <p className="text-[12.5px] text-[#6a4754] mt-0.5">
              Tunjukkan rangkaianmu ke penerima atau teman sebelum dibayar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal bagikan"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#ebd5dd] text-[#6a4754] hover:bg-[#fff7f8] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mini Bouquet Preview */}
        <div className="rounded-2xl bg-[#fff7f8] border border-[#ebd5dd] p-3.5 space-y-2.5">
          <div className="flex items-center gap-3.5">
            <img
              src={refImg}
              alt="Buket"
              className="h-16 w-16 shrink-0 rounded-xl object-cover border border-[#ebd5dd]"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[14px] font-semibold text-[#2d1a21]">Buket {occasion}</p>
              <p className="text-[12px] text-[#6a4754]">
                {size} • {totals.totalStems} tangkai
              </p>
              <p className="text-[11.5px] text-[#6a4754] truncate">
                Kertas {totals.wrapping.name}, pita satin {totals.ribbon.name}
              </p>
            </div>
            {!hidePrice && (
              <span className="font-display text-[17px] font-bold text-[#5e0f30] tabular-nums shrink-0">
                {formatRupiah(totals.total)}
              </span>
            )}
          </div>
          {includeCard && (
            <div className="rounded-xl bg-white border border-[#ebd5dd] px-3.5 py-2.5 text-[12px] italic text-[#5e3a46]">
              “{card.message.slice(0, 95)}
              {card.message.length > 95 ? '...' : ''}” — {card.from}
            </div>
          )}
        </div>

        {/* Toggles */}
        <div className="space-y-3.5">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="text-[13.5px] font-semibold text-[#2d1a21]">Sembunyikan harga</p>
              <p className="text-[11.5px] text-[#6a4754]">
                Penerima hanya melihat rangkaian, tanpa harga.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hidePrice}
              onClick={() => setHidePrice((v) => !v)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                hidePrice ? 'bg-[#5e0f30]' : 'bg-[#ebd5dd]'
              }`}
            >
              <span
                className={`block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                  hidePrice ? 'translate-x-[22px]' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <p className="text-[13.5px] font-semibold text-[#2d1a21]">Sertakan kartu ucapan</p>
              <p className="text-[11.5px] text-[#6a4754]">Pesanmu ikut tampil di pratinjau.</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includeCard}
              onClick={() => setIncludeCard((v) => !v)}
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                includeCard ? 'bg-[#5e0f30]' : 'bg-[#ebd5dd]'
              }`}
            >
              <span
                className={`block h-4.5 w-4.5 rounded-full bg-white shadow-xs transition-transform ${
                  includeCard ? 'translate-x-[22px]' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </label>
        </div>

        {/* Share URL */}
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0 truncate rounded-xl border border-[#d4c3c9] bg-[#fcf9f8] px-3.5 py-2.5 text-[12.5px] text-[#2d1a21]">
            {shareUrl}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 rounded-[10px] bg-[#5e0f30] px-4 py-2.5 text-[12.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
          >
            Salin Link
          </button>
        </div>

        {/* Social Pills */}
        <div>
          <p className="text-[11.5px] font-medium text-[#6a4754] mb-2">Bagikan lewat</p>
          <div className="flex flex-wrap gap-2">
            {['WhatsApp', 'Instagram', 'Telegram', 'Pesan Singkat'].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => onShowToast(`Membuka pratinjau untuk ${ch}...`)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#ebd5dd] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#2d1a21] hover:border-[#5e0f30] hover:text-[#5e0f30] transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5 text-[#6a4754]" />
                {ch}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-[10px] bg-[#5e0f30] py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
        >
          Selesai
        </button>
      </div>
    </div>
  );
};
