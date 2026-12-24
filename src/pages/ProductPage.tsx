import { useEffect, useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  ZoomIn,
  X,
  ClipboardPlus,
  ArrowLeft,
} from 'lucide-react';
import { PartImage } from '../components/PartImage';
import { QuantityStepper } from '../components/QuantityStepper';
import { ProductCard } from '../components/ProductCard';
import { PARTS } from '../data/catalogue';
import { StockStatus, type PartItem, type PartVariant } from '../types';
import {
  buildSinglePartWhatsAppUrl,
  formatINR,
  getDiscountPercent,
} from '../utils/format';

interface ProductPageProps {
  part: PartItem;
  onAddToEnquiry: (part: PartItem, quantity: number, variant?: PartVariant) => void;
  onOpenPart: (partId: string) => void;
  onOpenCarPage: (brand: string, model: string) => void;
  onBackToCatalogue: () => void;
  onGoHome: () => void;
}

export function ProductPage({
  part,
  onAddToEnquiry,
  onOpenPart,
  onOpenCarPage,
  onBackToCatalogue,
  onGoHome,
}: ProductPageProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string>(part.variants?.[0]?.id ?? '');

  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setZoomOpen(false);
    setSelectedVariantId(part.variants?.[0]?.id ?? '');
  }, [part.id, part.variants]);

  const activeVariant = part.variants?.find((v) => v.id === selectedVariantId);
  const displayPrice = activeVariant ? activeVariant.price : part.price;
  const displayMrp = activeVariant ? activeVariant.mrp : part.mrp;
  const displaySku = activeVariant ? `${part.sku}${activeVariant.skuSuffix}` : part.sku;
  const discount = getDiscountPercent(displayPrice, displayMrp);
  const outOfStock = part.stock === StockStatus.OutOfStock;
  const activeImage = part.images[selectedImage];
  const whatsappUrl = buildSinglePartWhatsAppUrl(
    activeVariant ? { ...part, price: displayPrice, mrp: displayMrp, sku: displaySku } : part,
    quantity
  );

  const similarParts = PARTS.filter(
    (p) =>
      p.id !== part.id &&
      (p.category === part.category ||
        p.fitment.some((f) => part.fitment.some((pf) => pf.model === f.model)))
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 md:pt-8 pb-28 lg:pb-12">
      <div className="flex items-center justify-between gap-4 mb-4">
        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-ink-subtle min-w-0">
          <button type="button" onClick={onGoHome} className="hover:text-teal-dark cursor-pointer">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <button type="button" onClick={onBackToCatalogue} className="hover:text-teal-dark cursor-pointer">
            All Parts
          </button>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-navy-brand font-medium truncate">{part.name}</span>
        </nav>

        <button
          type="button"
          onClick={onBackToCatalogue}
          className="sm:hidden min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to parts
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Square Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative bg-white rounded-2xl shadow-[var(--shadow-card)] overflow-hidden p-3">
            <button
              type="button"
              onClick={() => activeImage && setZoomOpen(true)}
              className={`block w-full rounded-xl overflow-hidden text-left ${activeImage ? 'cursor-zoom-in' : 'cursor-default'}`}
              aria-label={activeImage ? `Zoom photo of ${part.name}` : 'Photo unavailable'}
            >
              <PartImage src={activeImage} alt={part.name} aspectClass="aspect-square" />
            </button>

            {activeImage && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-5 right-5 min-h-[44px] px-3.5 rounded-xl bg-white/95 backdrop-blur shadow-sm text-xs font-semibold text-navy-brand inline-flex items-center gap-1.5 hover:bg-white cursor-pointer"
              >
                <ZoomIn className="w-4 h-4 text-teal-dark" />
                Zoom
              </button>
            )}
          </div>

          {part.images.length > 1 && (
            <div className="flex gap-3">
              {part.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden bg-white border-2 transition-colors cursor-pointer ${
                    idx === selectedImage ? 'border-teal-brand' : 'border-transparent shadow-[var(--shadow-card)]'
                  }`}
                  aria-label={`Show photo ${idx + 1}`}
                >
                  <PartImage src={img} alt={`${part.name} thumbnail ${idx + 1}`} aspectClass="aspect-square" compact />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase / Enquiry Module */}
        <div className="lg:col-span-6 bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 md:p-7 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-subtle">
              <span>{part.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{displaySku}</span>
            </div>
            <h1 className="mt-2 text-[22px] md:text-[28px] leading-tight font-bold text-navy-brand">
              {part.name}
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Condition: <strong className="text-navy-brand">{part.conditionType}</strong> — {part.condition.split('·')[1]?.trim() || part.condition}
            </p>
          </div>

          {/* Price */}
          <div className="pt-4 border-t border-line">
            <div className="flex items-baseline flex-wrap gap-3">
              <span className="text-[32px] md:text-[36px] font-bold text-navy-brand tabular-nums leading-none">
                {formatINR(displayPrice)}
              </span>
              {displayMrp > displayPrice && (
                <span className="text-base text-ink-subtle line-through tabular-nums">
                  MRP {formatINR(displayMrp)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-sm font-bold text-red-brand tabular-nums">
                  {discount}% off
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-ink-subtle">
              No online payment. Pay only after we confirm on WhatsApp.
            </p>
          </div>

          {/* Variant selector */}
          {part.variants && part.variants.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm font-semibold text-navy-brand">Select variant</div>
              <div className="flex flex-wrap gap-2">
                {part.variants.map((variant) => {
                  const selected = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`min-h-[44px] px-4 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'border-teal-brand bg-teal-tint text-teal-dark'
                          : 'border-line bg-white text-navy-brand hover:bg-canvas'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Availability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3.5 rounded-xl bg-canvas">
              <div className="text-xs text-ink-subtle">Stock</div>
              <div className="mt-0.5 font-semibold text-navy-brand">
                {outOfStock
                  ? 'Out of stock'
                  : part.stock === StockStatus.Limited
                  ? 'Few left'
                  : 'In stock'}
              </div>
              <div className="text-xs text-ink-muted mt-0.5">{part.stockNote}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-canvas">
              <div className="text-xs text-ink-subtle">Fits your car?</div>
              <div className="mt-0.5 font-semibold text-navy-brand">{part.warrantyNote}</div>
              {part.side && <div className="text-xs text-ink-muted mt-0.5">{part.side}</div>}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="pt-1 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-navy-brand">Quantity</span>
              <QuantityStepper
                value={quantity}
                disabled={outOfStock}
                onChange={setQuantity}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={outOfStock}
                onClick={() => onAddToEnquiry(part, quantity, activeVariant)}
                className={`flex-1 min-h-[50px] px-6 rounded-xl text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  outOfStock
                    ? 'bg-slate-200 text-ink-subtle cursor-not-allowed'
                    : 'bg-red-dark hover:bg-red-hover text-white active:scale-[0.99]'
                }`}
              >
                <ClipboardPlus className="w-5 h-5" />
                {outOfStock ? 'Out of stock' : 'Add to List'}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none min-h-[50px] px-5 rounded-xl border border-teal-dark text-teal-dark hover:bg-teal-tint text-[15px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-line">
            <h2 className="text-sm font-bold text-navy-brand mb-2">Part details</h2>
            <p className="text-[15px] leading-relaxed text-ink-muted">{part.description}</p>
          </div>
        </div>
      </div>

      {/* Fitting Cars Table */}
      <section className="mt-10 bg-white rounded-2xl shadow-[var(--shadow-card)] overflow-hidden">
        <div className="px-5 md:px-6 py-4 border-b border-line">
          <h2 className="text-base md:text-lg font-bold text-navy-brand">Fitting cars</h2>
          <p className="text-xs text-ink-subtle mt-0.5">
            Match your model year and trim before sending your enquiry.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-canvas text-xs font-semibold text-ink-muted">
              <tr>
                <th className="px-5 md:px-6 py-3">Brand</th>
                <th className="px-5 md:px-6 py-3">Model</th>
                <th className="px-5 md:px-6 py-3">Years</th>
                <th className="px-5 md:px-6 py-3">Trim / Variant</th>
                <th className="px-5 md:px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {part.fitment.map((fit) => (
                <tr key={`${fit.brand}-${fit.model}-${fit.yearFrom}`} className="hover:bg-canvas/60">
                  <td className="px-5 md:px-6 py-3.5 text-ink-muted whitespace-nowrap">{fit.brand}</td>
                  <td className="px-5 md:px-6 py-3.5 font-semibold text-navy-brand whitespace-nowrap">
                    {fit.model}
                  </td>
                  <td className="px-5 md:px-6 py-3.5 tabular-nums text-navy-brand whitespace-nowrap">
                    {fit.yearFrom}–{fit.yearTo}
                  </td>
                  <td className="px-5 md:px-6 py-3.5 text-ink-muted">{fit.trim}</td>
                  <td className="px-5 md:px-6 py-3.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenCarPage(fit.brand, fit.model)}
                      className="text-xs font-semibold text-teal-dark hover:text-teal-hover cursor-pointer min-h-[36px]"
                    >
                      All {fit.model} parts
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Similar Parts */}
      {similarParts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-[20px] md:text-[24px] font-bold text-navy-brand tracking-tight mb-5">
            Similar parts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 md:gap-5">
            {similarParts.map((item) => (
              <ProductCard
                key={item.id}
                part={item}
                onOpen={onOpenPart}
                onQuickAdd={(p) => onAddToEnquiry(p, 1, p.variants?.[0])}
              />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Main Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-line px-4 py-2.5">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <div className="text-[17px] font-bold text-navy-brand tabular-nums leading-tight">
              {formatINR(displayPrice * quantity)}
            </div>
            <div className="text-[11px] text-ink-subtle truncate">
              {outOfStock ? 'Out of stock' : activeVariant ? activeVariant.label : `Qty ${quantity}`}
            </div>
          </div>
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => onAddToEnquiry(part, quantity, activeVariant)}
            className={`flex-1 min-h-[46px] px-4 rounded-xl text-sm font-bold whitespace-nowrap cursor-pointer ${
              outOfStock
                ? 'bg-slate-200 text-ink-subtle cursor-not-allowed'
                : 'bg-red-dark hover:bg-red-hover text-white'
            }`}
          >
            {outOfStock ? 'Out of stock' : 'Add to List'}
          </button>
        </div>
      </div>

      {/* Photo Zoom Lightbox */}
      {zoomOpen && activeImage && (
        <div
          className="fixed inset-0 z-50 bg-navy-brand/92 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed part photograph"
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center cursor-pointer"
            aria-label="Close zoom view"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={part.name}
              referrerPolicy="no-referrer"
              className="w-full max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
