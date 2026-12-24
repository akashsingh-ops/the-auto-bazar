import { useEffect, useState } from 'react';
import {
  Trash2,
  ClipboardList,
  ArrowRight,
  MessageCircle,
  Copy,
  Check,
  Mail,
  LogOut,
  AlertCircle,
  ArrowLeft,
  RotateCcw,
} from 'lucide-react';
import { PartImage } from '../components/PartImage';
import { QuantityStepper } from '../components/QuantityStepper';
import { getModelsForBrand, getUniqueBrands, getYearsForSelection, PARTS } from '../data/catalogue';
import {
  buildEnquiryWhatsAppMessage,
  buildEnquiryWhatsAppUrl,
  formatINR,
  formatPrimaryCarFit,
  formatReadableDate,
} from '../utils/format';
import {
  EnquiryStatus,
  type EnquiryLineItem,
  type SelectedCar,
  type SubmittedEnquiry,
  type UserProfile,
} from '../types';

function getLineKey(line: EnquiryLineItem): string {
  return `${line.partId}::${line.variantId ?? 'base'}`;
}

/* 1. Enquiry List Page */
interface EnquiryListPageProps {
  items: EnquiryLineItem[];
  onUpdateQty: (lineKey: string, qty: number) => void;
  onRemove: (line: EnquiryLineItem) => void;
  onOpenPart: (partId: string) => void;
  onContinue: () => void;
  onBrowseCatalogue: () => void;
}

export function EnquiryListPage({
  items,
  onUpdateQty,
  onRemove,
  onOpenPart,
  onContinue,
  onBrowseCatalogue,
}: EnquiryListPageProps) {
  const enriched = items
    .map((line) => {
      const part = PARTS.find((p) => p.id === line.partId);
      if (!part) return null;
      return {
        line,
        part,
        key: getLineKey(line),
        price: line.unitPrice ?? part.price,
        sku: line.sku ?? part.sku,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const estimatedTotal = enriched.reduce(
    (sum, entry) => sum + entry.price * entry.line.quantity,
    0
  );
  const totalUnits = enriched.reduce((sum, entry) => sum + entry.line.quantity, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 pt-6 md:pt-10 pb-28 lg:pb-12">
      <div className="mb-6">
        <h1 className="text-[26px] md:text-[34px] font-bold text-navy-brand tracking-tight">
          My List
        </h1>
        <p className="text-sm md:text-[15px] text-ink-muted mt-1">
          No online payment. Our team confirms stock and delivery on WhatsApp.
        </p>
      </div>

      {enriched.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-8 md:p-14 text-center">
          <ClipboardList className="w-10 h-10 text-ink-subtle mx-auto mb-3" strokeWidth={1.6} />
          <h2 className="text-lg font-bold text-navy-brand">Your list is empty</h2>
          <p className="text-sm text-ink-muted mt-1.5 max-w-md mx-auto">
            Browse parts by car model or category and tap Add to build your enquiry list for WhatsApp.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalogue}
            className="mt-6 min-h-[48px] px-6 rounded-xl bg-red-dark hover:bg-red-hover text-white text-sm font-bold cursor-pointer"
          >
            Show all parts
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3.5">
            {enriched.map(({ line, part, key, price, sku }) => (
              <div
                key={key}
                className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-4 flex gap-4 items-start"
              >
                <button
                  type="button"
                  onClick={() => onOpenPart(part.id)}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-canvas shrink-0 cursor-pointer"
                >
                  <PartImage src={part.images[0]} alt={part.name} aspectClass="aspect-square" compact />
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenPart(part.id)}
                        className="text-left text-[15px] md:text-[16px] font-semibold text-navy-brand hover:text-teal-dark line-clamp-2 cursor-pointer"
                      >
                        {part.name}
                      </button>
                      <div className="text-xs font-medium text-teal-dark truncate mt-0.5">
                        Fits {formatPrimaryCarFit(part)}
                      </div>
                      <div className="text-xs text-ink-subtle mt-0.5">
                        {line.variantLabel ? `${line.variantLabel} · ` : ''}
                        <span className="font-mono">{sku}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemove(line)}
                      className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 inline-flex items-center justify-center rounded-xl text-ink-subtle hover:text-red-dark hover:bg-red-tint transition-colors cursor-pointer shrink-0"
                      aria-label={`Remove ${part.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <QuantityStepper
                      value={line.quantity}
                      onChange={(q) => onUpdateQty(key, q)}
                    />
                    <div className="text-right">
                      <div className="text-base font-bold text-navy-brand tabular-nums">
                        {formatINR(price * line.quantity)}
                      </div>
                      {line.quantity > 1 && (
                        <div className="text-xs text-ink-subtle tabular-nums">
                          {formatINR(price)} each
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 md:p-6 lg:sticky lg:top-24 space-y-4">
            <h2 className="text-base font-bold text-navy-brand">Summary</h2>
            <div className="space-y-2.5 text-sm border-b border-line pb-4">
              <div className="flex justify-between text-ink-muted">
                <span>Items</span>
                <span className="tabular-nums font-medium text-navy-brand">{totalUnits}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Delivery</span>
                <span className="text-navy-brand font-medium">Confirmed by team</span>
              </div>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-sm font-semibold text-navy-brand">Estimated total</span>
              <span className="text-2xl font-bold text-navy-brand tabular-nums">
                {formatINR(estimatedTotal)}
              </span>
            </div>
            <p className="text-xs text-ink-subtle">
              No online payment. Pay only after we confirm on WhatsApp.
            </p>
            <button
              type="button"
              onClick={onContinue}
              className="w-full min-h-[50px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      )}

      {enriched.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-line px-4 py-2.5">
          <div className="flex items-center gap-3">
            <div>
              <div className="text-[11px] text-ink-subtle">Estimated total</div>
              <div className="text-[17px] font-bold text-navy-brand tabular-nums">
                {formatINR(estimatedTotal)}
              </div>
            </div>
            <button
              type="button"
              onClick={onContinue}
              className="flex-1 min-h-[46px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* 2. Login Page (Google or Email + 6-digit code with resend timer) */
interface LoginPageProps {
  onSuccess: (user: UserProfile) => void;
  onBack: () => void;
  contextNote?: string;
}

const DEMO_OTP = '482910';

export function LoginPage({ onSuccess, onBack, contextNote }: LoginPageProps) {
  const [step, setStep] = useState<'choose' | 'otp'>('choose');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [expired, setExpired] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  useEffect(() => {
    if (step !== 'otp' || resendTimer <= 0) return;
    const t = window.setInterval(() => {
      setResendTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [step, resendTimer]);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Enter a valid email address like name@example.com.');
      return;
    }
    setError(null);
    setExpired(false);
    setCode('');
    setResendTimer(30);
    setStep('otp');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (expired) {
      setError('This code has expired. Tap Resend code to get a new one.');
      return;
    }
    if (code.trim() !== DEMO_OTP) {
      setError(`Incorrect code. Enter ${DEMO_OTP} for this preview, or tap Resend code.`);
      return;
    }
    setError(null);
    const namePart = email.split('@')[0]?.replace(/[._-]+/g, ' ') || 'Customer';
    const prettyName = namePart
      .split(' ')
      .filter(Boolean)
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
    onSuccess({ name: prettyName, email: email.trim(), method: 'otp' });
  };

  return (
    <div className="max-w-md mx-auto px-4 pt-8 md:pt-14 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark mb-4 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-6 md:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-navy-brand tracking-tight">Sign in</h1>
          <p className="text-[15px] text-ink-muted mt-1.5">
            {contextNote || 'Sign in to send your list. Your saved items stay safe.'}
          </p>
        </div>

        {step === 'choose' ? (
          <>
            <button
              type="button"
              onClick={() =>
                onSuccess({
                  name: 'Rohan Sharma',
                  email: 'rohan.sharma@example.com',
                  method: 'google',
                })
              }
              className="w-full min-h-[50px] px-4 rounded-xl border border-line bg-white hover:bg-canvas text-[15px] font-semibold text-navy-brand inline-flex items-center justify-center gap-3 transition-colors cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.6h6.5a5.6 5.6 0 01-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
                <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.2v3.1A12 12 0 0012 24z" />
                <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 010-4.6V6.6H1.2a12 12 0 000 10.8l4.1-3.1z" />
                <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5A12 12 0 001.2 6.6l4.1 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
              </svg>
              Continue with Google
            </button>

            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <div className="flex-1 h-px bg-line" />
              <span>or use email code</span>
              <div className="flex-1 h-px bg-line" />
            </div>

            <form onSubmit={handleSendCode} className="space-y-4" noValidate>
              <label className="block">
                <span className="block text-sm font-semibold text-navy-brand mb-1.5">
                  Email address
                </span>
                <div className="relative">
                  <Mail className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className={`w-full min-h-[48px] pl-10 pr-4 rounded-xl border bg-canvas focus:bg-white text-[16px] text-navy-brand placeholder:text-ink-subtle ${
                      error ? 'border-red-brand' : 'border-line focus:border-teal-brand'
                    }`}
                  />
                </div>
                {error && (
                  <p className="mt-1.5 text-xs font-medium text-red-dark flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {error}
                  </p>
                )}
              </label>

              <button
                type="submit"
                className="w-full min-h-[50px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-[15px] font-bold transition-colors cursor-pointer"
              >
                Send 6-digit code
              </button>
              <p className="text-xs text-center text-ink-subtle">
                No password required. We email a one-time code.
              </p>
            </form>
          </>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4" noValidate>
            <p className="text-sm text-ink-muted">
              Enter the 6-digit code sent to <strong className="text-navy-brand">{email}</strong>.
            </p>
            <p className="text-xs text-ink-subtle bg-canvas rounded-xl px-3.5 py-2.5">
              Preview code: <span className="font-mono font-semibold text-navy-brand">{DEMO_OTP}</span>
            </p>

            <label className="block">
              <span className="block text-sm font-semibold text-navy-brand mb-1.5">
                One-time code
              </span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value.replace(/\D/g, ''));
                  if (error) setError(null);
                }}
                placeholder="482910"
                className={`w-full min-h-[52px] px-4 rounded-xl border bg-canvas focus:bg-white text-center text-xl font-mono tracking-[0.35em] text-navy-brand ${
                  error ? 'border-red-brand' : 'border-line focus:border-teal-brand'
                }`}
              />
              {error && (
                <p className="mt-2 text-xs font-medium text-red-dark flex items-start gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </p>
              )}
            </label>

            <button
              type="submit"
              className="w-full min-h-[50px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-[15px] font-bold transition-colors cursor-pointer"
            >
              Confirm & continue
            </button>

            <div className="flex items-center justify-between text-xs pt-1 gap-2">
              <button
                type="button"
                onClick={() => {
                  setStep('choose');
                  setError(null);
                }}
                className="text-ink-muted hover:text-navy-brand min-h-[36px] cursor-pointer"
              >
                Change email
              </button>

              {resendTimer > 0 && !expired ? (
                <span className="text-ink-subtle tabular-nums">
                  Resend in {resendTimer}s
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setExpired(false);
                    setError(null);
                    setCode('');
                    setResendTimer(30);
                  }}
                  className="font-semibold text-teal-dark hover:text-teal-hover min-h-[36px] cursor-pointer"
                >
                  Resend code
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setExpired(true);
                  setError('This code has expired. Tap Resend code to get a new one.');
                }}
                className="text-ink-subtle hover:text-navy-brand min-h-[36px] cursor-pointer"
              >
                Test expired
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

/* 3. Checkout / Submit Enquiry Page */
interface CheckoutPageProps {
  user: UserProfile;
  items: EnquiryLineItem[];
  selectedCar: SelectedCar | null;
  onSubmit: (payload: {
    customerName: string;
    phone: string;
    carBrand: string;
    carModel: string;
    carYear: string;
    message: string;
  }) => void;
  onBack: () => void;
}

export function CheckoutPage({ user, items, selectedCar, onSubmit, onBack }: CheckoutPageProps) {
  const firstPart = PARTS.find((p) => p.id === items[0]?.partId);
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState(
    selectedCar?.brand || firstPart?.fitment[0]?.brand || ''
  );
  const [carModel, setCarModel] = useState(
    selectedCar?.model || firstPart?.fitment[0]?.model || ''
  );
  const [carYear, setCarYear] = useState(
    selectedCar?.year || (firstPart?.fitment[0] ? String(firstPart.fitment[0].yearFrom) : '')
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const brands = getUniqueBrands();
  const models = getModelsForBrand(carBrand);
  const years = getYearsForSelection(carBrand, carModel);

  const enriched = items
    .map((line) => {
      const part = PARTS.find((p) => p.id === line.partId);
      if (!part) return null;
      return { line, part, price: line.unitPrice ?? part.price };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const total = enriched.reduce((sum, e) => sum + e.price * e.line.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Enter your full name.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) nextErrors.phone = 'Enter a valid 10-digit phone number.';
    if (!carBrand) nextErrors.carBrand = 'Choose your car brand.';
    if (!carModel) nextErrors.carModel = 'Choose your car model.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      customerName: name.trim(),
      phone: phone.trim(),
      carBrand,
      carModel,
      carYear,
      message: message.trim(),
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 pt-6 md:pt-10 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark mb-3 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> Back to My List
      </button>

      <h1 className="text-[26px] md:text-[34px] font-bold text-navy-brand tracking-tight mb-6">
        Send request
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 md:p-7 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-sm font-semibold text-navy-brand mb-1.5">Full name *</span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                }}
                placeholder="Your name"
                className={`w-full min-h-[48px] px-3.5 rounded-xl border bg-canvas focus:bg-white text-[16px] text-navy-brand ${
                  errors.name ? 'border-red-brand' : 'border-line focus:border-teal-brand'
                }`}
              />
              {errors.name && <p className="mt-1 text-xs text-red-dark font-medium">{errors.name}</p>}
            </label>

            <label className="block">
              <span className="block text-sm font-semibold text-navy-brand mb-1.5">Email</span>
              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full min-h-[48px] px-3.5 rounded-xl border border-line bg-canvas text-[15px] text-ink-muted"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-sm font-semibold text-navy-brand mb-1.5">
              WhatsApp phone *
            </span>
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
              }}
              placeholder="98100 00000"
              className={`w-full min-h-[48px] px-3.5 rounded-xl border bg-canvas focus:bg-white text-[16px] text-navy-brand tabular-nums ${
                errors.phone ? 'border-red-brand' : 'border-line focus:border-teal-brand'
              }`}
            />
            {errors.phone && <p className="mt-1 text-xs text-red-dark font-medium">{errors.phone}</p>}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="block text-sm font-semibold text-navy-brand mb-1.5">Car brand *</span>
              <select
                value={carBrand}
                onChange={(e) => {
                  setCarBrand(e.target.value);
                  setCarModel('');
                  setCarYear('');
                  if (errors.carBrand) setErrors((p) => ({ ...p, carBrand: '' }));
                }}
                className={`w-full min-h-[48px] px-3 rounded-xl border bg-canvas focus:bg-white text-[15px] text-navy-brand ${
                  errors.carBrand ? 'border-red-brand' : 'border-line focus:border-teal-brand'
                }`}
              >
                <option value="">Select brand</option>
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {errors.carBrand && <p className="mt-1 text-xs text-red-dark font-medium">{errors.carBrand}</p>}
            </label>

            <label className="block">
              <span className="block text-sm font-semibold text-navy-brand mb-1.5">Model *</span>
              <select
                value={carModel}
                onChange={(e) => {
                  setCarModel(e.target.value);
                  setCarYear('');
                  if (errors.carModel) setErrors((p) => ({ ...p, carModel: '' }));
                }}
                className={`w-full min-h-[48px] px-3 rounded-xl border bg-canvas focus:bg-white text-[15px] text-navy-brand ${
                  errors.carModel ? 'border-red-brand' : 'border-line focus:border-teal-brand'
                }`}
              >
                <option value="">Select model</option>
                {models.map((m) => (
                  <option key={`${m.brand}-${m.model}`} value={m.model}>{m.model}</option>
                ))}
              </select>
              {errors.carModel && <p className="mt-1 text-xs text-red-dark font-medium">{errors.carModel}</p>}
            </label>

            <label className="block">
              <span className="block text-sm font-semibold text-navy-brand mb-1.5">Year</span>
              <select
                value={carYear}
                onChange={(e) => setCarYear(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl border border-line bg-canvas focus:bg-white text-[15px] text-navy-brand focus:border-teal-brand"
              >
                <option value="">Any year</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>{y}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-sm font-semibold text-navy-brand mb-1.5">
              Optional message
            </span>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g., Delivery city, trim, or urgent fitment"
              className="w-full p-3.5 rounded-xl border border-line bg-canvas focus:bg-white focus:border-teal-brand text-[16px] text-navy-brand placeholder:text-ink-subtle"
            />
          </label>

          <button
            type="submit"
            className="w-full min-h-[52px] rounded-xl bg-red-dark hover:bg-red-hover text-white text-[15px] font-bold transition-colors cursor-pointer"
          >
            Submit request
          </button>
        </form>

        <aside className="lg:col-span-5 bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 md:p-6 space-y-4">
          <h2 className="text-base font-bold text-navy-brand">Item summary</h2>
          <div className="divide-y divide-line">
            {enriched.map(({ line, part, price }) => (
              <div key={getLineKey(line)} className="py-3 flex justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <div className="font-medium text-navy-brand line-clamp-2">{part.name}</div>
                  <div className="text-xs text-ink-subtle mt-0.5 tabular-nums">
                    {line.variantLabel ? `${line.variantLabel} · ` : ''}Qty {line.quantity}
                  </div>
                </div>
                <div className="font-semibold text-navy-brand tabular-nums shrink-0">
                  {formatINR(price * line.quantity)}
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-line flex justify-between items-baseline">
            <span className="text-sm font-semibold text-navy-brand">Estimated total</span>
            <span className="text-xl font-bold text-navy-brand tabular-nums">{formatINR(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* 4. Sent Screen */
interface SuccessPageProps {
  enquiry: SubmittedEnquiry;
  onViewMyEnquiries: () => void;
  onBackHome: () => void;
}

export function SuccessPage({ enquiry, onViewMyEnquiries, onBackHome }: SuccessPageProps) {
  const [copied, setCopied] = useState(false);
  const waUrl = buildEnquiryWhatsAppUrl(enquiry);
  const messagePreview = buildEnquiryWhatsAppMessage(enquiry);

  const handleCopy = () => {
    navigator.clipboard?.writeText(messagePreview).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 pt-10 md:pt-16 pb-16">
      <div className="bg-white rounded-3xl shadow-[var(--shadow-card)] p-6 md:p-9 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-teal-tint text-teal-dark flex items-center justify-center mx-auto">
          <Check className="w-7 h-7" strokeWidth={2.5} />
        </div>

        <div>
          <h1 className="text-2xl md:text-[28px] font-bold text-navy-brand tracking-tight">
            Request {enquiry.number} saved
          </h1>
          <p className="text-[15px] text-ink-muted mt-2">
            Tap Send inside WhatsApp so we get it.
          </p>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[56px] rounded-2xl bg-red-dark hover:bg-red-hover text-white text-base font-bold inline-flex items-center justify-center gap-2.5 shadow-lg shadow-red-brand/15 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Send on WhatsApp
        </a>

        <div className="text-left bg-canvas rounded-2xl p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-muted">WhatsApp message preview</span>
            <button
              type="button"
              onClick={handleCopy}
              className="text-xs font-semibold text-teal-dark hover:text-teal-hover inline-flex items-center gap-1 cursor-pointer min-h-[32px]"
            >
              {copied ? <><Check className="w-3.5 h-3.5" /> Copied</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
            </button>
          </div>
          <pre className="whitespace-pre-wrap text-xs text-navy-brand font-mono leading-relaxed">
            {messagePreview}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={onViewMyEnquiries}
            className="flex-1 min-h-[46px] rounded-xl border border-line text-sm font-semibold text-navy-brand hover:bg-canvas cursor-pointer"
          >
            My Requests
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="flex-1 min-h-[46px] rounded-xl bg-teal-tint text-teal-dark hover:bg-teal-dark hover:text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

/* 5. My Enquiries Page */
interface MyEnquiriesPageProps {
  user: UserProfile;
  enquiries: SubmittedEnquiry[];
  onLogout: () => void;
  onBrowseCatalogue: () => void;
  onReorder: (enquiry: SubmittedEnquiry) => void;
}

export function MyEnquiriesPage({
  user,
  enquiries,
  onLogout,
  onBrowseCatalogue,
  onReorder,
}: MyEnquiriesPageProps) {
  const statusColor = (status: EnquiryStatus) => {
    switch (status) {
      case EnquiryStatus.Confirmed:
      case EnquiryStatus.Contacted:
        return 'text-teal-dark';
      case EnquiryStatus.Cancelled:
        return 'text-red-dark';
      case EnquiryStatus.Closed:
        return 'text-ink-subtle';
      default:
        return 'text-navy-brand';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 pt-6 md:pt-10 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="text-[26px] md:text-[34px] font-bold text-navy-brand tracking-tight">
            My Requests
          </h1>
          <p className="text-sm text-ink-muted mt-1">
            Signed in as <strong className="text-navy-brand">{user.email}</strong>
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="min-h-[44px] px-4 rounded-xl border border-line bg-white hover:bg-canvas text-sm font-semibold text-navy-brand inline-flex items-center gap-2 self-start cursor-pointer"
        >
          <LogOut className="w-4 h-4 text-ink-subtle" /> Sign out
        </button>
      </div>

      {enquiries.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-8 md:p-12 text-center">
          <ClipboardList className="w-9 h-9 text-ink-subtle mx-auto mb-3" strokeWidth={1.6} />
          <h2 className="text-lg font-bold text-navy-brand">No enquiries yet</h2>
          <p className="text-sm text-ink-muted mt-1">
            Enquiries you save for WhatsApp will appear here.
          </p>
          <button
            type="button"
            onClick={onBrowseCatalogue}
            className="mt-5 min-h-[46px] px-6 rounded-xl bg-red-dark text-white text-sm font-bold cursor-pointer"
          >
            Browse parts
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((enq) => (
            <div key={enq.number} className="bg-white rounded-2xl shadow-[var(--shadow-card)] p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-line">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="font-mono text-base font-bold text-navy-brand">
                      {enq.number}
                    </span>
                    <span aria-hidden="true" className="text-ink-subtle">·</span>
                    <span className="text-sm text-ink-muted tabular-nums">
                      {formatReadableDate(enq.date)}
                    </span>
                  </div>
                  <div className="text-xs text-ink-subtle mt-1">
                    {enq.carBrand} {enq.carModel} {enq.carYear}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className={`text-xs font-bold ${statusColor(enq.status)}`}>
                    Status: {enq.status}
                  </span>
                  <span className="text-base font-bold text-navy-brand tabular-nums">
                    {formatINR(enq.estimatedTotal)}
                  </span>
                </div>
              </div>

              <ul className="mt-3.5 space-y-1.5 text-sm text-ink-muted">
                {enq.items.map((item) => (
                  <li key={`${enq.number}-${item.sku}`} className="flex justify-between gap-4">
                    <span className="min-w-0 truncate">
                      {item.name} <span className="text-ink-subtle">× {item.quantity}</span>
                    </span>
                    <span className="tabular-nums text-navy-brand font-medium shrink-0">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 pt-3 border-t border-line flex flex-wrap justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => onReorder(enq)}
                  className="min-h-[44px] px-4 rounded-xl bg-red-dark hover:bg-red-hover text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Order again
                </button>
                <a
                  href={buildEnquiryWhatsAppUrl(enq)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 rounded-xl bg-teal-tint text-teal-dark hover:bg-teal-dark hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send again on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
