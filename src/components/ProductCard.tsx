import { Plus, MessageCircle } from 'lucide-react';
import { PartImage } from './PartImage';
import { StockStatus, type PartItem } from '../types';
import {
  buildSinglePartWhatsAppUrl,
  formatINR,
  formatShortCarFit,
  getDiscountPercent,
} from '../utils/format';

interface ProductCardProps {
  part: PartItem;
  onOpen: (partId: string) => void;
  onQuickAdd: (part: PartItem) => void;
  layout?: 'responsive' | 'card' | 'row';
}

export function ProductCard({
  part,
  onOpen,
  onQuickAdd,
  layout = 'responsive',
}: ProductCardProps) {
  const discount = getDiscountPercent(part.price, part.mrp);
  const outOfStock = part.stock === StockStatus.OutOfStock;
  const carFit = `Fits ${formatShortCarFit(part)}`;
  const waUrl = buildSinglePartWhatsAppUrl(part, 1);

  /* Dense, crisp mobile product row for fast mechanic & workshop scanning */
  const rowBlock = (
    <article
      className={`bg-white rounded-xl shadow-[var(--shadow-card)] p-2.5 flex gap-3 items-center ${
        layout === 'responsive' ? 'md:hidden' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(part.id)}
        className="w-[84px] h-[84px] shrink-0 rounded-lg overflow-hidden bg-canvas cursor-pointer"
        aria-label={`View ${part.name}`}
      >
        <PartImage src={part.images[0]} alt={part.name} aspectClass="aspect-square" compact />
      </button>

      <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onOpen(part.id)}
            className="text-left text-[14.5px] leading-snug font-semibold text-navy-brand line-clamp-2 hover:text-teal-dark transition-colors cursor-pointer"
          >
            {part.name}
          </button>
          <div className="text-[11.5px] font-medium text-teal-dark truncate mt-0.5">
            {carFit}
            <span className="text-ink-subtle font-normal">
              {' '}· {part.conditionType}
              {outOfStock ? ' · Out of stock' : part.stock === StockStatus.Limited ? ' · Few left' : ''}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-baseline gap-1.5 flex-wrap">
            <span className="text-[16px] font-bold text-navy-brand tabular-nums">
              {formatINR(part.price)}
            </span>
            {part.mrp > part.price && (
              <span className="text-[11px] text-ink-subtle line-through tabular-nums">
                {formatINR(part.mrp)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-[11px] font-bold text-red-brand tabular-nums">
                {discount}% off
              </span>
            )}
          </div>

          {outOfStock ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 rounded-lg border border-line text-xs font-semibold text-teal-dark hover:bg-teal-tint inline-flex items-center gap-1 shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Ask
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onQuickAdd(part)}
              className="min-h-[44px] min-w-[64px] px-3 rounded-lg bg-teal-tint text-teal-dark hover:bg-teal-dark hover:text-white text-xs font-bold inline-flex items-center justify-center gap-0.5 shrink-0 transition-colors cursor-pointer"
              aria-label={`Add ${part.name} to enquiry list`}
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );

  /* Desktop square-framed card */
  const cardBlock = (
    <article
      className={`group bg-white rounded-2xl shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col ${
        layout === 'responsive' ? 'hidden md:flex' : 'flex'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(part.id)}
        className="relative block w-full text-left cursor-pointer bg-canvas overflow-hidden p-3"
        aria-label={`View ${part.name}`}
      >
        <div className="rounded-xl overflow-hidden bg-canvas">
          <PartImage
            src={part.images[0]}
            alt={part.name}
            aspectClass="aspect-square"
            className="group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
      </button>

      <div className="px-4 pb-4 pt-1 flex-1 flex flex-col">
        <div className="text-xs font-semibold text-teal-dark truncate">{carFit}</div>

        <button
          type="button"
          onClick={() => onOpen(part.id)}
          className="mt-1 text-left text-[16px] leading-snug font-semibold text-navy-brand line-clamp-2 min-h-[44px] group-hover:text-teal-dark transition-colors cursor-pointer"
        >
          {part.name}
        </button>

        <div className="mt-1.5 text-xs text-ink-subtle truncate">
          {part.conditionType} ·{' '}
          <span className={outOfStock ? 'font-semibold text-ink-muted' : 'text-ink-muted'}>
            {outOfStock ? 'Out of stock' : part.stock === StockStatus.Limited ? 'Few left' : 'In stock'}
          </span>
        </div>

        <div className="mt-auto pt-4 flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-[19px] font-bold text-navy-brand tabular-nums">
                {formatINR(part.price)}
              </span>
              {discount > 0 && (
                <span className="text-xs font-bold text-red-brand tabular-nums">
                  {discount}% off
                </span>
              )}
            </div>
            {part.mrp > part.price && (
              <div className="text-xs text-ink-subtle line-through tabular-nums">
                MRP {formatINR(part.mrp)}
              </div>
            )}
          </div>

          {outOfStock ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3.5 rounded-xl border border-line text-teal-dark hover:bg-teal-tint text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              Ask
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onQuickAdd(part)}
              className="min-h-[44px] px-4 rounded-xl bg-teal-tint text-teal-dark hover:bg-teal-dark hover:text-white text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              + Add
            </button>
          )}
        </div>
      </div>
    </article>
  );

  if (layout === 'row') return rowBlock;
  if (layout === 'card') return cardBlock;
  return (
    <>
      {rowBlock}
      {cardBlock}
    </>
  );
}
