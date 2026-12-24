import { useState } from 'react';
import { AlertCircle, ClipboardList, SearchX, WifiOff, RotateCcw } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeletonGrid } from '../components/Skeletons';
import { QuantityStepper } from '../components/QuantityStepper';
import { PARTS } from '../data/catalogue';
import type { PartItem } from '../types';

interface DesignSystemPageProps {
  onOpenPart: (partId: string) => void;
  onQuickAdd: (part: PartItem) => void;
  onPreviewCatalogueState: (state: 'loading' | 'error') => void;
}

const SWATCHES = [
  { name: 'Teal Brand', hex: '#0799A9', role: 'Brand areas, icons, large headings' },
  { name: 'Teal Dark', hex: '#056F7B', role: 'Links, active filters, and small teal text (4.5:1 AA)' },
  { name: 'Navy Brand', hex: '#071B3D', role: 'Headings, body text, navigation, footer' },
  { name: 'Red Brand', hex: '#F21E3D', role: 'Accents and large discount labels' },
  { name: 'Red Dark', hex: '#D9142F', role: 'Main button fill with white text (4.5:1 AA)' },
  { name: 'Off-white Canvas', hex: '#F5F7FA', role: 'Page background (with white #FFFFFF cards)' },
];

export function DesignSystemPage({
  onOpenPart,
  onQuickAdd,
  onPreviewCatalogueState,
}: DesignSystemPageProps) {
  const [sampleQty, setSampleQty] = useState(1);

  const outOfStockPart = PARTS.find((p) => p.id === 'fronx-fog-bezel')!;
  const missingPhotoPart = PARTS.find((p) => p.id === 'glanza-side-mirror')!;
  const longNamePart = PARTS.find((p) => p.id === 'creta-projector-headlight')!;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 md:pt-12 pb-16 space-y-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-teal-brand">Phase 1 & UI States Reference</p>
        <h1 className="text-[28px] md:text-[38px] font-bold text-navy-brand tracking-tight mt-1">
          The Auto Bazaar Design System
        </h1>
        <p className="text-[15px] text-ink-muted mt-2 leading-relaxed">
          Colour tokens, typography hierarchy, spacing scale, touch-target rules (minimum 44px), and every required interactive state across mobile (390px) and desktop (1440px).
        </p>
      </div>

      {/* 1. Colour Palette */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-brand">1. Colour tokens</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SWATCHES.map((swatch) => (
            <div
              key={swatch.hex}
              className="bg-white rounded-2xl shadow-[var(--shadow-card)] overflow-hidden"
            >
              <div
                className="h-20 w-full border-b border-line"
                style={{ backgroundColor: swatch.hex }}
              />
              <div className="p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-navy-brand">{swatch.name}</span>
                  <span className="font-mono text-xs text-ink-subtle">{swatch.hex}</span>
                </div>
                <p className="text-xs text-ink-muted mt-1">{swatch.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-brand">2. Typography scale</h2>
        <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] divide-y divide-line">
          <div className="p-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="text-[32px] md:text-[42px] font-bold text-navy-brand tracking-tight leading-tight">
              Sasta Genuine Car Parts
            </div>
            <span className="font-mono text-xs text-ink-subtle shrink-0">Plus Jakarta Sans · 700 · Hero</span>
          </div>
          <div className="p-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="text-[24px] font-bold text-navy-brand">Latest parts</div>
            <span className="font-mono text-xs text-ink-subtle shrink-0">Plus Jakarta Sans · 700 · 24px</span>
          </div>
          <div className="p-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="text-[16px] font-semibold text-navy-brand">
              Glanza Top Model LED Headlight Assembly
            </div>
            <span className="font-mono text-xs text-ink-subtle shrink-0">Plus Jakarta Sans · 600 · 16px</span>
          </div>
          <div className="p-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="text-[15px] text-ink-muted max-w-xl">
              Clear pricing for everyone. Find the right part, add quantities, and send your enquiry list on WhatsApp.
            </div>
            <span className="font-mono text-xs text-ink-subtle shrink-0">Plus Jakarta Sans · 400 · 15px / 1.6</span>
          </div>
          <div className="p-5 flex flex-col md:flex-row md:items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-3 tabular-nums">
              <span className="text-xl font-bold text-navy-brand">₹14,000</span>
              <span className="text-sm text-ink-subtle line-through">₹36,000</span>
              <span className="text-xs font-bold text-red-brand">61% off</span>
              <span className="font-mono text-xs text-ink-muted">AB-TOY-GLZ-HL01</span>
            </div>
            <span className="font-mono text-xs text-ink-subtle shrink-0">Tabular numerals + IBM Plex Mono SKU</span>
          </div>
        </div>
      </section>

      {/* 3. Spacing, Radii & Core Controls */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-navy-brand">3. Spacing & core controls</h2>
        <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-ink-muted">
            <div>
              <div className="font-bold text-navy-brand mb-1">4px Spacing Grid</div>
              <p>Section gaps 48–64px, card padding 16–24px, inner gaps 12–16px.</p>
            </div>
            <div>
              <div className="font-bold text-navy-brand mb-1">Soft Geometry</div>
              <p>Cards <code className="font-mono text-xs">16px</code>, inputs & buttons <code className="font-mono text-xs">12px</code>, bottom sheet <code className="font-mono text-xs">24px</code> top corners.</p>
            </div>
            <div>
              <div className="font-bold text-navy-brand mb-1">Touch Targets</div>
              <p>All mobile buttons, inputs, menu icons, and steppers are at least <strong className="text-navy-brand">44 × 44px</strong>.</p>
            </div>
          </div>

          <div className="pt-4 border-t border-line flex flex-wrap items-center gap-3">
            <button type="button" className="min-h-[48px] px-6 rounded-xl bg-red-brand text-white text-sm font-bold">
              Primary CTA (Red)
            </button>
            <button type="button" className="min-h-[48px] px-6 rounded-xl bg-teal-brand text-white text-sm font-semibold">
              Brand Action (Teal)
            </button>
            <button type="button" className="min-h-[48px] px-6 rounded-xl bg-navy-brand text-white text-sm font-semibold">
              Navigation Action (Navy)
            </button>
            <button type="button" className="min-h-[48px] px-5 rounded-xl border border-teal-brand text-teal-brand text-sm font-semibold">
              Outline WhatsApp
            </button>
            <QuantityStepper value={sampleQty} onChange={setSampleQty} />
          </div>
        </div>
      </section>

      {/* 4. Required UI States */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-navy-brand">4. Required UI states</h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onPreviewCatalogueState('loading')}
              className="min-h-[40px] px-3.5 rounded-xl bg-teal-tint text-teal-brand text-xs font-semibold cursor-pointer hover:bg-teal-brand hover:text-white transition-colors"
            >
              Preview loading in Catalogue
            </button>
            <button
              type="button"
              onClick={() => onPreviewCatalogueState('error')}
              className="min-h-[40px] px-3.5 rounded-xl bg-teal-tint text-teal-brand text-xs font-semibold cursor-pointer hover:bg-teal-brand hover:text-white transition-colors"
            >
              Preview network error in Catalogue
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <div className="text-xs font-semibold text-ink-subtle mb-2">Out of stock</div>
            <ProductCard part={outOfStockPart} onOpen={onOpenPart} onQuickAdd={onQuickAdd} layout="card" />
          </div>
          <div>
            <div className="text-xs font-semibold text-ink-subtle mb-2">Missing photo fallback</div>
            <ProductCard part={missingPhotoPart} onOpen={onOpenPart} onQuickAdd={onQuickAdd} layout="card" />
          </div>
          <div>
            <div className="text-xs font-semibold text-ink-subtle mb-2">Long product name (2-line clamp)</div>
            <ProductCard part={longNamePart} onOpen={onOpenPart} onQuickAdd={onQuickAdd} layout="card" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 text-center space-y-2">
            <SearchX className="w-7 h-7 text-ink-subtle mx-auto" />
            <div className="text-sm font-bold text-navy-brand">No results</div>
            <p className="text-xs text-ink-muted">Try removing a filter or searching by model name.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 text-center space-y-2">
            <ClipboardList className="w-7 h-7 text-ink-subtle mx-auto" />
            <div className="text-sm font-bold text-navy-brand">Empty list</div>
            <p className="text-xs text-ink-muted">Add parts to build your WhatsApp enquiry list.</p>
          </div>

          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 space-y-2">
            <div className="text-sm font-bold text-navy-brand">Form & OTP errors</div>
            <div className="min-h-[40px] px-3 rounded-lg border border-red-brand bg-canvas flex items-center text-xs text-navy-brand">
              98100
            </div>
            <p className="text-xs text-red-brand font-medium flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              Enter a valid 10-digit phone or resend expired code.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 text-center space-y-2">
            <WifiOff className="w-7 h-7 text-red-brand mx-auto" />
            <div className="text-sm font-bold text-navy-brand">Network error</div>
            <button type="button" className="mt-1 min-h-[36px] px-4 rounded-lg bg-teal-brand text-white text-xs font-semibold inline-flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold text-ink-subtle mb-2">Loading skeleton</div>
          <ProductSkeletonGrid count={3} />
        </div>
      </section>
    </div>
  );
}
