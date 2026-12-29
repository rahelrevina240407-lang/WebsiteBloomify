import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, MessageCircle, Search, X } from 'lucide-react';
import { FAQ_ITEMS, HELP_CATEGORIES } from '../data/bloomifyData';
import { SmartBudgetGuard } from '../components/SmartBudgetGuard';

interface HelpViewProps {
  focusCategory?: string;
  focusKey?: number;
}

export const HelpView: React.FC<HelpViewProps> = ({ focusCategory, focusKey }) => {
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState<string>(focusCategory ?? 'Semua');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const scrollToFaq = () => {
    window.setTimeout(() => {
      document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  useEffect(() => {
    if (focusKey === undefined) return;
    setActiveCat(focusCategory ?? 'Semua');
    setSearch('');
    setOpenIdx(0);
    scrollToFaq();
  }, [focusCategory, focusKey]);

  const filteredFaq = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      if (activeCat !== 'Semua' && item.category !== activeCat) return false;
      if (
        search.trim() &&
        !`${item.q} ${item.a} ${item.category}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [search, activeCat]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenIdx(0);
    scrollToFaq();
  };

  return (
    <div className="w-full overflow-x-clip bg-[#fff7f8]">
      {/* Hero Banner */}
      <section className="w-full bg-[#f8ebf0] border-b border-[#eedbe3]">
        <div className="mx-auto w-full max-w-[920px] px-4 sm:px-8 py-14 text-center space-y-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#ebd5dd] px-3.5 py-1 text-[11.5px] font-semibold text-[#5e0f30]">
            ● Pusat Bantuan & Panduan
          </span>
          <h1 className="font-display text-[34px] sm:text-[44px] font-bold text-[#5e0f30] leading-tight">
            Ada yang bisa kami bantu?
          </h1>
          <p className="text-[15px] text-[#6a4754] max-w-[540px] mx-auto leading-relaxed">
            Panduan merangkai buket, cara membaca Smart Budget Guard, sampai info pengiriman.
            Semuanya kami rangkum di sini.
          </p>

          {/* Search */}
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto max-w-[600px] flex items-center rounded-2xl bg-white p-1.5 border border-[#ebd5dd] shadow-[0_6px_20px_rgba(75,18,40,0.06)]"
          >
            <Search className="ml-3 h-4 w-4 text-[#9e8b92] shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Cari bantuan, misalnya "over-budget" atau "kartu ucapan"'
              className="flex-1 min-w-0 px-3 py-2.5 text-[13.5px] text-[#2d1a21] placeholder:text-[#9e8b92] outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Hapus pencarian"
                className="mr-1.5 flex h-7 w-7 items-center justify-center rounded-full text-[#9e8b92] hover:bg-[#f5e6ec] hover:text-[#5e0f30] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="submit"
              className="rounded-xl bg-[#5e0f30] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#450b23] transition-colors cursor-pointer"
            >
              Cari
            </button>
          </form>

          {/* Category chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {['Semua', ...HELP_CATEGORIES].map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCat(cat);
                    setOpenIdx(0);
                    scrollToFaq();
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#5e0f30] text-white border-[#5e0f30]'
                      : 'bg-white text-[#5e0f30] border-[#ebd5dd] hover:border-[#a96fa3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick 4 Steps */}
      <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-16">
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9c637a] mb-1">
            PANDUAN CEPAT
          </p>
          <h2 className="font-display text-[30px] sm:text-[34px] font-semibold text-[#5e0f30]">
            Dari Ide sampai Buket Tiba
          </h2>
          <p className="text-[14.5px] text-[#6a4754] mt-1">
            Empat langkah singkat untuk merangkai buket sesuai selera dan budgetmu.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: 1,
              title: 'Pilih Momen & Budget',
              desc: 'Mulai di Beranda. Pilih momen acara dan geser slider budget, lalu tekan Mulai Rakit.',
              tips: [
                'Budget bisa diisi dari Rp50.000 sampai Rp300.000',
                'Bisa pilih dari template atau mulai dari buket kosong',
              ],
            },
            {
              num: 2,
              title: 'Rakit Buketmu',
              desc: 'Tambah bunga dengan tombol + dan −. Ubah kertas wrapping, pita, dan ukuran buket kapan saja.',
              tips: [
                'Pratinjau warna & bunga langsung ikut berubah',
                'Cek tab Rekomendasi Warna jika ingin palet harmonis instan',
              ],
            },
            {
              num: 3,
              title: 'Tulis Kartu Ucapan',
              desc: 'Isi nama penerima, namamu, dan pesan. Pilih kertas serta font yang cocok.',
              tips: [
                'Tersedia contoh kalimat sesuai momen yang kamu pilih',
                'Kertas tersedia dalam Classic Ivory dan Soft Dusty Rose',
              ],
            },
            {
              num: 4,
              title: 'Cek & Konfirmasi',
              desc: 'Periksa ringkasan pesanan, pilih jadwal pengiriman dan metode pembayaran, lalu konfirmasi.',
              tips: [
                'Bagikan pratinjau buket ke penerima atau teman sebelum bayar',
                'Lacak status pesananmu lewat nomor BLM',
              ],
            },
          ].map((step) => (
            <div key={step.num} className="card-soft rounded-2xl p-5 space-y-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5e0f30] text-[14px] font-bold text-white">
                {step.num}
              </div>
              <h3 className="font-display text-[19px] font-semibold text-[#5e0f30]">
                {step.title}
              </h3>
              <p className="text-[12.5px] leading-relaxed text-[#6a4754]">{step.desc}</p>
              <ul className="space-y-1.5 pt-1 text-[11.5px] text-[#5e464f]">
                {step.tips.map((t) => (
                  <li key={t} className="flex items-start gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#1e7e34] shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Budget Guard Guide */}
      <section className="bg-white border-y border-[#efe7ea]">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9c637a]">
                SMART BUDGET GUARD
              </p>
              <h2 className="font-display text-[30px] sm:text-[34px] font-semibold text-[#5e0f30]">
                Cara Membaca Bar Anggaran
              </h2>
              <p className="text-[14px] leading-relaxed text-[#6a4754]">
                Bar ini menghitung total harga setiap kali kamu mengubah pilihan. Jadi kamu selalu
                tahu posisimu terhadap budget.
              </p>
              <div className="space-y-3 pt-2 text-[13px]">
                <div className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#1e7e34] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#2d1a21]">Hijau: masih aman</p>
                    <p className="text-[#6a4754]">
                      Total di bawah budget. Kamu bisa menambah bunga sampai batasnya.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#b3261e] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#2d1a21]">Merah: melebihi budget</p>
                    <p className="text-[#6a4754]">
                      Bar berubah merah dan menunjukkan selisihnya, supaya tidak ada kejutan di
                      checkout.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#5e0f30] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#2d1a21]">Sesuaikan Otomatis</p>
                    <p className="text-[#6a4754]">
                      Kami mengurangi tangkai dengan nilai tertinggi secara bertahap sampai
                      kembali masuk budget.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <SmartBudgetGuard total={105000} targetBudget={150000} demoMode="safe" compact />
              <SmartBudgetGuard total={175000} targetBudget={150000} demoMode="over" compact />
            </div>
          </div>
        </div>
      </section>

      {/* Kamus Label */}
      <section className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-16">
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9c637a] mb-1">
            KAMUS LABEL
          </p>
          <h2 className="font-display text-[30px] sm:text-[34px] font-semibold text-[#5e0f30]">
            Arti Status, Asal, dan Ukuran
          </h2>
          <p className="text-[14.5px] text-[#6a4754] mt-1">
            Label kecil di setiap kartu bunga membantumu memilih dengan lebih tenang.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-soft rounded-2xl p-6 space-y-3.5">
            <h3 className="font-display text-[19px] font-semibold text-[#5e0f30]">Status Stok</h3>
            <div className="space-y-3 text-[12.5px] text-[#6a4754]">
              <div>
                <span className="inline-block rounded-full bg-[#e6f4ea] px-2.5 py-0.5 text-[11px] font-semibold text-[#1e7e34] mb-1">
                  ● Tersedia
                </span>
                <p>Stok cukup dan siap dirangkai hari ini.</p>
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#fef4dd] px-2.5 py-0.5 text-[11px] font-semibold text-[#8a5a00] mb-1">
                  ● Stok Menipis
                </span>
                <p>Sisa terbatas. Sebaiknya pesan lebih awal agar tidak kehabisan.</p>
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#fdecec] px-2.5 py-0.5 text-[11px] font-semibold text-[#b3261e] mb-1">
                  ● Stok Habis
                </span>
                <p>Sementara tidak bisa dipilih. Kami akan segera restock.</p>
              </div>
            </div>
          </div>

          <div className="card-soft rounded-2xl p-6 space-y-3.5">
            <h3 className="font-display text-[19px] font-semibold text-[#5e0f30]">Asal Bunga</h3>
            <div className="space-y-3 text-[12.5px] text-[#6a4754]">
              <div>
                <span className="inline-block rounded-full bg-[#f5e6ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#5e0f30] mb-1">
                  Segar Lokal
                </span>
                <p>Dipetik dari kebun lokal pilihan dengan harga lebih ramah di kantong.</p>
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#f5e6ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#5e0f30] mb-1">
                  Impor
                </span>
                <p>Didatangkan dari luar negeri untuk kelopak premium yang unik.</p>
              </div>
              <div>
                <span className="inline-block rounded-full bg-[#fde3ec] px-2.5 py-0.5 text-[11px] font-semibold text-[#5e0f30] mb-1">
                  Cocok untuk Momen
                </span>
                <p>Saran momen paling populer untuk bunga tersebut.</p>
              </div>
            </div>
          </div>

          <div className="card-soft rounded-2xl p-6 space-y-3.5">
            <h3 className="font-display text-[19px] font-semibold text-[#5e0f30]">Ukuran Buket</h3>
            <div className="space-y-3 text-[12.5px] text-[#6a4754]">
              <div>
                <p className="font-semibold text-[#2d1a21]">Small · 3–7 tangkai</p>
                <p>Pas untuk hadiah manis harian atau ucapan terima kasih.</p>
              </div>
              <div>
                <p className="font-semibold text-[#2d1a21]">Medium · 8–14 tangkai</p>
                <p>Ukuran favorit untuk wisuda, ulang tahun, dan anniversary.</p>
              </div>
              <div>
                <p className="font-semibold text-[#2d1a21]">Large · 15+ tangkai</p>
                <p>Penuh dan mewah, cocok untuk perayaan besar.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq-section"
        className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 py-16 border-t border-[#efe7ea] scroll-mt-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="min-w-0 lg:col-span-4 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9c637a]">FAQ</p>
            <h2 className="font-display text-[30px] sm:text-[34px] font-semibold text-[#5e0f30] leading-tight">
              Pertanyaan yang Sering Ditanyakan
            </h2>
            <p className="text-[14px] text-[#6a4754] leading-relaxed">
              Tidak menemukan jawabanmu? Admin kami siap membantu lewat WhatsApp.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-8 space-y-3">
            {filteredFaq.length === 0 ? (
              <div className="card-soft rounded-2xl p-8 text-center text-[13.5px] text-[#6a4754] space-y-3">
                <p>Tidak ada pertanyaan yang cocok dengan pencarianmu.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    setActiveCat('Semua');
                    setOpenIdx(0);
                  }}
                  className="inline-flex items-center rounded-full border border-[#d4c3c9] bg-white px-4 py-1.5 text-[12.5px] font-semibold text-[#5e0f30] hover:border-[#5e0f30] transition-colors cursor-pointer"
                >
                  Reset filter & pencarian
                </button>
              </div>
            ) : (
              filteredFaq.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="card-soft rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="text-[14.5px] font-semibold text-[#2d1a21]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#6a4754] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#5e0f30]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-[13.5px] leading-relaxed text-[#6a4754] border-t border-[#f3ecef] pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-[#5e0f30] text-white">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col sm:flex-row sm:items-center justify-between gap-5 px-4 sm:px-8 lg:px-16 py-12">
          <div>
            <h2 className="font-display text-[28px] sm:text-[32px] font-semibold">
              Masih butuh bantuan?
            </h2>
            <p className="text-[14px] text-white/80 mt-1">
              Admin kami senang membantu memilih bunga, menyesuaikan budget, atau mengubah
              pesananmu.
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#a96fa3] px-5 py-3 text-[13.5px] font-semibold text-white hover:bg-[#a67aa1] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat WhatsApp 0812-3456-7890
            </a>
            <span className="text-[11px] text-white/70">Setiap hari, 08.00–20.00 WIB • Surabaya</span>
          </div>
        </div>
      </section>
    </div>
  );
};
