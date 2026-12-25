import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DealershipSettings } from '../types';
import { LegalTab } from './Footer';

interface LegalModalProps {
  activeTab: LegalTab | null;
  settings: DealershipSettings;
  onClose: () => void;
  onSwitchTab: (tab: LegalTab) => void;
}

export function LegalModal({ activeTab, settings, onClose, onSwitchTab }: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white rounded-lg border border-[#E2E8F0] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#F4F6F9] rounded-md">
            {(
              [
                ['privacy', 'Privacy Policy'],
                ['terms', 'Terms & Conditions'],
                ['disclaimer', 'Disclaimer'],
              ] as [LegalTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onSwitchTab(key)}
                className={`px-3 py-1.5 text-[12px] font-semibold rounded transition-colors whitespace-nowrap ${
                  activeTab === key
                    ? 'bg-white text-[#0D1B3E] shadow-sm'
                    : 'text-[#475569] hover:text-[#0D1B3E]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#475569] hover:bg-[#F4F6F9]"
            aria-label="Close legal information dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-[14px] leading-relaxed text-[#334155]">
          {activeTab === 'privacy' && (
            <>
              <h2 id="legal-modal-title" className="font-display text-[22px] font-bold text-[#0D1B3E]">
                Privacy Policy
              </h2>
              <p>
                {settings.legalName} respects your privacy. Personal details submitted through our Test Drive, On-Road Price, Finance, Service, Exchange, or Contact forms (including name, mobile number, email address, and vehicle preferences) are used solely to respond to your enquiry and provide dealership support.
              </p>
              <p>
                We do not sell your personal enquiry information to unrelated third parties. Information may be shared with authorized financing, insurance, or Maruti Suzuki representatives only when required to fulfil a service you specifically requested.
              </p>
              <p>
                To update or request removal of your enquiry details, please contact us at{' '}
                <a href={`mailto:${settings.email}`} className="text-[#1B3B96] underline">
                  {settings.email}
                </a>
                .
              </p>
            </>
          )}

          {activeTab === 'terms' && (
            <>
              <h2 id="legal-modal-title" className="font-display text-[22px] font-bold text-[#0D1B3E]">
                Terms &amp; Conditions
              </h2>
              <p>
                All vehicle bookings, deliveries, finance applications, insurance policies, exchange evaluations, and service appointments are subject to formal showroom verification, applicable taxes, lender/insurer terms, and current manufacturer policies.
              </p>
              <p>
                Legal Name: {settings.legalName} ({settings.constitution}). Registered Principal Place of Business:{' '}
                {settings.registeredAddressLine1}, {settings.registeredAddressLine2},{' '}
                {settings.registeredCityStatePin}.
              </p>
              <p>
                Operational Showroom Address: {settings.showroomAddressLine1},{' '}
                {settings.showroomAddressLine2}, {settings.showroomCityStatePin}.
              </p>
            </>
          )}

          {activeTab === 'disclaimer' && (
            <>
              <h2 id="legal-modal-title" className="font-display text-[22px] font-bold text-[#0D1B3E]">
                Disclaimer
              </h2>
              <p>
                Indicative ex-showroom price ranges, engine summaries, fuel options, and transmissions shown on this website are for general informational reference and may vary by variant, model year, location, and manufacturer revisions. Final on-road prices in Eluru are confirmed only via an official dealership quotation.
              </p>
              <p>
                EMI calculator outputs are illustrative estimates only and do not constitute a loan offer, guaranteed approval, or quoted interest rate. Actual loan eligibility and rates are determined by participating banks or financial institutions.
              </p>
              <p>
                Studio vehicle profile illustrations are representative previews until verified showroom photographs are uploaded via the Dealer Admin panel.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
