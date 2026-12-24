import { useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  X,
  ChevronRight,
  RotateCcw,
  WifiOff,
  SearchX,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { ProductCard } from '../components/ProductCard';
import { BottomSheet } from '../components/BottomSheet';
import { ProductSkeletonGrid } from '../components/Skeletons';
import { CAR_CATALOGUE, PARTS } from '../data/catalogue';
import { getDiscountPercent, WHATSAPP_NUMBER } from '../utils/format';
import { matchesSearchQuery } from '../utils/search';
import type { CatalogueFilters, PartItem } from '../types';

interface CataloguePageProps {
  isCarPage: boolean;
  filters: CatalogueFilters;
  onUpdateFilters: (next: Partial<CatalogueFilters>) => void;
  onResetFilters: () => void;
  onOpenPart: (partId: string) => void;
  onQuickAdd: (part: PartItem) => void;
  onOpenCarPage: (brand: string, model: string) => void;
  onGoHome: () => void;
  simulatedState?: 'normal' | 'loading' | 'error';
  onRetry?: () => void;
}

function matchesFilters(
  part: PartItem,
  filters: CatalogueFilters,
  ignore?: keyof CatalogueFilters
): boolean {
  const q = filters.query.trim().toLowerCase();
  if (ignore !== 'query' && q && !matchesSearchQuery(part, q)) {
    return false;
  }
  if (ignore !== 'brand' && filters.brand && !part.fitment.some((f) => f.brand === filters.brand)) {
    return false;
  }
  if (ignore !== 'model' && filters.model && !part.fitment.some((f) => f.model === filters.model)) {
    return false;
  }
  if (ignore !== 'year' && filters.year) {
    const y = Number(filters.year);
    if (!part.fitment.some((f) => y >= f.yearFrom && y <= f.yearTo)) return false;
  }
  if (ignore !== 'category' && filters.category && part.category !== filters.category) return false;
  if (ignore !== 'partType' && filters.partType && part.partType !== filters.partType) return false;
  if (ignore !== 'condition' && filters.condition && part.conditionType !== filters.condition) {
    return false;
  }
  return true;
}

export function CataloguePage({
  isCarPage,
  filters,
  onUpdateFilters,
  onResetFilters,
  onOpenPart,
  onQuickAdd,
  onOpenCarPage,
  onGoHome,
  simulatedState = 'normal',
  onRetry,
}: CataloguePageProps) {
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const carMeta = useMemo(
    () =>
      CAR_CATALOGUE.find(
        (c) =>
          c.model.toLowerCase() === filters.model.toLowerCase() &&
          (!filters.brand || c.brand.toLowerCase() === filters.brand.toLowerCase())
      ),
    [filters.brand, filters.model]
  );

  // Only show filter options that actually return results (per UI/UX brief)
  const availableBrands = useMemo(() => {
    const set = new Set<string>();
    PARTS.filter((p) => matchesFilters(p, filters, 'brand')).forEach((p) =>
      p.fitment.forEach((f) => set.add(f.brand))
    );
    return Array.from(set).sort();
  }, [filters]);

  const availableModels = useMemo(() => {
    const map = new Map<string, string>();
    PARTS.filter((p) => matchesFilters(p, filters, 'model')).forEach((p) =>
      p.fitment.forEach((f) => {
        if (!filters.brand || f.brand === filters.brand) {
          map.set(f.model, f.brand);
        }
      })
    );
    return Array.from(map.entries())
      .map(([model, brand]) => ({ model, brand }))
      .sort((a, b) => a.model.localeCompare(b.model));
  }, [filters]);

  const availableYears = useMemo(() => {
    const set = new Set<number>();
    PARTS.filter((p) => matchesFilters(p, filters, 'year')).forEach((p) =>
      p.fitment.forEach((f) => {
        if (filters.model && f.model !== filters.model) return;
        if (filters.brand && f.brand !== filters.brand) return;
        for (let y = f.yearFrom; y <= f.yearTo; y++) set.add(y);
      })
    );
    return Array.from(set).sort((a, b) => b - a);
  }, [filters]);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    PARTS.filter((p) => matchesFilters(p, filters, 'category')).forEach((p) => set.add(p.category));
    return Array.from(set).sort();
  }, [filters]);

  const availablePartTypes = useMemo(() => {
    const set = new Set<string>();
    PARTS.filter((p) => matchesFilters(p, filters, 'partType')).forEach((p) => set.add(p.partType));
    return Array.from(set).sort();
  }, [filters]);

  const availableConditions = useMemo(() => {
    const order = ['New', 'Used', 'Repaired'];
    const set = new Set<string>();
    PARTS.filter((p) => matchesFilters(p, filters, 'condition')).forEach((p) =>
      set.add(p.conditionType)
    );
    return order.filter((c) => set.has(c));
  }, [filters]);

  const filteredParts = useMemo(() => {
    const sorted = PARTS.filter((part) => matchesFilters(part, filters));
    if (filters.sort === 'price_asc') sorted.sort((a, b) => a.price - b.price);
    if (filters.sort === 'price_desc') sorted.sort((a, b) => b.price - a.price);
    if (filters.sort === 'discount_desc') {
      sorted.sort((a, b) => getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp));
    }
    if (filters.sort === 'latest') sorted.sort((a, b) => b.addedAt.localeCompare(a.addedAt));
    return sorted;
  }, [filters]);

  const activeChips = useMemo(() => {
    const chips: { key: keyof CatalogueFilters; label: string }[] = [];
    if (filters.query.trim()) chips.push({ key: 'query', label: `“${filters.query.trim()}”` });
    if (filters.brand) chips.push({ key: 'brand', label: filters.brand });
    if (filters.model) chips.push({ key: 'model', label: filters.model });
    if (filters.year) chips.push({ key: 'year', label: filters.year });
    if (filters.category) chips.push({ key: 'category', label: filters.category });
    if (filters.partType) chips.push({ key: 'partType', label: filters.partType });
    if (filters.condition) chips.push({ key: 'condition', label: filters.condition });
    return chips;
  }, [filters]);

  const filterForm = (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-semibold text-ink-muted mb-1.5">Brand</label>
        <select
          value={filters.brand}
          onChange={(e) => onUpdateFilters({ brand: e.target.value, model: '', year: '' })}
          className="w-full min-h-[44px] px-3 rounded-xl border border-line bg-canvas text-sm text-navy-brand focus:border-teal-brand focus:bg-white cursor-pointer"
        >
          <option value="">All brands</option>
          {availableBrands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-muted mb-1.5">Model</label>
        <select
          value={filters.model}
          onChange={(e) => {
            const chosen = e.target.value;
            const match = availableModels.find((m) => m.model === chosen);
            onUpdateFilters({
              model: chosen,
              brand: match ? match.brand : filters.brand,
              year: '',
            });
          }}
          className="w-full min-h-[44px] px-3 rounded-xl border border-line bg-canvas text-sm text-navy-brand focus:border-teal-brand focus:bg-white cursor-pointer"
        >
          <option value="">All models</option>
          {availableModels.map((m) => (
            <option key={`${m.brand}-${m.model}`} value={m.model}>{m.model}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-ink-muted mb-1.5">Year</label>
        <select
          value={filters.year}
          onChange={(e) => onUpdateFilters({ year: e.target.value })}
          className="w-full min-h-[44px] px-3 rounded-xl border border-line bg-canvas text-sm text-navy-brand focus:border-teal-brand focus:bg-white cursor-pointer"
        >
          <option value="">Any year</option>
          {availableYears.map((y) => (
            <option key={y} value={String(y)}>{y}</option>
          ))}
        </select>
      </div>

      <div>
        <div className="text-xs font-semibold text-ink-muted mb-2">Category</div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onUpdateFilters({ category: '' })}
            className={`w-full min-h-[40px] px-3 rounded-xl text-left text-sm transition-colors cursor-pointer ${
              !filters.category
                ? 'bg-teal-tint text-teal-dark font-semibold'
                : 'text-ink-muted hover:bg-canvas hover:text-navy-brand'
            }`}
          >
            All categories
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onUpdateFilters({ category: cat })}
              className={`w-full min-h-[40px] px-3 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                filters.category === cat
                  ? 'bg-teal-tint text-teal-dark font-semibold'
                  : 'text-ink-muted hover:bg-canvas hover:text-navy-brand'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-ink-muted mb-2">Condition</div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onUpdateFilters({ condition: '' })}
            className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              !filters.condition
                ? 'bg-teal-tint text-teal-dark'
                : 'bg-canvas text-ink-muted hover:text-navy-brand'
            }`}
          >
            All
          </button>
          {availableConditions.map((cond) => (
            <button
              key={cond}
              type="button"
              onClick={() => onUpdateFilters({ condition: cond })}
              className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                filters.condition === cond
                  ? 'bg-teal-tint text-teal-dark'
                  : 'bg-canvas text-ink-muted hover:text-navy-brand'
              }`}
            >
              {cond}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-ink-muted mb-2">Part type</div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onUpdateFilters({ partType: '' })}
            className={`w-full min-h-[40px] px-3 rounded-xl text-left text-sm transition-colors cursor-pointer ${
              !filters.partType
                ? 'bg-teal-tint text-teal-dark font-semibold'
                : 'text-ink-muted hover:bg-canvas hover:text-navy-brand'
            }`}
          >
            All part types
          </button>
          {availablePartTypes.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onUpdateFilters({ partType: type })}
              className={`w-full min-h-[40px] px-3 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                filters.partType === type
                  ? 'bg-teal-tint text-teal-dark font-semibold'
                  : 'text-ink-muted hover:bg-canvas hover:text-navy-brand'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const pageTitle = isCarPage && filters.model
    ? `${filters.brand ? `${filters.brand} ` : ''}${filters.model}${filters.year ? ` ${filters.year}` : ''}`
    : 'All Parts';

  const askQueryText = encodeURIComponent(
    `Hello The Auto Bazaar, I am looking for: ${[filters.brand, filters.model, filters.year, filters.query || filters.category]
      .filter(Boolean)
      .join(' ') || 'a car part'}. Please check availability.`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 md:pt-8 pb-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-ink-subtle mb-4">
        <button type="button" onClick={onGoHome} className="hover:text-teal-dark min-h-[32px] cursor-pointer">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5" />
        {isCarPage && filters.model ? (
          <>
            <button
              type="button"
              onClick={() => onUpdateFilters({ brand: '', model: '', year: '' })}
              className="hover:text-teal-dark min-h-[32px] cursor-pointer"
            >
              All Parts
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-navy-brand font-medium">{filters.model}</span>
          </>
        ) : (
          <span className="text-navy-brand font-medium">All Parts</span>
        )}
      </nav>

      {/* Mobile back button */}
      <button
        type="button"
        onClick={onGoHome}
        className="sm:hidden min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark mb-1 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Home
      </button>

      {/* Title & Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="text-[26px] md:text-[34px] font-bold text-navy-brand tracking-tight">
              {pageTitle}
            </h1>
            {(filters.model || filters.brand) && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-semibold text-teal-dark hover:text-teal-hover cursor-pointer"
              >
                Change car
              </button>
            )}
          </div>
          <p className="text-sm md:text-[15px] text-ink-muted mt-1">
            {isCarPage && carMeta
              ? `Matching parts for ${carMeta.brand} ${carMeta.model} (${carMeta.yearsLabel}).`
              : 'Only options with matching parts are shown in filters.'}
          </p>
        </div>

        <div className="w-full lg:max-w-md">
          <SearchBar
            value={filters.query}
            onChange={(q) => onUpdateFilters({ query: q })}
            onSubmit={(q) => onUpdateFilters({ query: q })}
            onSelectPart={onOpenPart}
            onSelectCar={onOpenCarPage}
            onSelectCategory={(cat) => onUpdateFilters({ category: cat })}
            placeholder="Search headlight, back light, mirror..."
          />
        </div>
      </div>

      {/* Main layout: sidebar on desktop, bottom sheet on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-navy-brand">Filters</h2>
            {activeChips.length > 0 && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-semibold text-teal-dark hover:text-teal-hover cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>
          {filterForm}
        </aside>

        <div className="lg:col-span-9 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setFilterSheetOpen(true)}
                className="lg:hidden min-h-[44px] px-4 rounded-xl bg-white border border-line text-sm font-semibold text-navy-brand inline-flex items-center gap-2 shadow-[var(--shadow-card)] cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-teal-dark" />
                Filter
                {activeChips.length > 0 && (
                  <span className="tabular-nums text-teal-dark">({activeChips.length})</span>
                )}
              </button>
              <span className="text-sm text-ink-muted tabular-nums">
                <strong className="text-navy-brand">{filteredParts.length}</strong>{' '}
                {filteredParts.length === 1 ? 'part' : 'parts'}
              </span>
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-ink-muted">
              <span className="hidden sm:inline">Sort:</span>
              <select
                value={filters.sort}
                onChange={(e) =>
                  onUpdateFilters({
                    sort: e.target.value as CatalogueFilters['sort'],
                  })
                }
                aria-label="Sort parts"
                className="min-h-[44px] px-3 rounded-xl bg-white border border-line text-sm font-medium text-navy-brand focus:border-teal-brand cursor-pointer"
              >
                <option value="latest">Latest first</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
                <option value="discount_desc">Highest discount</option>
              </select>
            </label>
          </div>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => {
                    if (chip.key === 'brand') {
                      onUpdateFilters({ brand: '', model: '', year: '' });
                    } else if (chip.key === 'model') {
                      onUpdateFilters({ model: '', year: '' });
                    } else {
                      onUpdateFilters({ [chip.key]: '' } as Partial<CatalogueFilters>);
                    }
                  }}
                  className="min-h-[38px] pl-3.5 pr-2.5 rounded-full bg-teal-tint text-teal-dark text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-teal-dark hover:text-white transition-colors cursor-pointer"
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              ))}
              <button
                type="button"
                onClick={onResetFilters}
                className="min-h-[38px] px-2.5 text-xs font-semibold text-ink-muted hover:text-navy-brand cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}

          {simulatedState === 'loading' ? (
            <ProductSkeletonGrid count={6} />
          ) : simulatedState === 'error' ? (
            <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-8 md:p-12 text-center">
              <WifiOff className="w-9 h-9 text-red-brand mx-auto mb-3" strokeWidth={1.7} />
              <h2 className="text-lg font-bold text-navy-brand">Unable to load parts</h2>
              <p className="text-sm text-ink-muted mt-1.5 max-w-md mx-auto">
                There was a connection hiccup while loading the catalogue. Check your internet and try again.
              </p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-5 min-h-[44px] px-6 rounded-xl bg-teal-dark hover:bg-teal-hover text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Retry
                </button>
              )}
            </div>
          ) : filteredParts.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-8 md:p-12 text-center">
              <SearchX className="w-9 h-9 text-ink-subtle mx-auto mb-3" strokeWidth={1.7} />
              <h2 className="text-lg font-bold text-navy-brand">Part nahi mila?</h2>
              <p className="text-sm text-ink-muted mt-1.5 max-w-md mx-auto">
                Clear filters to see all parts, or ask on WhatsApp with your car photo.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="min-h-[46px] px-6 rounded-xl bg-teal-dark hover:bg-teal-hover text-white text-sm font-semibold cursor-pointer"
                >
                  Clear filters
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${askQueryText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-6 rounded-xl border border-teal-dark text-teal-dark hover:bg-teal-tint text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-5">
              {filteredParts.map((part) => (
                <ProductCard
                  key={part.id}
                  part={part}
                  onOpen={onOpenPart}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomSheet
        open={filterSheetOpen}
        title="Filter parts"
        onClose={() => setFilterSheetOpen(false)}
        footer={
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                onResetFilters();
                setFilterSheetOpen(false);
              }}
              className="min-h-[48px] rounded-xl border border-line text-sm font-semibold text-navy-brand hover:bg-canvas cursor-pointer"
            >
              Clear filters
            </button>
            <button
              type="button"
              onClick={() => setFilterSheetOpen(false)}
              className="min-h-[48px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-sm font-semibold tabular-nums cursor-pointer"
            >
              Show {filteredParts.length} {filteredParts.length === 1 ? 'part' : 'parts'}
            </button>
          </div>
        }
      >
        {filterForm}
      </BottomSheet>
    </div>
  );
}
