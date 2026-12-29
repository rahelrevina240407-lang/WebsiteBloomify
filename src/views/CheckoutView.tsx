import React, { useState } from 'react';
import { Share2 } from 'lucide-react';
import {
  DELIVERY_SLOTS,
  calculateBouquetTotals,
  formatRupiah,
  getDeliveryDateOptions,
} from '../data/bloomifyData';
import type {
  BouquetSize,
  GreetingCardState,
  Occasion,
  OrderCustomerState,
  PaymentMethod,
} from '../types';
import { GreetingCardPreview } from '../components/GreetingCardPreview';
import { BrandLogo, StepProgress } from '../components/Layout';

interface CheckoutViewProps {
  draftOrderId: string;
  occasion: Occasion;
  selectedSize: BouquetSize;
  targetBudget: number;
  stems: Record<string, number>;
  wrappingId: string;
  ribbonId: string;
  card: GreetingCardState;
  customer: OrderCustomerState;
  onCustomerChange: (next: Partial<OrderCustomerState>) => void;
  onGoHome: () => void;
  onBackToBuilder: () => void;
  onBackToCard: () => void;
  onOpenShare: () => void;
  onOpenHelp: () => void;
  onConfirmOrder: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  draftOrderId,
  occasion,
  selectedSize,
  targetBudget,
  stems,
  wrappingId,
  ribbonId,
  card,
  customer,
  onCustomerChange,
  onGoHome,
  onBackToBuilder,
  onBackToCard,
  onOpenShare,
  onOpenHelp,
  onConfirmOrder,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const totals = calculateBouquetTotals(stems, wrappingId, ribbonId);
  const dateOptions = getDeliveryDateOptions();
  const activeDate =
    dateOptions.find((d) => d.key === customer.deliveryDateKey) ?? dateOptions[0];
  const diff = targetBudget - totals.total;
  const isSafe = diff >= 0;

  const todayFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleConfirm = () => {
    if (!customer.senderName.trim() || !customer.senderPhone.trim()) {
      setErrorMsg('Mohon lengkapi nama dan nomor WhatsApp pemesan.');
      return;
    }
    if (!customer.recipientName.trim() || !customer.address.trim()) {
      setErrorMsg('Mohon lengkapi nama penerima dan alamat lengkap pengiriman.');
      return;
    }
    setErrorMsg(null);
    onConfirmOrder();
  };

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8] pb-16">
      {/* Header */}
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8 pt-7 pb-6">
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
              <span className="font-medium text-[#5e0f30]">Checkout</span>
            </p>
            <h1 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5e0f30] leading-tight">
              Ringkasan Pesanan
            </h1>
            <p className="text-[14px] text-[#6a4754] mt-1">
              Cek sekali lagi rangkaian buketmu sebelum dikonfirmasi.
            </p>
          </div>
          <StepProgress
            activeStep={3}
            onStepClick={(s) => {
              if (s === 1) onBackToBuilder();
              if (s === 2) onBackToCard();
            }}
          />
        </div>
      </div>

      {/* Main Grid: isian di kiri, ringkasan di kanan (di HP ringkasan tampil lebih dulu) */}
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="min-w-0 lg:col-span-5 lg:order-2 space-y-5">
            <div className="card-soft rounded-2xl p-5 space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-[#f0e6ea]">
                <BrandLogo size={44} />
                <div className="min-w-0">
                  <h2 className="font-display text-[20px] font-semibold text-[#5e0f30]">Buket Pesananmu</h2>
                  <p className="text-[11.5px] text-[#6a4754]">No. {draftOrderId} • {todayFormatted}</p>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-[#fff7f8] border border-[#f0e6ea] p-4">
                <div className="min-w-0">
                  <dt className="text-[11px] text-[#6a4754]">Momen</dt>
                  <dd className="text-[13px] font-semibold text-[#2d1a21] mt-0.5">{occasion}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-[#6a4754]">Ukuran</dt>
                  <dd className="text-[13px] font-semibold text-[#2d1a21] mt-0.5">{selectedSize} • {totals.totalStems} tangkai</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-[#6a4754]">Wrapping</dt>
                  <dd className="text-[13px] font-semibold text-[#2d1a21] mt-0.5"><span className="mr-1.5 inline-block h-3 w-3 rounded-full border border-black/15 align-[-1px]" style={{ backgroundColor: totals.wrapping.hex }} />{totals.wrapping.name}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-[#6a4754]">Pita</dt>
                  <dd className="text-[13px] font-semibold text-[#2d1a21] mt-0.5"><span className="mr-1.5 inline-block h-3 w-3 rounded-full border border-black/15 align-[-1px]" style={{ backgroundColor: totals.ribbon.hex }} />{totals.ribbon.name}</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-[#6a4754]">Jadwal kirim</dt>
                  <dd className="text-[13px] font-semibold text-[#2d1a21] mt-0.5">{activeDate.fullLabel}, {customer.deliveryTimeSlot} WIB</dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-[11px] text-[#6a4754]">Pembayaran</dt>
                  <dd className="text-[13px] font-semibold text-[#2d1a21] mt-0.5">{customer.paymentMethod}</dd>
                </div>
              </dl>

              <ul className="divide-y divide-[#f2eaed] text-[13px]">
                {[
                  ...totals.lineItems.map((item) => ({ key: item.id, name: item.name, qty: item.qty, subtotal: item.subtotal })),
                  { key: 'wrap', name: `Wrapping ${totals.wrapping.name}`, qty: 1, subtotal: totals.wrappingPrice },
                  { key: 'ribbon', name: `Pita ${totals.ribbon.name}`, qty: 1, subtotal: totals.ribbonPrice },
                ].map((row) => (
                  <li key={row.key} className="flex items-baseline justify-between gap-3 py-2.5">
                    <span className="min-w-0 text-[#2d1a21]">
                      {row.name} <span className="text-[#6a4754] tabular-nums">×{row.qty}</span>
                    </span>
                    <span className="shrink-0 font-semibold text-[#5e0f30] tabular-nums">{formatRupiah(row.subtotal)}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-xl border border-[#f6b3c8] bg-[#fde3ec] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[13px] font-semibold text-[#2d1a21]">Total</span>
                  <span className="font-display text-[28px] font-bold text-[#5e0f30] tabular-nums leading-none">{formatRupiah(totals.total)}</span>
                </div>
                {targetBudget > 0 && <p className={`mt-2 text-[11.5px] font-semibold ${isSafe ? 'text-[#1e7e34]' : 'text-[#b3261e]'}`}>
                  {isSafe
                    ? `Masih dalam budget ${formatRupiah(targetBudget)}, sisa ${formatRupiah(diff)}`
                    : `Melebihi budget ${formatRupiah(targetBudget)} sebesar ${formatRupiah(Math.abs(diff))}`}
                </p>}
              </div>
            </div>

            {/* Pratinjau Kartu Ucapan + Bagikan Button */}
            <div className="card-soft rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[20px] font-semibold text-[#5e0f30]">
                  Pratinjau Kartu Ucapan
                </h2>
                <button
                  type="button"
                  onClick={onBackToCard}
                  className="text-[12px] font-semibold text-[#5e0f30] hover:underline cursor-pointer"
                >
                  Edit
                </button>
              </div>
              <GreetingCardPreview card={card} compact />
            </div>

            <button
              type="button"
              onClick={onOpenShare}
              className="flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#5e0f30] bg-white py-3 text-[13px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
              Bagikan Pratinjau Buket
            </button>

          </div>

          <div className="min-w-0 lg:col-span-7 lg:order-1 space-y-5">
            {/* Data Pemesan */}
            <div className="card-soft rounded-2xl p-5 space-y-4">
              <div>
                <h2 className="font-display text-[20px] font-semibold text-[#5e0f30]">
                  Data Pemesan
                </h2>
                <p className="text-[12px] text-[#6a4754] mt-0.5">
                  Kami hubungi lewat WhatsApp bila ada pertanyaan soal pesananmu.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  value={customer.senderName}
                  onChange={(e) => onCustomerChange({ senderName: e.target.value })}
                  className="w-full rounded-xl border border-[#d4c3c9] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#5e0f30]"
                />
                <p className="text-[11px] text-[#6a4754] mt-1">
                  Sesuai identitas, dipakai untuk konfirmasi pesanan.
                </p>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1">
                  Nomor WhatsApp
                </label>
                <input
                  type="tel"
                  value={customer.senderPhone}
                  onChange={(e) => onCustomerChange({ senderPhone: e.target.value })}
                  className="w-full rounded-xl border border-[#d4c3c9] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#5e0f30]"
                />
                <p className="text-[11px] text-[#6a4754] mt-1">
                  Detail dan status pesanan dikirim ke nomor ini.
                </p>
              </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1">
                  Email (opsional)
                </label>
                <input
                  type="email"
                  value={customer.senderEmail}
                  onChange={(e) => onCustomerChange({ senderEmail: e.target.value })}
                  className="w-full rounded-xl border border-[#d4c3c9] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#5e0f30]"
                />
                <p className="text-[11px] text-[#6a4754] mt-1">
                  Untuk bukti pemesanan, jika kamu mau.
                </p>
              </div>
            </div>

            {/* Pengiriman & Pembayaran */}
            <div className="card-soft rounded-2xl p-5 space-y-4">
              <h2 className="font-display text-[20px] font-semibold text-[#5e0f30]">
                Pengiriman & Pembayaran
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1">
                  Nama Penerima
                </label>
                <input
                  type="text"
                  value={customer.recipientName}
                  onChange={(e) => onCustomerChange({ recipientName: e.target.value })}
                  className="w-full rounded-xl border border-[#d4c3c9] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#5e0f30]"
                />
                <p className="text-[11px] text-[#6a4754] mt-1">
                  Nama yang akan disebut kurir saat mengantar.
                </p>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1">
                  Nomor WhatsApp Penerima
                </label>
                <input
                  type="tel"
                  value={customer.recipientPhone}
                  onChange={(e) => onCustomerChange({ recipientPhone: e.target.value })}
                  className="w-full rounded-xl border border-[#d4c3c9] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#5e0f30]"
                />
                <p className="text-[11px] text-[#6a4754] mt-1">
                  Kurir menghubungi nomor ini sebelum tiba.
                </p>
              </div>
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#2d1a21] mb-1">
                  Alamat Lengkap
                </label>
                <textarea
                  rows={2}
                  value={customer.address}
                  onChange={(e) => onCustomerChange({ address: e.target.value })}
                  className="w-full rounded-xl border border-[#d4c3c9] px-3.5 py-2.5 text-[13.5px] outline-none focus:border-[#5e0f30] resize-none"
                />
                <p className="text-[11px] text-[#6a4754] mt-1">
                  Cantumkan patokan seperti nama gedung atau warna pagar.
                </p>
              </div>

              {/* Tanggal Pengiriman */}
              <div>
                <p className="text-[12.5px] font-semibold text-[#2d1a21] mb-2">
                  Tanggal Pengiriman
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {dateOptions.map((d) => {
                    const active = customer.deliveryDateKey === d.key;
                    return (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => onCustomerChange({ deliveryDateKey: d.key })}
                        className={`rounded-xl border py-2.5 px-2 text-center transition-all cursor-pointer ${
                          active
                            ? 'bg-[#5e0f30] border-[#5e0f30] text-white'
                            : 'bg-white border-[#ebd5dd] text-[#2d1a21] hover:border-[#a96fa3]'
                        }`}
                      >
                        <div className="text-[12.5px] font-semibold leading-tight">{d.title}</div>
                        <div
                          className={`text-[10.5px] mt-0.5 ${
                            active ? 'text-white/80' : 'text-[#6a4754]'
                          }`}
                        >
                          {d.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Jam Tiba */}
              <div>
                <p className="text-[12.5px] font-semibold text-[#2d1a21] mb-2">Jam Tiba</p>
                <div className="grid grid-cols-3 gap-2">
                  {DELIVERY_SLOTS.map((slot) => {
                    const active = customer.deliveryTimeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => onCustomerChange({ deliveryTimeSlot: slot })}
                        className={`rounded-full border py-2 px-1 text-[11.5px] font-semibold transition-all cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#5e0f30] border-[#5e0f30] text-white'
                            : 'bg-white border-[#ebd5dd] text-[#2d1a21] hover:border-[#a96fa3]'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-[#6a4754] mt-1.5">
                  Pesan sebelum pukul 13.00 WIB agar buket tiba di hari yang sama.
                </p>
              </div>

              {/* Metode Pembayaran */}
              <div>
                <p className="text-[12.5px] font-semibold text-[#2d1a21] mb-2">
                  Metode Pembayaran
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      {
                        id: 'QRIS',
                        desc: 'Bayar lewat e-wallet atau mobile banking',
                      },
                      {
                        id: 'Transfer Bank',
                        desc: 'Virtual account bank pilihanmu',
                      },
                      {
                        id: 'COD',
                        desc: 'Bayar tunai saat buket diterima',
                      },
                    ] as { id: PaymentMethod; desc: string }[]
                  ).map((method) => {
                    const active = customer.paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => onCustomerChange({ paymentMethod: method.id })}
                        className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-[#fde3ec] border-[#5e0f30]'
                            : 'bg-white border-[#ebd5dd] hover:border-[#a96fa3]'
                        }`}
                      >
                        <span
                          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-2 ${
                            active ? 'border-[#5e0f30]' : 'border-[#d4c3c9]'
                          }`}
                        >
                          {active && <span className="h-2.5 w-2.5 rounded-full bg-[#5e0f30]" />}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-[#2d1a21] leading-tight">
                            {method.id}
                          </p>
                          <p className="text-[11.5px] text-[#6a4754] mt-0.5">{method.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-[#fdecec] border border-[#f5c2c0] px-4 py-2.5 text-[12.5px] font-medium text-[#b3261e]">
                {errorMsg}
              </div>
            )}

            {/* Submit Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onBackToBuilder}
                className="rounded-[10px] border border-[#5e0f30] bg-white py-3 text-[13px] font-semibold text-[#5e0f30] hover:bg-[#fde3ec] transition-colors cursor-pointer"
              >
                Ubah Pesanan
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="rounded-[10px] bg-[#5e0f30] py-3 text-[13.5px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
              >
                Konfirmasi Pesanan
              </button>
            </div>
            <p className="text-center text-[11px] text-[#6a4754]">
              Dengan mengonfirmasi, kamu menyetujui Syarat & Ketentuan BLOOMIFY.
            </p>

            {/* Checkout Help Card */}
            <div className="rounded-2xl border border-[#f6b3c8] bg-[#fde3ec] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5e0f30] text-white font-bold text-[14px]">
                  ?
                </div>
                <div>
                  <p className="text-[12.5px] font-semibold text-[#2d1a21]">
                    Ada kendala saat checkout?
                  </p>
                  <p className="text-[11px] text-[#6a4754]">
                    Chat admin lewat WhatsApp, kami bantu sampai selesai.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenHelp}
                className="shrink-0 rounded-lg border border-[#5e0f30] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#5e0f30] hover:bg-[#5e0f30] hover:text-white transition-colors cursor-pointer"
              >
                Bantuan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
