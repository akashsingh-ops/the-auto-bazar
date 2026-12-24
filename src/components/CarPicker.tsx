import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getModelsForBrand, getUniqueBrands, getYearsForSelection } from '../data/catalogue';
import type { SelectedCar } from '../types';

interface CarPickerProps {
  initialCar: SelectedCar | null;
  onFindParts: (car: SelectedCar) => void;
  title?: string;
  compact?: boolean;
}

export function CarPicker({
  initialCar,
  onFindParts,
  title = 'Find parts for your car',
  compact = false,
}: CarPickerProps) {
  const [brand, setBrand] = useState(initialCar?.brand ?? '');
  const [model, setModel] = useState(initialCar?.model ?? '');
  const [year, setYear] = useState(initialCar?.year ?? '');

  useEffect(() => {
    setBrand(initialCar?.brand ?? '');
    setModel(initialCar?.model ?? '');
    setYear(initialCar?.year ?? '');
  }, [initialCar?.brand, initialCar?.model, initialCar?.year]);

  const brands = getUniqueBrands();
  const models = getModelsForBrand(brand);
  const years = getYearsForSelection(brand, model);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFindParts({ brand, model, year });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-2xl shadow-[var(--shadow-card-hover)] ${
        compact ? 'p-4' : 'p-5 md:p-6'
      }`}
    >
      <div className="flex items-baseline justify-between gap-2 mb-4">
        <h2 className="text-base md:text-lg font-bold text-navy-brand">{title}</h2>
        {(brand || model || year) && (
          <button
            type="button"
            onClick={() => {
              setBrand('');
              setModel('');
              setYear('');
            }}
            className="text-xs font-semibold text-teal-brand hover:text-teal-hover cursor-pointer whitespace-nowrap"
          >
            Reset
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Brand */}
        <label className="block">
          <span className="block text-xs font-medium text-ink-muted mb-1.5">Brand</span>
          <div className="relative">
            <select
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                setModel('');
                setYear('');
              }}
              className="w-full min-h-[48px] pl-3.5 pr-9 rounded-xl border border-line bg-canvas text-[15px] text-navy-brand appearance-none focus:border-teal-brand focus:bg-white cursor-pointer"
            >
              <option value="">All brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-ink-subtle absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </label>

        {/* Model */}
        <label className="block">
          <span className="block text-xs font-medium text-ink-muted mb-1.5">Model</span>
          <div className="relative">
            <select
              value={model}
              onChange={(e) => {
                const chosen = e.target.value;
                setModel(chosen);
                const match = models.find((m) => m.model === chosen);
                if (match && !brand) setBrand(match.brand);
                setYear('');
              }}
              className="w-full min-h-[48px] pl-3.5 pr-9 rounded-xl border border-line bg-canvas text-[15px] text-navy-brand appearance-none focus:border-teal-brand focus:bg-white cursor-pointer"
            >
              <option value="">All models</option>
              {models.map((m) => (
                <option key={`${m.brand}-${m.model}`} value={m.model}>
                  {m.model}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-ink-subtle absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </label>

        {/* Year */}
        <label className="block">
          <span className="block text-xs font-medium text-ink-muted mb-1.5">Year</span>
          <div className="relative">
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full min-h-[48px] pl-3.5 pr-9 rounded-xl border border-line bg-canvas text-[15px] text-navy-brand appearance-none focus:border-teal-brand focus:bg-white cursor-pointer"
            >
              <option value="">Any year</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-ink-subtle absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </label>
      </div>

      <button
        type="submit"
        className="mt-4 w-full min-h-[48px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-[15px] font-bold transition-colors cursor-pointer active:scale-[0.99]"
      >
        {model ? `Show ${model} Parts` : brand ? `Show ${brand} Parts` : 'Show All Parts'}
      </button>
    </form>
  );
}
