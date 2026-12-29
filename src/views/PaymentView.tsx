import React, { useEffect, useState } from 'react';
import { Clock, Copy, Check } from 'lucide-react';
import { formatRupiah } from '../data/bloomifyData';
import type { ConfirmedOrder } from '../types';
import { StepProgress } from '../components/Layout';

interface PaymentViewProps {
  order: ConfirmedOrder;
  onGoHome: () => void;
  onChangeMethod: () => void;
  onPaid: () => void;
  onShowToast: (msg: string) => void;
}

const TOTAL_SECONDS = 15 * 60;
const VA_NUMBER = '8808 1234 5678 9012';

/** Clean deterministic decorative QR SVG pattern matching Figma D10 */
const QrisGraphic: React.FC = () => {
  const cells: [number, number][] = [
    [4, 0], [5, 0], [7, 0], [8, 0], [10, 0], [12, 0],
    [4, 1], [6, 1], [9, 1], [11, 1], [12, 1],
    [5, 2], [7, 2], [8, 2], [10, 2],
    [4, 3], [5, 3], [6, 3], [9, 3], [11, 3],
    [0, 4], [1, 4], [3, 4], [4, 4], [6, 4], [7, 4], [10, 4], [12, 4], [13, 4], [15, 4], [16, 4],
    [2, 5], [5, 5], [8, 5], [9, 5], [11, 5], [14, 5],
    [0, 6], [2, 6], [3, 6], [6, 6], [7, 6], [9, 6], [10, 6], [12, 6], [15, 6],
    [1, 7], [4, 7], [5, 7], [8, 7], [11, 7], [13, 7], [14, 7], [16, 7],
    [0, 8], [3, 8], [5, 8], [6, 8], [10, 8], [12, 8], [15, 8], [16, 8],
    [1, 9], [2, 9], [4, 9], [7, 9], [9, 9], [11, 9], [13, 9],
    [0, 10], [3, 10], [6, 10], [8, 10], [10, 10], [12, 10], [14, 10], [16, 10],
    [2, 11], [5, 11], [7, 11], [9, 11], [11, 11], [15, 11],
    [4, 12], [6, 12], [8, 12], [10, 12], [12, 12], [13, 12], [15, 12], [16, 12],
    [5, 13], [7, 13], [9, 13], [11, 13], [14, 13],
    [4, 14], [6, 14], [8, 14], [10, 14], [12, 14], [13, 14], [16, 14],
    [5, 15], [8, 15], [10, 15], [11, 15], [15, 15],
    [4, 16], [6, 16], [7, 16], [9, 16], [12, 16], [14, 16], [16, 16],
  ];

  const Finder = ({ x, y }: { x: number; y: number }) => (
    <g transform={`translate(${x * 10} ${y * 10})`}>
      <rect width="30" height="30" rx="4" fill="#5e0f30" />
      <rect x="5" y="5" width="20" height="20" rx="2" fill="#ffffff" />
      <rect x="9" y="9" width="12" height="12" rx="2" fill="#5e0f30" />
    </g>
  );

  return (
    <svg viewBox="-10 -10 190 190" className="h-[180px] w-[180px]">
      <Finder x={0} y={0} />
      <Finder x={14} y={0} />
      <Finder x={0} y={14} />
      {cells.map(([cx, cy], i) => (
        <rect
          key={i}
          x={cx * 10 + 1}
          y={cy * 10 + 1}
          width="8"
          height="8"
          rx="1.6"
          fill="#2d1a21"
        />
      ))}
    </svg>
  );
};

export const PaymentView: React.FC<PaymentViewProps> = ({
  order,
  onGoHome,
  onChangeMethod,
  onPaid,
  onShowToast,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const progress = Math.max(0, (secondsLeft / TOTAL_SECONDS) * 100);

  const isVA = order.customer.paymentMethod === 'Transfer Bank';

  const handleCopyVA = async () => {
    try {
      await navigator.clipboard.writeText(VA_NUMBER.replace(/\s+/g, ''));
    } catch {
      // Fallback ignored if clipboard blocked
    }
    setCopied(true);
    onShowToast('Nomor Virtual Account berhasil disalin!');
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8] pb-16">
      <div className="mx-auto w-full max-w-[1000px] px-4 sm:px-8 pt-7 pb-6">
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
              <span>Checkout</span>
              <span className="mx-2 text-[#c9b7be]">/</span>
              <span className="font-medium text-[#5e0f30]">Pembayaran</span>
            </p>
            <h1 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5e0f30] leading-tight">
              Pembayaran
            </h1>
            <p className="text-[14px] text-[#6a4754] mt-1">
              Selesaikan pembayaran sebelum waktu habis.
            </p>
          </div>
          <StepProgress activeStep={3} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1000px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Kiri: bayar */}
          <div className="card-soft min-w-0 rounded-2xl p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#5e0f30] px-3.5 py-1 text-[12px] font-semibold text-white">
                  {order.customer.paymentMethod}
                </span>
                <span className="text-[12px] text-[#6a4754]">Kode berlaku 15 menit</span>
              </div>

              {isVA ? (
                <div className="text-center space-y-4">
                  <h2 className="font-display text-[22px] font-bold text-[#5e0f30]">
                    Transfer ke Virtual Account
                  </h2>
                  <div className="rounded-2xl bg-[#fff7f8] border border-[#ebd5dd] p-5 space-y-3">
                    <p className="text-[12.5px] font-medium text-[#6a4754]">BCA Virtual Account</p>
                    <p className="font-sans text-[24px] sm:text-[26px] font-bold tracking-[0.06em] text-[#5e0f30] tabular-nums">
                      {VA_NUMBER}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyVA}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#5e0f30] bg-white px-4 py-1.5 text-[12px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#1e7e34]" />
                          Disalin
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Salin Nomor
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center text-center space-y-4">
                  <h2 className="font-display text-[22px] font-bold text-[#5e0f30]">
                    Scan untuk Membayar
                  </h2>
                  <div className="rounded-2xl border border-[#ebd5dd] bg-white p-4 shadow-xs">
                    <QrisGraphic />
                  </div>
                </div>
              )}

              {/* Total Payment */}
              <div className="text-center">
                <p className="text-[12px] font-medium text-[#6a4754]">Total Pembayaran</p>
                <p className="font-display text-[32px] font-bold text-[#5e0f30] tabular-nums leading-tight mt-0.5">
                  {formatRupiah(order.total)}
                </p>
              </div>

              {/* Countdown Box */}
              <div className="mt-auto rounded-2xl bg-[#fde3ec] border border-[#f6b3c8] p-4 space-y-2.5">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#5e0f30] shrink-0" />
                  <div>
                    <p className="text-[11.5px] text-[#6a4754]">Selesaikan pembayaran dalam</p>
                    <p className="font-display text-[22px] font-bold text-[#5e0f30] tabular-nums leading-tight">
                      {mm}:{ss} menit
                    </p>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full bg-[#5e0f30] transition-all duration-1000"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

          </div>

          {/* Kanan: ringkasan, cara bayar, tombol */}
          <div className="min-w-0 flex flex-col gap-5">
            <div className="card-soft rounded-2xl p-6 space-y-3">
              <h2 className="font-display text-[20px] font-semibold text-[#5e0f30]">
                Ringkasan Pesanan
              </h2>
              <div className="space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#6a4754]">No. Pesanan</span>
                  <span className="font-semibold text-[#2d1a21]">{order.orderId}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6a4754]">Pemesan</span>
                  <span className="font-semibold text-[#2d1a21]">{order.customer.senderName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6a4754]">Penerima</span>
                  <span className="font-semibold text-[#2d1a21]">
                    {order.customer.recipientName}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6a4754]">Jadwal</span>
                  <span className="font-semibold text-[#2d1a21] text-right">
                    {order.deliveryLabel}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6a4754]">Pembayaran</span>
                  <span className="font-semibold text-[#2d1a21]">
                    {order.customer.paymentMethod}
                  </span>
                </div>
              </div>
            </div>
            <div className="card-soft flex-1 rounded-2xl p-6 flex flex-col gap-4">
              {/* Instructions */}
              <div>
                <h3 className="text-[13px] font-semibold text-[#2d1a21] mb-2.5">Cara membayar</h3>
                <ol className="space-y-2 text-[13px] text-[#6a4754]">
                  {(isVA
                    ? [
                        'Buka aplikasi mobile banking dan pilih Transfer.',
                        'Masukkan nomor Virtual Account di atas.',
                        'Pastikan nominal sesuai, lalu konfirmasi.',
                      ]
                    : [
                        'Buka aplikasi e-wallet atau mobile banking.',
                        'Pilih menu Scan dan arahkan ke kode QR.',
                        'Periksa nominal, lalu konfirmasi pembayaran.',
                      ]
                  ).map((step, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#fde3ec] text-[11px] font-bold text-[#5e0f30]">
                        {idx + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-auto space-y-3">
              {/* Actions */}
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  type="button"
                  onClick={onChangeMethod}
                  className="rounded-[10px] border border-[#5e0f30] bg-white py-3 text-[13px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
                >
                  Ganti Metode Pembayaran
                </button>
                <button
                  type="button"
                  onClick={onPaid}
                  className="rounded-[10px] bg-[#5e0f30] py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
                >
                  Saya Sudah Membayar
                </button>
              </div>
              <p className="text-center text-[11.5px] leading-relaxed text-[#6a4754]">
                Pesanan baru kami rangkai setelah pembayaran terkonfirmasi. Butuh bantuan? Chat admin lewat WhatsApp.
              </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
