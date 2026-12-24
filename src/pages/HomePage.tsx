import { ArrowRight, MessageCircle, Search, ClipboardPlus, Phone } from 'lucide-react';
import { CarPicker } from '../components/CarPicker';
import { SearchBar } from '../components/SearchBar';
import { ProductCard } from '../components/ProductCard';
import { PartImage } from '../components/PartImage';
import { CAR_CATALOGUE, CATEGORY_ITEMS, IMG_HERO, PARTS } from '../data/catalogue';
import { DISPLAY_CITY, DISPLAY_PHONE, WHATSAPP_NUMBER } from '../utils/format';
import type { PartItem, SelectedCar } from '../types';

interface HomePageProps {
  selectedCar: SelectedCar | null;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  onFindCarParts: (car: SelectedCar) => void;
  onSelectCategory: (category: string) => void;
  onOpenCarPage: (brand: string, model: string) => void;
  onOpenPart: (partId: string) => void;
  onQuickAdd: (part: PartItem) => void;
  onViewAllCatalogue: () => void;
}

export function HomePage({
  selectedCar,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onFindCarParts,
  onSelectCategory,
  onOpenCarPage,
  onOpenPart,
  onQuickAdd,
  onViewAllCatalogue,
}: HomePageProps) {
  const latestParts = PARTS.filter((p) => p.isLatest).slice(0, 6);

  return (
    <div>
      {/* Hero: Car picker visible above the fold on 390px mobile */}
      <section className="relative bg-navy-brand overflow-hidden">
        <img
          src={IMG_HERO}
          alt="Genuine LED car headlights and lighting parts on a dark studio table"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071B3D] via-[#071B3D]/92 to-[#071B3D]/40"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-14 lg:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-2.5 md:space-y-4">
              <h1 className="text-[24px] leading-[1.15] sm:text-[32px] md:text-[44px] lg:text-[48px] font-bold text-white tracking-tight">
                Sasta Genuine Car Parts, Seedha Ghar Tak!
              </h1>
              <p className="text-[14px] md:text-[16px] leading-relaxed text-slate-200 max-w-xl">
                Find the right part, add it to your list, and send it on WhatsApp. No online payment.
              </p>

              <div className="hidden md:block pt-2 max-w-xl">
                <SearchBar
                  large
                  value={searchQuery}
                  onChange={onSearchChange}
                  onSubmit={onSearchSubmit}
                  onSelectPart={onOpenPart}
                  onSelectCar={onOpenCarPage}
                  onSelectCategory={onSelectCategory}
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6">
              <CarPicker
                initialCar={selectedCar}
                onFindParts={onFindCarParts}
                title="Pick your car"
                compact
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Search bar right beneath Hero */}
      <section className="md:hidden max-w-7xl mx-auto px-4 pt-4">
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          onSubmit={onSearchSubmit}
          onSelectPart={onOpenPart}
          onSelectCar={onOpenCarPage}
          onSelectCategory={onSelectCategory}
          placeholder="Search headlight, back light, mirror..."
        />
      </section>

      {/* Browse Categories — dense horizontal scroller on mobile, 6-col grid on desktop */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-7 md:pt-14">
        <div className="flex items-center justify-between gap-4 mb-3 md:mb-5">
          <h2 className="text-[19px] md:text-[26px] font-bold text-navy-brand tracking-tight">
            Browse categories
          </h2>
          <button
            type="button"
            onClick={onViewAllCatalogue}
            className="text-sm font-semibold text-teal-dark hover:text-teal-hover inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            All ({PARTS.length}) <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex gap-2.5 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-4 md:overflow-visible md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {CATEGORY_ITEMS.map((cat) => {
            const count = PARTS.filter((p) => p.category === cat.name).length;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => onSelectCategory(cat.name)}
                className="group w-[112px] shrink-0 snap-start md:w-auto bg-white rounded-xl md:rounded-2xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5 transition-all overflow-hidden text-left flex flex-col cursor-pointer"
              >
                <div className="p-2 pb-0">
                  <div className="rounded-lg md:rounded-xl overflow-hidden bg-canvas">
                    <PartImage
                      src={cat.image}
                      alt={cat.name}
                      aspectClass="aspect-square"
                      className="group-hover:scale-[1.05] transition-transform duration-300"
                      compact
                    />
                  </div>
                </div>
                <div className="px-2.5 py-2 md:px-3.5 md:py-3 flex-1 flex flex-col justify-between">
                  <span className="text-[12.5px] md:text-[15px] font-bold text-navy-brand group-hover:text-teal-dark transition-colors leading-tight line-clamp-2">
                    {cat.name}
                  </span>
                  <span className="text-[11px] md:text-xs text-ink-subtle tabular-nums mt-0.5">
                    {count} {count === 1 ? 'part' : 'parts'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Shop by Car — 8 distinct model-accurate studio photos, dense 2-col mobile grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-8 md:pt-14">
        <div className="flex items-end justify-between gap-4 mb-3 md:mb-5">
          <div>
            <h2 className="text-[19px] md:text-[26px] font-bold text-navy-brand tracking-tight">
              Shop by car
            </h2>
            <p className="hidden md:block text-[15px] text-ink-muted mt-1">
              Every model card opens a catalogue filtered to that exact car.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 md:gap-5">
          {CAR_CATALOGUE.map((car) => (
            <button
              key={`${car.brand}-${car.model}`}
              type="button"
              onClick={() => onOpenCarPage(car.brand, car.model)}
              className="group bg-white rounded-xl md:rounded-2xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5 transition-all overflow-hidden text-left flex flex-col cursor-pointer"
            >
              <div className="w-full overflow-hidden bg-[#EEF2F6]">
                <PartImage
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  aspectClass="aspect-[16/10]"
                  objectFit="cover"
                  className="group-hover:scale-[1.04] transition-transform duration-300"
                  compact
                />
              </div>
              <div className="p-2.5 md:p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] md:text-xs font-medium text-ink-subtle truncate">
                    {car.brand}
                  </div>
                  <div className="text-[14px] md:text-[16px] font-bold text-navy-brand group-hover:text-teal-dark transition-colors leading-tight mt-0.5 truncate">
                    {car.model}
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] md:text-xs mt-1.5 md:mt-2.5">
                  <span className="text-ink-muted tabular-nums">{car.yearsLabel}</span>
                  <span className="font-semibold text-teal-dark tabular-nums">
                    {car.partCount} {car.partCount === 1 ? 'part' : 'parts'}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Latest Parts — compact stacked rows on mobile */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-8 md:pt-14">
        <div className="flex items-center justify-between gap-4 mb-3 md:mb-5">
          <h2 className="text-[19px] md:text-[26px] font-bold text-navy-brand tracking-tight">
            Latest parts
          </h2>
          <button
            type="button"
            onClick={onViewAllCatalogue}
            className="text-sm font-semibold text-teal-dark hover:text-teal-hover inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
          >
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-5">
          {latestParts.map((part) => (
            <ProductCard
              key={part.id}
              part={part}
              onOpen={onOpenPart}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-18">
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-[var(--shadow-card)] p-5 md:p-10">
          <div className="max-w-xl mb-6 md:mb-8">
            <h2 className="text-[19px] md:text-[26px] font-bold text-navy-brand tracking-tight">
              How it works
            </h2>
            <p className="text-sm md:text-[16px] text-ink-muted mt-1">
              From finding a part to sending your enquiry on WhatsApp in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8">
            {[
              {
                num: '01',
                icon: Search,
                title: 'Search',
                body: 'Pick your car or search by part name like headlight, back light, or mirror.',
              },
              {
                num: '02',
                icon: ClipboardPlus,
                title: 'Add to list',
                body: 'Tap + Add for the parts you need. No online payment needed.',
              },
              {
                num: '03',
                icon: MessageCircle,
                title: 'Send on WhatsApp',
                body: 'Sign in once to save your request number, then send the ready list on WhatsApp.',
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex md:flex-col gap-3.5 md:gap-3 items-start">
                  <div className="flex items-center justify-between md:w-full shrink-0">
                    <div className="w-11 h-11 rounded-xl bg-teal-tint text-teal-dark flex items-center justify-center">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <span className="hidden md:inline font-mono text-xs font-medium text-ink-subtle tabular-nums">
                      {step.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-navy-brand">{step.title}</h3>
                    <p className="text-sm md:text-[15px] leading-relaxed text-ink-muted mt-0.5">{step.body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pt-10 md:pt-14">
        <div className="rounded-2xl md:rounded-3xl bg-teal-dark px-5 py-6 md:px-10 md:py-10 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1 max-w-xl">
            <h2 className="text-lg md:text-2xl font-bold tracking-tight">
              Not sure if it fits?
            </h2>
            <p className="text-sm md:text-[15px] text-white/90">
              Photo bhejein on WhatsApp — our {DISPLAY_CITY} team will check for your car.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto shrink-0">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello The Auto Bazaar, I need help checking part fitment for my car.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-6 rounded-xl bg-white text-navy-brand hover:bg-slate-100 text-sm font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-teal-dark" />
              Ask on WhatsApp
            </a>
            <a
              href={`tel:${DISPLAY_PHONE.replace(/\s+/g, '')}`}
              className="min-h-[48px] px-5 rounded-xl bg-navy-brand/30 hover:bg-navy-brand/45 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4" />
              {DISPLAY_PHONE}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
