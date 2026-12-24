import { BrandLogo } from './BrandLogo';
import { DISPLAY_CITY, DISPLAY_EMAIL, DISPLAY_PHONE } from '../utils/format';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-navy-brand text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <BrandLogo inverted onClick={() => onNavigate('home')} />
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Sasta Genuine Car Parts, Seedha Ghar Tak! Browse genuine car parts, build an enquiry list, and send it straight to our Delhi team on WhatsApp.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Parts</h3>
            <ul className="space-y-1">
              {(
                [
                  ['All Parts', 'catalogue'],
                  ['My List', 'enquiry'],
                  ['My Requests', 'my-enquiries'],
                  ['Design System & States', 'design-system'],
                ] as [string, PageRoute][]
              ).map(([label, target]) => (
                <li key={target}>
                  <button
                    type="button"
                    onClick={() => onNavigate(target)}
                    className="min-h-[40px] md:min-h-[34px] text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Help & Info</h3>
            <ul className="space-y-1">
              {(
                [
                  ['About Us', 'about'],
                  ['Contact', 'contact'],
                  ['Returns & Fit Check', 'returns'],
                  ['Privacy Policy', 'privacy'],
                  ['Terms of Use', 'terms'],
                ] as [string, PageRoute][]
              ).map(([label, target]) => (
                <li key={target}>
                  <button
                    type="button"
                    onClick={() => onNavigate(target)}
                    className="min-h-[40px] md:min-h-[34px] text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Reach Our Team</h3>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="tabular-nums">{DISPLAY_PHONE}</div>
              <div>{DISPLAY_EMAIL}</div>
              <div>{DISPLAY_CITY}</div>
              <div className="pt-2 text-xs text-slate-400">
                Mon – Sat · 10:00 AM to 7:00 PM IST
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <span>© 2026 The Auto Bazaar. All rights reserved.</span>
          <span>No online payment · Stock & delivery confirmed on WhatsApp</span>
        </div>
      </div>
    </footer>
  );
}
