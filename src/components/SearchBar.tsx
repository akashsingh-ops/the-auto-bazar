import { Search, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CAR_CATALOGUE, CATEGORIES, PARTS } from '../data/catalogue';
import { formatINR } from '../utils/format';
import { matchesSearchQuery } from '../utils/search';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string) => void;
  onSelectPart: (partId: string) => void;
  onSelectCar: (brand: string, model: string) => void;
  onSelectCategory: (category: string) => void;
  placeholder?: string;
  large?: boolean;
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  onSelectPart,
  onSelectCar,
  onSelectCategory,
  placeholder = 'Search headlight, back light, mirror, Fortuner...',
  large = false,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) {
      return {
        parts: PARTS.slice(0, 3),
        cars: CAR_CATALOGUE.slice(0, 3),
        categories: CATEGORIES.slice(0, 3),
      };
    }
    return {
      parts: PARTS.filter((p) => matchesSearchQuery(p, q)).slice(0, 4),
      cars: CAR_CATALOGUE.filter((c) => `${c.brand} ${c.model}`.toLowerCase().includes(q)).slice(0, 3),
      categories: CATEGORIES.filter((cat) => cat.toLowerCase().includes(q)).slice(0, 3),
    };
  }, [value]);

  const hasAny =
    suggestions.parts.length > 0 ||
    suggestions.cars.length > 0 ||
    suggestions.categories.length > 0;

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setFocused(false);
          onSubmit(value);
        }}
        className={`flex items-center bg-white rounded-2xl border transition-shadow ${
          focused ? 'border-teal-brand ring-4 ring-teal-brand/10' : 'border-line shadow-[var(--shadow-card)]'
        } ${large ? 'h-14 px-4' : 'h-12 px-3.5'}`}
      >
        <Search className="w-5 h-5 text-ink-subtle shrink-0" strokeWidth={2} />
        <input
          type="search"
          value={value}
          onFocus={() => setFocused(true)}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search car parts"
          className="flex-1 min-w-0 bg-transparent px-3 text-[15px] text-navy-brand placeholder:text-ink-subtle focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-ink-subtle hover:text-navy-brand cursor-pointer -mr-1"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="min-h-[40px] px-4 rounded-xl bg-teal-brand hover:bg-teal-hover text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          Search
        </button>
      </form>

      {focused && (
        <div
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-30 bg-white rounded-2xl border border-line shadow-[var(--shadow-card-hover)] overflow-hidden animate-fade-in max-h-[380px] overflow-y-auto"
          role="listbox"
          aria-label="Search suggestions"
        >
          {!hasAny ? (
            <div className="p-5 text-sm text-ink-muted">
              No quick matches for “{value}”. Press Enter to search all parts.
            </div>
          ) : (
            <div className="divide-y divide-line">
              {suggestions.cars.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-1.5 text-xs font-semibold text-ink-subtle">
                    {value.trim() ? 'Matching cars' : 'Popular cars'}
                  </div>
                  {suggestions.cars.map((car) => (
                    <button
                      key={`${car.brand}-${car.model}`}
                      type="button"
                      onClick={() => {
                        setFocused(false);
                        onSelectCar(car.brand, car.model);
                      }}
                      className="w-full min-h-[44px] px-3 rounded-xl hover:bg-canvas flex items-center justify-between text-left transition-colors cursor-pointer"
                    >
                      <span className="text-sm font-medium text-navy-brand">
                        {car.brand} {car.model}
                        <span className="text-ink-subtle font-normal"> · {car.yearsLabel}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-teal-brand shrink-0" />
                    </button>
                  ))}
                </div>
              )}

              {suggestions.parts.length > 0 && (
                <div className="p-2">
                  <div className="px-3 py-1.5 text-xs font-semibold text-ink-subtle">
                    {value.trim() ? 'Matching parts' : 'Popular parts'}
                  </div>
                  {suggestions.parts.map((part) => (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => {
                        setFocused(false);
                        onSelectPart(part.id);
                      }}
                      className="w-full min-h-[52px] px-3 py-2 rounded-xl hover:bg-canvas flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-navy-brand truncate">{part.name}</div>
                        <div className="text-xs text-ink-subtle truncate">
                          <span className="font-mono">{part.sku}</span> · {part.category}
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-navy-brand tabular-nums shrink-0">
                        {formatINR(part.price)}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {suggestions.categories.length > 0 && value.trim() && (
                <div className="p-2">
                  <div className="px-3 py-1.5 text-xs font-semibold text-ink-subtle">Categories</div>
                  <div className="flex flex-wrap gap-1.5 px-2 pb-1">
                    {suggestions.categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setFocused(false);
                          onSelectCategory(cat);
                        }}
                        className="min-h-[36px] px-3 rounded-lg bg-canvas hover:bg-teal-tint text-sm font-medium text-navy-brand hover:text-teal-brand transition-colors cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
