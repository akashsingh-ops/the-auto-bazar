import { Menu, X, ClipboardList } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from './BrandLogo';
import type { PageRoute, SelectedCar, UserProfile } from '../types';

interface HeaderProps {
  route: PageRoute;
  enquiryCount: number;
  selectedCar: SelectedCar | null;
  user: UserProfile | null;
  onNavigate: (route: PageRoute) => void;
  onClearCar: () => void;
  onLogout: () => void;
}

export function Header({
  route,
  enquiryCount,
  selectedCar,
  user,
  onNavigate,
  onClearCar,
  onLogout,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { label: string; target: PageRoute }[] = [
    { label: 'Home', target: 'home' },
    { label: 'All Parts', target: 'catalogue' },
    { label: 'My Requests', target: 'my-enquiries' },
    { label: 'Contact', target: 'contact' },
  ];

  const handleNav = (target: PageRoute) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-14 md:h-[68px] bg-white/95 backdrop-blur-md border-b border-line">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Brand mark */}
          <BrandLogo onClick={() => handleNav('home')} />

          {/* Zone 2: Desktop concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted" aria-label="Main navigation">
            {navItems.map((item) => {
              const active =
                route === item.target ||
                (item.target === 'catalogue' && (route === 'car' || route === 'product'));
              return (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleNav(item.target)}
                  className={`py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                    active
                      ? 'text-navy-brand border-teal-brand font-semibold'
                      : 'border-transparent hover:text-navy-brand hover:border-line'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu trigger on small screens) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('enquiry')}
              className="min-h-[44px] px-3.5 md:px-5 rounded-xl bg-navy-brand hover:bg-navy-soft text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              aria-label={`Open my list with ${enquiryCount} items`}
            >
              <ClipboardList className="w-4 h-4 shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">My List</span>
              <span className="tabular-nums font-semibold">({enquiryCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-navy-brand hover:bg-canvas transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end animate-fade-in">
          <div
            className="absolute inset-0 bg-navy-brand/50 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-[300px] max-w-[85vw] h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="h-14 px-4 flex items-center justify-between border-b border-line">
                <span className="text-base font-bold text-navy-brand">Menu</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-navy-brand hover:bg-canvas cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selectedCar && selectedCar.model && (
                <div className="mx-4 mt-4 p-3.5 rounded-xl bg-teal-tint">
                  <div className="text-xs text-ink-muted">Saved car</div>
                  <div className="text-sm font-semibold text-navy-brand mt-0.5">
                    {selectedCar.brand} {selectedCar.model}{' '}
                    {selectedCar.year ? `(${selectedCar.year})` : ''}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClearCar();
                      setMenuOpen(false);
                    }}
                    className="mt-1.5 text-xs font-semibold text-teal-brand hover:text-teal-hover cursor-pointer"
                  >
                    Change car
                  </button>
                </div>
              )}

              <nav className="p-3 space-y-1" aria-label="Mobile menu">
                {navItems.map((item) => {
                  const active = route === item.target;
                  return (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => handleNav(item.target)}
                      className={`w-full min-h-[48px] px-4 rounded-xl text-left text-[15px] font-medium flex items-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-teal-tint text-teal-brand font-semibold'
                          : 'text-navy-brand hover:bg-canvas'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleNav('enquiry')}
                  className="w-full min-h-[48px] px-4 rounded-xl text-left text-[15px] font-medium flex items-center justify-between text-navy-brand hover:bg-canvas cursor-pointer"
                >
                  <span>My List</span>
                  <span className="tabular-nums text-sm font-semibold text-teal-brand">
                    {enquiryCount}
                  </span>
                </button>
              </nav>

              <div className="mx-4 my-2 border-t border-line" />

              <div className="p-3 space-y-0.5">
                <div className="px-4 py-1.5 text-xs font-semibold text-ink-subtle">Information</div>
                {(
                  [
                    ['About', 'about'],
                    ['Returns Policy', 'returns'],
                    ['Privacy Policy', 'privacy'],
                    ['Terms of Use', 'terms'],
                    ['Design System & States', 'design-system'],
                  ] as [string, PageRoute][]
                ).map(([label, target]) => (
                  <button
                    key={target}
                    type="button"
                    onClick={() => handleNav(target)}
                    className="w-full min-h-[44px] px-4 rounded-xl text-left text-sm text-ink-muted hover:text-navy-brand hover:bg-canvas transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-line">
              {user ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-navy-brand truncate">{user.name}</div>
                    <div className="text-xs text-ink-subtle truncate">{user.email}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setMenuOpen(false);
                    }}
                    className="min-h-[44px] px-3 text-xs font-semibold text-teal-brand hover:text-teal-hover whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav('login')}
                  className="w-full min-h-[48px] rounded-xl bg-teal-brand hover:bg-teal-hover text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Login to send request
                </button>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
