import React, { useState } from 'react';
import {
  Check,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/bloomifyData';
import type { RoutePage } from '../types';

interface HeaderProps {
  currentPage: RoutePage;
  onNavigate: (page: RoutePage, sectionId?: string) => void;
  onStartBuilder: () => void;
  totalStems: number;
}

export const BrandLogo: React.FC<{ size?: number; inverted?: boolean }> = ({
  size = 40,
  inverted = false,
}) => (
  <div
    className={`shrink-0 overflow-hidden rounded-xl border ${
      inverted
        ? 'bg-[#fff7f8] border-white/20 shadow-sm'
        : 'bg-[#fff7f8] border-[#ebd5dd]'
    }`}
    style={{ width: size, height: size }}
  >
    <img
      src={ASSETS.logo}
      alt="BLOOMIFY"
      className="h-full w-full object-cover scale-110 mix-blend-multiply"
    />
  </div>
);

export const MainNavbar: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onStartBuilder,
  totalStems,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: RoutePage; sectionId?: string; isActive: boolean }[] = [
    { label: 'Beranda', page: 'home', isActive: currentPage === 'home' },
    {
      label: 'Rakit Buket',
      page: 'builder',
      isActive: ['builder', 'card', 'checkout', 'payment', 'compare'].includes(currentPage),
    },
    { label: 'Lacak Pesanan', page: 'track', isActive: currentPage === 'track' },
    { label: 'Bantuan', page: 'help', isActive: currentPage === 'help' },
  ];

  const handleLinkClick = (page: RoutePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full overflow-x-clip">
      <div className="w-full bg-white/95 backdrop-blur-md border-b border-[#ebd5dd]">
        <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-16">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer min-w-0"
          >
            <BrandLogo size={42} />
            <div className="flex flex-col min-w-0">
              <span className="font-display text-[19px] sm:text-[20px] font-bold tracking-[0.06em] text-[#5e0f30] leading-tight truncate">
                BLOOMIFY
              </span>
              <span className="text-[10.5px] sm:text-[11px] font-medium text-[#6a4754] leading-tight tracking-[0.01em] truncate">
                Interactive Custom Bouquet Builder
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Navigasi Utama">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                className={`relative py-1 text-[14px] transition-colors cursor-pointer ${
                  item.isActive
                    ? 'font-semibold text-[#5e0f30]'
                    : 'font-medium text-[#2d1a21] hover:text-[#5e0f30]'
                }`}
              >
                {item.label}
                {item.isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 mx-auto h-[2.5px] w-6 rounded-full bg-[#5e0f30]" />
                )}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartBuilder();
              }}
              className="flex items-center gap-2 rounded-[10px] bg-[#5e0f30] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#450b23] transition-colors shadow-sm cursor-pointer"
            >
              Mulai Rakit
              {totalStems > 0 && currentPage !== 'builder' && (
                <span className="rounded-full bg-[#f6b3c8] px-1.5 py-0.5 text-[10px] font-bold text-[#5e0f30] leading-none">
                  {totalStems}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartBuilder();
              }}
              className="rounded-[10px] bg-[#5e0f30] px-3.5 py-2 text-[12px] font-semibold text-white"
            >
              Rakit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Buka menu navigasi"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ebd5dd] text-[#5e0f30] hover:bg-[#fde3ec]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer (M8) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#2d1a21]/45 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-[300px] max-w-[85vw] bg-white shadow-2xl flex flex-col animate-fade-up">
            <div className="flex items-center justify-between border-b border-[#ebd5dd] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <BrandLogo size={34} />
                <span className="font-display text-[17px] font-bold tracking-[0.06em] text-[#5e0f30]">
                  BLOOMIFY
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ebd5dd] text-[#6a4754]"
                aria-label="Tutup menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-col gap-1 p-4 flex-1">
              {[
                { label: 'Beranda', page: 'home' as RoutePage },
                { label: 'Rakit Buket', page: 'builder' as RoutePage },
                { label: 'Bandingkan Bunga', page: 'compare' as RoutePage },
                { label: 'Lacak Pesanan', page: 'track' as RoutePage },
                { label: 'Bantuan', page: 'help' as RoutePage },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.page)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-[14px] font-medium transition-colors ${
                    currentPage === item.page
                      ? 'bg-[#fde3ec] text-[#5e0f30] font-semibold'
                      : 'text-[#2d1a21] hover:bg-[#fff7f8]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="border-t border-[#ebd5dd] p-4 space-y-2.5 bg-[#fff7f8]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onStartBuilder();
                }}
                className="w-full rounded-[10px] bg-[#5e0f30] py-3 text-[14px] font-semibold text-white"
              >
                Mulai Rakit Buket →
              </button>
              <p className="text-center text-[11px] text-[#6a4754]">
                Same-Day Surabaya • WA 0812-3456-7890
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

interface StepProgressProps {
  activeStep: 1 | 2 | 3;
  onStepClick?: (step: 1 | 2 | 3) => void;
}

export const StepProgress: React.FC<StepProgressProps> = ({ activeStep, onStepClick }) => {
  const steps: { num: 1 | 2 | 3; label: string }[] = [
    { num: 1, label: 'Pilih Bunga' },
    { num: 2, label: 'Kartu Ucapan' },
    { num: 3, label: 'Checkout' },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
      {steps.map((step, idx) => {
        const isCurrent = step.num === activeStep;
        const isDone = step.num < activeStep;
        return (
          <React.Fragment key={step.num}>
            <button
              type="button"
              onClick={() => onStepClick?.(step.num)}
              className={`flex items-center gap-2 transition-opacity ${
                onStepClick ? 'cursor-pointer hover:opacity-85' : 'cursor-default'
              }`}
            >
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-bold transition-colors ${
                  isCurrent || isDone
                    ? 'bg-[#5e0f30] text-white'
                    : 'bg-[#f5e6ec] text-[#6a4754]'
                }`}
              >
                {step.num}
              </span>
              <span
                className={`text-[13px] whitespace-nowrap ${isCurrent ? '' : 'hidden sm:inline'} ${
                  isCurrent
                    ? 'font-semibold text-[#5e0f30]'
                    : isDone
                    ? 'font-medium text-[#5e0f30]'
                    : 'font-medium text-[#9e8b92]'
                }`}
              >
                {step.label}
              </span>
            </button>
            {idx < steps.length - 1 && (
              <span
                className={`h-[1.5px] w-6 sm:w-10 rounded-full transition-colors ${
                  step.num < activeStep ? 'bg-[#5e0f30]' : 'bg-[#ebd5dd]'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

interface FooterProps {
  onNavigate: (page: RoutePage, sectionId?: string) => void;
  onShowToast: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onShowToast }) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      onShowToast('Masukkan alamat email yang valid terlebih dahulu.');
      return;
    }
    setEmail('');
    onShowToast('Terima kasih! Promo & inspirasi buket akan kami kirim ke emailmu.');
  };

  return (
    <footer className="w-full overflow-x-clip bg-[#450b23] text-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-16 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4 min-w-0">
            <div className="flex flex-col gap-3">
              <BrandLogo size={46} inverted />
              <span className="font-display text-[20px] font-bold tracking-[0.06em]">
                BLOOMIFY
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-white/75 max-w-[260px]">
              Tempat merangkai buket sesuai selera dan budgetmu, dengan harga yang selalu
              jelas untuk setiap momen berharga.
            </p>
            <p className="flex items-center gap-2 text-[12px] text-white/75">
              <MapPin className="h-3.5 w-3.5 text-[#f6b3c8] shrink-0" />
              Surabaya • WA: 0812-3456-7890
            </p>
            <div className="flex items-center gap-4 text-[12px] text-white/75">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#f6b3c8]">
                <Instagram className="h-3.5 w-3.5" /> Instagram
              </a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="hover:text-[#f6b3c8]">
                TikTok
              </a>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#f6b3c8]">
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
            </div>
          </div>

          {/* Layanan Utama */}
          <div>
            <h4 className="font-sans text-[14px] font-semibold text-white mb-4">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5 text-[13px] text-white/75">
              {[
                { label: 'Custom Bouquet Builder', page: 'builder' as RoutePage },
                {
                  label: 'Template Siap Modifikasi',
                  page: 'home' as RoutePage,
                  sectionId: 'template-section',
                },
                { label: 'Bandingkan Bunga', page: 'compare' as RoutePage },
                { label: 'Custom Greeting Card', page: 'card' as RoutePage },
                { label: 'Lacak Pesanan', page: 'track' as RoutePage },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page, link.sectionId)}
                    className="hover:text-[#f6b3c8] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Informasi & Bantuan */}
          <div>
            <h4 className="font-sans text-[14px] font-semibold text-white mb-4">
              Informasi & Bantuan
            </h4>
            <ul className="space-y-2.5 text-[13px] text-white/75">
              {[
                { label: 'Cara Memesan', page: 'help' as RoutePage },
                { label: 'Panduan Budget', page: 'help' as RoutePage },
                { label: 'FAQ & Pengiriman', page: 'help' as RoutePage },
                { label: 'Syarat & Ketentuan', page: 'help' as RoutePage },
                { label: 'Hubungi Admin', page: 'help' as RoutePage },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="hover:text-[#f6b3c8] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Promo & Inspirasi */}
          <div>
            <h4 className="font-sans text-[14px] font-semibold text-white mb-4">
              Promo & Inspirasi
            </h4>
            <p className="text-[13px] leading-relaxed text-white/75 mb-4">
              Dapatkan ide rangkaian terbaru dan kabar promo wisuda lewat email.
            </p>
            <form onSubmit={handleSubscribe} className="flex rounded-[10px] overflow-hidden bg-white p-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email Anda..."
                className="flex-1 min-w-0 px-3 py-2 text-[13px] text-[#2d1a21] placeholder:text-[#9e8b92] outline-none"
              />
              <button
                type="submit"
                className="flex items-center gap-1.5 rounded-[8px] bg-[#fde3ec] px-3.5 py-2 text-[12px] font-semibold text-[#5e0f30] hover:bg-[#f6b3c8] transition-colors shrink-0 cursor-pointer"
              >
                Kirim
                <Send className="h-3 w-3" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/15 pt-6 text-[12px] text-white/60">
          <span>© 2026 BLOOMIFY. Semua hak dilindungi.</span>
          <span>Interactive Custom Bouquet Builder • Surabaya</span>
        </div>
      </div>
    </footer>
  );
};

export const Toast: React.FC<{ message: string | null; onClose: () => void }> = ({
  message,
  onClose,
}) => {
  if (!message) return null;
  return (
    <div className="fixed right-4 top-20 sm:right-6 sm:top-6 z-[100] max-w-[calc(100vw-2rem)] animate-toast-in">
      <div className="flex items-center gap-2.5 rounded-xl bg-[#1e7e34] px-4 py-3 text-[13px] font-semibold text-white shadow-xl">
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
          <Check className="h-3.5 w-3.5" />
        </span>
        <span>{message}</span>
        <button
          type="button"
          onClick={onClose}
          className="ml-1 rounded-md p-0.5 hover:bg-white/15 transition-colors cursor-pointer"
          aria-label="Tutup notifikasi"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
