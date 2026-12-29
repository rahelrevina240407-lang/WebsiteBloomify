import { useMemo, useState } from 'react';
import {
  FLOWERS,
  GREETING_SAMPLES,
  calculateBouquetTotals,
  detectBouquetSize,
  generateOrderId,
  getDeliveryDateOptions,
  getFlowerById,
} from './data/bloomifyData';
import type {
  BouquetSize,
  BouquetTemplate,
  BuilderTab,
  ColorTheme,
  ConfirmedOrder,
  GreetingCardState,
  Occasion,
  OrderCustomerState,
  RoutePage,
} from './types';
import { Footer, MainNavbar, Toast } from './components/Layout';
import { ShareModal, SuccessModal } from './components/Modals';
import { HomeView } from './views/HomeView';
import { BuilderView } from './views/BuilderView';
import { GreetingCardView } from './views/GreetingCardView';
import { CheckoutView } from './views/CheckoutView';
import { PaymentView } from './views/PaymentView';
import { CompareView } from './views/CompareView';
import { TrackOrderView } from './views/TrackOrderView';
import { HelpView } from './views/HelpView';

const DEFAULT_STEMS: Record<string, number> = {
  rose: 3,
  tulip: 2,
  babysbreath: 3,
};

const DEFAULT_CUSTOMER: OrderCustomerState = {
  senderName: 'Laura Anggraini',
  senderPhone: '0857-1234-5678',
  senderEmail: 'laura.anggraini@email.com',
  recipientName: 'Nadira Salsabila',
  recipientPhone: '0812-9876-5432',
  address: 'Jl. Raya Darmo No. 45, Wonokromo, Surabaya 60265',
  deliveryDateKey: 'today',
  deliveryTimeSlot: '15.00–17.00',
  paymentMethod: 'QRIS',
};

const DEFAULT_CARD: GreetingCardState = {
  to: 'Nadira Salsabila',
  from: 'Laura',
  message: GREETING_SAMPLES.Wisuda[0],
  paper: 'Classic Ivory',
  font: 'Serif',
};

/** Kurangi tangkai termahal satu per satu sampai total masuk budget */
function fitToBudget(stems: Record<string, number>, wrappingId: string, ribbonId: string, budget: number) {
  const working = { ...stems };
  let wrap = wrappingId;
  let current = calculateBouquetTotals(working, wrap, ribbonId);
  const sortedByPrice = [...FLOWERS].sort((a, b) => b.price - a.price);

  while (current.total > budget && current.totalStems > 1) {
    const priciest = sortedByPrice.find((f) => (working[f.id] ?? 0) > 0);
    if (!priciest) break;
    working[priciest.id] -= 1;
    if (working[priciest.id] === 0) delete working[priciest.id];
    current = calculateBouquetTotals(working, wrap, ribbonId);
  }

  // Masih lewat: pakai kertas Kraft Beige (termurah)
  if (current.total > budget) {
    wrap = 'kraft-beige';
    current = calculateBouquetTotals(working, wrap, ribbonId);
  }

  return { stems: working, wrappingId: wrap, totals: current };
}

export function App() {
  const [currentPage, setCurrentPage] = useState<RoutePage>('home');
  const [builderTab, setBuilderTab] = useState<BuilderTab>('flowers');

  // Bouquet customization state
  const [occasion, setOccasion] = useState<Occasion>('Wisuda');
  const [targetBudget, setTargetBudget] = useState<number>(0); // 0 = belum diisi
  // true setelah pengguna mengubah rangkaian sendiri, agar tidak ditimpa saat budget berubah
  const [isCustomized, setIsCustomized] = useState(false);
  const [stems, setStems] = useState<Record<string, number>>(DEFAULT_STEMS);
  const [wrappingId, setWrappingId] = useState<string>('linen-ivory');
  const [ribbonId, setRibbonId] = useState<string>('burgundy');
  const [selectedSize, setSelectedSize] = useState<BouquetSize>('Medium');

  // Compare state
  const [compareIds, setCompareIds] = useState<string[]>(['rose', 'peony']);

  // Card & checkout state
  const [card, setCard] = useState<GreetingCardState>(DEFAULT_CARD);
  const [customer, setCustomer] = useState<OrderCustomerState>(DEFAULT_CUSTOMER);
  const [draftOrderId, setDraftOrderId] = useState<string>('BLM-261219-0042');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);
  // Hanya terisi setelah pesanan benar-benar dibuat (COD dikonfirmasi atau pembayaran selesai)
  const [placedOrder, setPlacedOrder] = useState<ConfirmedOrder | null>(null);

  // Modals & toast
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [helpFocus, setHelpFocus] = useState<{ category: string; key: number } | null>(null);

  const totals = useMemo(
    () => calculateBouquetTotals(stems, wrappingId, ribbonId),
    [stems, wrappingId, ribbonId]
  );

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavigate = (page: RoutePage, sectionId?: string) => {
    if (page === 'help') {
      setHelpFocus(null);
    }
    setCurrentPage(page);
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      scrollTop();
    }
  };

  const applyStarterBouquet = (budget: number) => {
    const fit =
      budget > 0
        ? fitToBudget(DEFAULT_STEMS, 'linen-ivory', 'burgundy', budget)
        : { stems: DEFAULT_STEMS, wrappingId: 'linen-ivory', totals: calculateBouquetTotals(DEFAULT_STEMS, 'linen-ivory', 'burgundy') };
    setStems(fit.stems);
    setWrappingId(fit.wrappingId);
    setRibbonId('burgundy');
    setSelectedSize(detectBouquetSize(fit.totals.totalStems));
  };

  const handleBudgetChange = (budget: number) => {
    setTargetBudget(budget);
    if (!isCustomized) applyStarterBouquet(budget);
  };

  const handleStartBuilder = (startEmpty = false, initialTab: BuilderTab = 'flowers') => {
    if (startEmpty) {
      setStems({});
      setIsCustomized(true);
      setSelectedSize('Small');
      showToast('Mulai dari buket kosong. Pilih bunga favoritmu!');
    } else if (totals.totalStems === 0) {
      applyStarterBouquet(targetBudget);
      setIsCustomized(false);
    }
    setBuilderTab(initialTab);
    setCurrentPage('builder');
    scrollTop();
  };

  const handleApplyTemplate = (template: BouquetTemplate) => {
    setIsCustomized(true);
    setOccasion(template.occasion);
    setStems({ ...template.stems });
    setWrappingId(template.wrappingId);
    setRibbonId(template.ribbonId);
    setSelectedSize(template.size);
    setCard((prev) => ({
      ...prev,
      message: GREETING_SAMPLES[template.occasion][0],
    }));
    setBuilderTab('flowers');
    setCurrentPage('builder');
    scrollTop();
    showToast(`Template "${template.name}" siap dimodifikasi!`);
  };

  const handleUpdateStem = (flowerId: string, delta: number) => {
    const flower = getFlowerById(flowerId);
    if (!flower || flower.stock === 'Stok Habis') return;

    setIsCustomized(true);
    setStems((prev) => {
      const nextQty = Math.max(0, Math.min(20, (prev[flowerId] ?? 0) + delta));
      const next = { ...prev };
      if (nextQty === 0) delete next[flowerId];
      else next[flowerId] = nextQty;
      const count = Object.values(next).reduce((a, b) => a + b, 0);
      if (count > 0) setSelectedSize(detectBouquetSize(count));
      return next;
    });
  };

  const handleSelectSize = (size: BouquetSize) => {
    setSelectedSize(size);
  };

  const handleApplyTheme = (theme: ColorTheme) => {
    setIsCustomized(true);
    setStems({ ...theme.stems });
    setWrappingId(theme.wrappingId);
    setRibbonId(theme.ribbonId);
    const totalCount = Object.values(theme.stems).reduce((a, b) => a + b, 0);
    setSelectedSize(detectBouquetSize(totalCount));
    showToast(`${theme.name} berhasil diterapkan!`);
  };

  /** Smart Budget Guard auto-adjust: trims priciest stems first until within targetBudget */
  const handleAutoAdjustBudget = () => {
    const fit = fitToBudget(stems, wrappingId, ribbonId, targetBudget);
    setIsCustomized(true);
    setStems(fit.stems);
    setWrappingId(fit.wrappingId);
    setSelectedSize(detectBouquetSize(fit.totals.totalStems));

    showToast(
      fit.totals.total <= targetBudget
        ? 'Rangkaian otomatis disesuaikan agar kembali masuk budget!'
        : 'Budget sudah sangat ketat, coba naikkan target budget sedikit.'
    );
  };

  const handleToggleCompare = (flowerId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(flowerId)) return prev.filter((id) => id !== flowerId);
      if (prev.length >= 2) return [prev[1], flowerId];
      return [...prev, flowerId];
    });
  };

  const buildOrderObject = (orderId: string): ConfirmedOrder => {
    const dateOptions = getDeliveryDateOptions();
    const activeDate =
      dateOptions.find((d) => d.key === customer.deliveryDateKey) ?? dateOptions[0];
    const now = new Date();
    const createdStr = now.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

    return {
      orderId,
      createdAt: `${createdStr}, ${timeStr} WIB`,
      occasion,
      size: selectedSize,
      targetBudget,
      stems: { ...stems },
      wrappingId,
      ribbonId,
      card: { ...card },
      customer: { ...customer },
      total: totals.total,
      flowersSubtotal: totals.flowersSubtotal,
      wrappingPrice: totals.wrappingPrice,
      ribbonPrice: totals.ribbonPrice,
      totalStems: totals.totalStems,
      deliveryLabel: `${activeDate.fullLabel} • ${customer.deliveryTimeSlot} WIB`,
      statusStep: 1,
    };
  };

  const handleConfirmOrder = () => {
    const newId = generateOrderId();
    setDraftOrderId(newId);
    const order = buildOrderObject(newId);
    setConfirmedOrder(order);

    if (customer.paymentMethod === 'COD') {
      setPlacedOrder(order);
      setShowSuccessModal(true);
      showToast('Pesanan berhasil dikonfirmasi!');
    } else {
      setCurrentPage('payment');
      scrollTop();
    }
  };

  const handlePaymentComplete = () => {
    setPlacedOrder(confirmedOrder);
    setShowSuccessModal(true);
    showToast('Pesanan berhasil dikonfirmasi!');
  };

  const paymentOrder: ConfirmedOrder =
    confirmedOrder ?? buildOrderObject(draftOrderId);

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-[#fff7f8] text-[#2d1a21]">
      <MainNavbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onStartBuilder={() => handleStartBuilder(false, 'flowers')}
        totalStems={totals.totalStems}
      />

      <main className="flex-1 w-full min-w-0">
        {currentPage === 'home' && (
          <HomeView
            occasion={occasion}
            targetBudget={targetBudget}
            onOccasionChange={(o) => {
              setOccasion(o);
              setCard((prev) => ({ ...prev, message: GREETING_SAMPLES[o][0] }));
            }}
            onBudgetChange={handleBudgetChange}
            onStartBuilder={handleStartBuilder}
            onApplyTemplate={handleApplyTemplate}
          />
        )}

        {currentPage === 'builder' && (
          <BuilderView
            occasion={occasion}
            targetBudget={targetBudget}
            stems={stems}
            wrappingId={wrappingId}
            ribbonId={ribbonId}
            selectedSize={selectedSize}
            activeTab={builderTab}
            compareIds={compareIds}
            onTabChange={setBuilderTab}
            onUpdateStem={handleUpdateStem}
            onSelectWrapping={setWrappingId}
            onSelectRibbon={setRibbonId}
            onSelectSize={handleSelectSize}
            onApplyTheme={handleApplyTheme}
            onAutoAdjustBudget={handleAutoAdjustBudget}
            onToggleCompare={handleToggleCompare}
            onOpenCompare={() => {
              setCurrentPage('compare');
              scrollTop();
            }}
            onOpenHelp={() => handleNavigate('help')}
            onGoHome={() => handleNavigate('home')}
            onNextStep={() => {
              setCurrentPage('card');
              scrollTop();
            }}
          />
        )}

        {currentPage === 'card' && (
          <GreetingCardView
            occasion={occasion}
            selectedSize={selectedSize}
            stems={stems}
            wrappingId={wrappingId}
            ribbonId={ribbonId}
            card={card}
            onCardChange={(next) => setCard((prev) => ({ ...prev, ...next }))}
            onGoHome={() => handleNavigate('home')}
            onBack={() => handleNavigate('builder')}
            onNext={() => handleNavigate('checkout')}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutView
            draftOrderId={draftOrderId}
            occasion={occasion}
            selectedSize={selectedSize}
            targetBudget={targetBudget}
            stems={stems}
            wrappingId={wrappingId}
            ribbonId={ribbonId}
            card={card}
            customer={customer}
            onCustomerChange={(next) => setCustomer((prev) => ({ ...prev, ...next }))}
            onGoHome={() => handleNavigate('home')}
            onBackToBuilder={() => handleNavigate('builder')}
            onBackToCard={() => handleNavigate('card')}
            onOpenShare={() => setShowShareModal(true)}
            onOpenHelp={() => handleNavigate('help')}
            onConfirmOrder={handleConfirmOrder}
          />
        )}

        {currentPage === 'payment' && (
          <PaymentView
            order={paymentOrder}
            onGoHome={() => handleNavigate('home')}
            onChangeMethod={() => handleNavigate('checkout')}
            onPaid={handlePaymentComplete}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'compare' && (
          <CompareView
            compareIds={compareIds}
            onSetComparePair={(ids) => setCompareIds(ids)}
            onAddFlower={(flowerId) => {
              handleUpdateStem(flowerId, 1);
              const f = getFlowerById(flowerId);
              if (f) showToast(`+1 ${f.name} ditambahkan ke buketmu!`);
            }}
            onBackToBuilder={() => handleNavigate('builder')}
            onGoHome={() => handleNavigate('home')}
          />
        )}

        {currentPage === 'track' && (
          <TrackOrderView
            order={placedOrder}
            onStartBuilder={() => handleStartBuilder(false, 'flowers')}
            onGoHome={() => handleNavigate('home')}
            onOpenShare={() => setShowShareModal(true)}
            onOpenHelp={() => handleNavigate('help')}
            onShowToast={showToast}
          />
        )}

        {currentPage === 'help' && (
          <HelpView focusCategory={helpFocus?.category} focusKey={helpFocus?.key} />
        )}
      </main>

      {/* Hide big site footer on Builder where sticky price footer lives */}
      {currentPage !== 'builder' && (
        <Footer onNavigate={handleNavigate} onShowToast={showToast} />
      )}

      {/* Modals */}
      {showSuccessModal && confirmedOrder && (
        <SuccessModal
          order={confirmedOrder}
          onTrack={() => {
            setShowSuccessModal(false);
            setCurrentPage('track');
            scrollTop();
          }}
          onGoHome={() => {
            setShowSuccessModal(false);
            setCurrentPage('home');
            scrollTop();
          }}
        />
      )}

      {showShareModal && (
        <ShareModal
          orderId={confirmedOrder?.orderId ?? draftOrderId}
          occasion={occasion}
          size={selectedSize}
          stems={stems}
          wrappingId={wrappingId}
          ribbonId={ribbonId}
          card={card}
          onClose={() => setShowShareModal(false)}
          onShowToast={showToast}
        />
      )}

      <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
    </div>
  );
}

export default App;
