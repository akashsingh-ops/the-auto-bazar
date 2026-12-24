/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ClipboardList, ArrowRight } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { CataloguePage } from './pages/CataloguePage';
import { ProductPage } from './pages/ProductPage';
import {
  CheckoutPage,
  EnquiryListPage,
  LoginPage,
  MyEnquiriesPage,
  SuccessPage,
} from './pages/EnquiryFlowPages';
import { InfoPages } from './pages/InfoPages';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { INITIAL_PAST_ENQUIRIES, PARTS } from './data/catalogue';
import {
  formatPrimaryCarFit,
  generateEnquiryNumber,
  safeReadStorage,
  safeWriteStorage,
} from './utils/format';
import {
  EnquiryStatus,
  type CatalogueFilters,
  type EnquiryLineItem,
  type PageRoute,
  type PartItem,
  type PartVariant,
  type SelectedCar,
  type SubmittedEnquiry,
  type UserProfile,
} from './types';

const DEFAULT_FILTERS: CatalogueFilters = {
  query: '',
  brand: '',
  model: '',
  year: '',
  category: '',
  partType: '',
  condition: '',
  sort: 'latest',
};

const STORAGE_CAR = 'tab_selected_car';
const STORAGE_LIST = 'tab_enquiry_list';
const STORAGE_USER = 'tab_user';
const STORAGE_ENQUIRIES = 'tab_submitted_enquiries';

function getLineKey(line: EnquiryLineItem): string {
  return `${line.partId}::${line.variantId ?? 'base'}`;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activePartId, setActivePartId] = useState<string>(PARTS[0].id);
  const [filters, setFilters] = useState<CatalogueFilters>(DEFAULT_FILTERS);
  const [simulatedCatalogueState, setSimulatedCatalogueState] = useState<'normal' | 'loading' | 'error'>('normal');
  const [afterLoginRoute, setAfterLoginRoute] = useState<PageRoute>('checkout');
  const [latestSubmitted, setLatestSubmitted] = useState<SubmittedEnquiry | null>(null);
  const [removedBackup, setRemovedBackup] = useState<EnquiryLineItem | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    actionLabel?: string;
    onAction?: () => void;
  } | null>(null);

  const [selectedCar, setSelectedCar] = useState<SelectedCar | null>(() =>
    safeReadStorage<SelectedCar | null>(STORAGE_CAR, null)
  );
  const [enquiryList, setEnquiryList] = useState<EnquiryLineItem[]>(() =>
    safeReadStorage<EnquiryLineItem[]>(STORAGE_LIST, [])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    safeReadStorage<UserProfile | null>(STORAGE_USER, null)
  );
  const [submittedEnquiries, setSubmittedEnquiries] = useState<SubmittedEnquiry[]>(() =>
    safeReadStorage<SubmittedEnquiry[]>(STORAGE_ENQUIRIES, INITIAL_PAST_ENQUIRIES)
  );

  useEffect(() => safeWriteStorage(STORAGE_CAR, selectedCar), [selectedCar]);
  useEffect(() => safeWriteStorage(STORAGE_LIST, enquiryList), [enquiryList]);
  useEffect(() => safeWriteStorage(STORAGE_USER, user), [user]);
  useEffect(() => safeWriteStorage(STORAGE_ENQUIRIES, submittedEnquiries), [submittedEnquiries]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route, activePartId]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
      setRemovedBackup(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const enquiryCount = enquiryList.reduce((sum, item) => sum + item.quantity, 0);
  const activePart = PARTS.find((p) => p.id === activePartId) ?? PARTS[0];

  const showToast = (message: string, actionLabel?: string, onAction?: () => void) => {
    setToast({ message, actionLabel, onAction });
  };

  const navigate = (nextRoute: PageRoute) => {
    setSimulatedCatalogueState('normal');
    if (nextRoute === 'my-enquiries' && !user) {
      setAfterLoginRoute('my-enquiries');
      setRoute('login');
      return;
    }
    setRoute(nextRoute);
  };

  const handleAddToEnquiry = (part: PartItem, quantity = 1, variant?: PartVariant) => {
    const chosenVariant = variant ?? part.variants?.[0];
    const lineItem: EnquiryLineItem = {
      partId: part.id,
      quantity,
      variantId: chosenVariant?.id,
      variantLabel: chosenVariant?.label,
      unitPrice: chosenVariant?.price ?? part.price,
      sku: chosenVariant ? `${part.sku}${chosenVariant.skuSuffix}` : part.sku,
    };
    const key = getLineKey(lineItem);

    setEnquiryList((prev) => {
      const existing = prev.find((i) => getLineKey(i) === key);
      if (existing) {
        return prev.map((i) =>
          getLineKey(i) === key ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i
        );
      }
      return [...prev, lineItem];
    });
    showToast(
      `Added to My List`,
      'View list',
      () => setRoute('enquiry')
    );
  };

  const handleUpdateQty = (lineKey: string, quantity: number) => {
    setEnquiryList((prev) =>
      prev.map((i) => (getLineKey(i) === lineKey ? { ...i, quantity } : i))
    );
  };

  const handleRemoveItem = (line: EnquiryLineItem) => {
    const key = getLineKey(line);
    setRemovedBackup(line);
    setEnquiryList((prev) => prev.filter((i) => getLineKey(i) !== key));
    showToast('Removed from My List', 'Undo', () => {
      setEnquiryList((prev) => {
        if (prev.some((i) => getLineKey(i) === key)) return prev;
        return [line, ...prev];
      });
      setRemovedBackup(null);
      setToast(null);
    });
  };

  const handleFindCarParts = (car: SelectedCar) => {
    if (car.brand || car.model || car.year) {
      setSelectedCar(car);
    }
    setFilters({
      ...DEFAULT_FILTERS,
      brand: car.brand,
      model: car.model,
      year: car.year,
    });
    setSimulatedCatalogueState('normal');
    setRoute(car.model ? 'car' : 'catalogue');
  };

  const handleOpenCarPage = (brand: string, model: string) => {
    setSelectedCar({ brand, model, year: '' });
    setFilters({
      ...DEFAULT_FILTERS,
      brand,
      model,
    });
    setSimulatedCatalogueState('normal');
    setRoute('car');
  };

  const handleSelectCategory = (category: string) => {
    setFilters({
      ...DEFAULT_FILTERS,
      category,
    });
    setSimulatedCatalogueState('normal');
    setRoute('catalogue');
  };

  const handleSearchSubmit = (query: string) => {
    setFilters({
      ...DEFAULT_FILTERS,
      query,
    });
    setSimulatedCatalogueState('normal');
    setRoute('catalogue');
  };

  const handleOpenPart = (partId: string) => {
    setActivePartId(partId);
    setRoute('product');
  };

  const handleProceedFromEnquiry = () => {
    if (!user) {
      setAfterLoginRoute('checkout');
      setRoute('login');
      return;
    }
    setRoute('checkout');
  };

  const handleLoginSuccess = (profile: UserProfile) => {
    setUser(profile);
    showToast(`Signed in as ${profile.name}`);
    setRoute(afterLoginRoute);
  };

  const handleSubmitEnquiry = (payload: {
    customerName: string;
    phone: string;
    carBrand: string;
    carModel: string;
    carYear: string;
    message: string;
  }) => {
    const items = enquiryList
      .map((line) => {
        const part = PARTS.find((p) => p.id === line.partId);
        if (!part) return null;
        return {
          partId: part.id,
          name: line.variantLabel ? `${part.name} (${line.variantLabel})` : part.name,
          sku: line.sku ?? part.sku,
          price: line.unitPrice ?? part.price,
          quantity: line.quantity,
          fitLabel: formatPrimaryCarFit(part),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const estimatedTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const created: SubmittedEnquiry = {
      number: generateEnquiryNumber(),
      date: new Date().toISOString().slice(0, 10),
      status: EnquiryStatus.New,
      ...payload,
      items,
      estimatedTotal,
    };

    setSubmittedEnquiries((prev) => [created, ...prev]);
    setLatestSubmitted(created);
    setEnquiryList([]);
    setSelectedCar({
      brand: payload.carBrand,
      model: payload.carModel,
      year: payload.carYear,
    });
    setRoute('success');
  };

  const handleReorder = (enquiry: SubmittedEnquiry) => {
    const restored: EnquiryLineItem[] = [];
    for (const item of enquiry.items) {
      const part = PARTS.find((p) => p.id === item.partId);
      if (!part) continue;
      const matchingVariant = part.variants?.find(
        (v) => `${part.sku}${v.skuSuffix}` === item.sku
      );
      restored.push({
        partId: part.id,
        quantity: item.quantity,
        variantId: matchingVariant?.id,
        variantLabel: matchingVariant?.label,
        unitPrice: item.price,
        sku: item.sku,
      });
    }
    if (restored.length === 0) return;

    setEnquiryList((prev) => {
      const next = [...prev];
      for (const incoming of restored) {
        const key = getLineKey(incoming);
        const idx = next.findIndex((x) => getLineKey(x) === key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + incoming.quantity) };
        } else {
          next.push(incoming);
        }
      }
      return next;
    });
    showToast(`Added items from ${enquiry.number} to My List`);
    setRoute('enquiry');
  };

  const showFloatingEnquiryBar =
    enquiryCount > 0 && (route === 'home' || route === 'catalogue' || route === 'car');

  // Keep reference clean for lint
  void removedBackup;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-navy-brand">
      <Header
        route={route}
        enquiryCount={enquiryCount}
        selectedCar={selectedCar}
        user={user}
        onNavigate={navigate}
        onClearCar={() => setSelectedCar(null)}
        onLogout={() => {
          setUser(null);
          showToast('Signed out');
          if (route === 'my-enquiries' || route === 'checkout') {
            setRoute('home');
          }
        }}
      />

      <main className={`flex-1 ${showFloatingEnquiryBar ? 'pb-20 md:pb-0' : ''}`}>
        {route === 'home' && (
          <HomePage
            selectedCar={selectedCar}
            searchQuery={filters.query}
            onSearchChange={(q) => setFilters((prev) => ({ ...prev, query: q }))}
            onSearchSubmit={handleSearchSubmit}
            onFindCarParts={handleFindCarParts}
            onSelectCategory={handleSelectCategory}
            onOpenCarPage={handleOpenCarPage}
            onOpenPart={handleOpenPart}
            onQuickAdd={(p) => handleAddToEnquiry(p, 1)}
            onViewAllCatalogue={() => {
              setFilters(DEFAULT_FILTERS);
              setRoute('catalogue');
            }}
          />
        )}

        {(route === 'catalogue' || route === 'car') && (
          <CataloguePage
            isCarPage={route === 'car'}
            filters={filters}
            onUpdateFilters={(next) => setFilters((prev) => ({ ...prev, ...next }))}
            onResetFilters={() => {
              setFilters(DEFAULT_FILTERS);
              setRoute('catalogue');
            }}
            onOpenPart={handleOpenPart}
            onQuickAdd={(p) => handleAddToEnquiry(p, 1)}
            onOpenCarPage={handleOpenCarPage}
            onGoHome={() => setRoute('home')}
            simulatedState={simulatedCatalogueState}
            onRetry={() => setSimulatedCatalogueState('normal')}
          />
        )}

        {route === 'product' && (
          <ProductPage
            part={activePart}
            onAddToEnquiry={handleAddToEnquiry}
            onOpenPart={handleOpenPart}
            onOpenCarPage={handleOpenCarPage}
            onBackToCatalogue={() => setRoute(filters.model ? 'car' : 'catalogue')}
            onGoHome={() => setRoute('home')}
          />
        )}

        {route === 'enquiry' && (
          <EnquiryListPage
            items={enquiryList}
            onUpdateQty={handleUpdateQty}
            onRemove={handleRemoveItem}
            onOpenPart={handleOpenPart}
            onContinue={handleProceedFromEnquiry}
            onBrowseCatalogue={() => {
              setFilters(DEFAULT_FILTERS);
              setRoute('catalogue');
            }}
          />
        )}

        {route === 'login' && (
          <LoginPage
            onSuccess={handleLoginSuccess}
            onBack={() => setRoute(afterLoginRoute === 'checkout' ? 'enquiry' : 'home')}
            contextNote={
              afterLoginRoute === 'my-enquiries'
                ? 'Sign in to see your past requests.'
                : 'Sign in to send your list. Your saved items stay safe.'
            }
          />
        )}

        {route === 'checkout' && user && (
          <CheckoutPage
            user={user}
            items={enquiryList}
            selectedCar={selectedCar}
            onSubmit={handleSubmitEnquiry}
            onBack={() => setRoute('enquiry')}
          />
        )}

        {route === 'success' && latestSubmitted && (
          <SuccessPage
            enquiry={latestSubmitted}
            onViewMyEnquiries={() => setRoute('my-enquiries')}
            onBackHome={() => setRoute('home')}
          />
        )}

        {route === 'my-enquiries' && user && (
          <MyEnquiriesPage
            user={user}
            enquiries={submittedEnquiries}
            onLogout={() => {
              setUser(null);
              showToast('Signed out');
              setRoute('home');
            }}
            onBrowseCatalogue={() => {
              setFilters(DEFAULT_FILTERS);
              setRoute('catalogue');
            }}
            onReorder={handleReorder}
          />
        )}

        {(route === 'about' ||
          route === 'contact' ||
          route === 'returns' ||
          route === 'privacy' ||
          route === 'terms') && <InfoPages page={route} />}

        {route === 'design-system' && (
          <DesignSystemPage
            onOpenPart={handleOpenPart}
            onQuickAdd={(p) => handleAddToEnquiry(p, 1)}
            onPreviewCatalogueState={(state) => {
              setSimulatedCatalogueState(state);
              setRoute('catalogue');
            }}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Sticky mobile "View enquiry list (N)" bar */}
      {showFloatingEnquiryBar && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-line px-4 py-2.5">
          <button
            type="button"
            onClick={() => setRoute('enquiry')}
            className="w-full min-h-[46px] px-5 rounded-xl bg-red-dark hover:bg-red-hover text-white text-sm font-bold flex items-center justify-between cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              View list ({enquiryCount})
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <Toast
        message={toast?.message ?? null}
        actionLabel={toast?.actionLabel}
        onAction={() => {
          toast?.onAction?.();
        }}
        onDismiss={() => {
          setToast(null);
          setRemovedBackup(null);
        }}
      />
    </div>
  );
}
