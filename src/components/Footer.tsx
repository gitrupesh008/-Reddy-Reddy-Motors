import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { DealershipSettings } from '../types';
import { ARENA_LOGO_IMAGE } from '../data/defaultData';
import { buildTelUrl, buildWhatsappUrl, formatIndianPhone } from '../utils/links';

export type LegalTab = 'privacy' | 'terms' | 'disclaimer';

interface FooterProps {
  settings: DealershipSettings;
  onNavigate: (path: string) => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function Footer({ settings, onNavigate, onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  const navLink = (label: string, path: string) => (
    <a
      href={path}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(path);
      }}
      className="text-[14px] text-slate-300 hover:text-white transition-colors"
    >
      {label}
    </a>
  );

  return (
    <footer className="bg-[#0D1B3E] text-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 - About Us */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 bg-white rounded-md px-3 py-2">
              <img
                src={ARENA_LOGO_IMAGE}
                alt="Maruti Suzuki ARENA"
                className="h-8 w-auto object-contain"
              />
            </div>
            <h3 className="font-display text-[18px] font-semibold tracking-tight text-white">
              Reddy &amp; Reddy Motors
            </h3>
            <p className="text-[14px] leading-relaxed text-slate-300">
              Reddy &amp; Reddy Motors is an authorized Maruti Suzuki ARENA dealership in Eluru, committed to customer satisfaction and automotive excellence.
            </p>
            <p className="text-[12px] text-slate-400">
              Trust · Transparency · Customer Satisfaction
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h4 className="font-display text-[15px] font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              <li>{navLink('Home', '/')}</li>
              <li>{navLink('About Us', '/about')}</li>
              <li>{navLink('Our Cars', '/cars')}</li>
              <li>{navLink('Services', '/services')}</li>
              <li>{navLink('Gallery', '/gallery')}</li>
              <li>{navLink('Contact Us', '/contact')}</li>
              <li>{navLink('Book a Test Drive', '/test-drive')}</li>
              <li>{navLink('Get On-Road Price', '/on-road-price')}</li>
            </ul>
          </div>

          {/* Column 3 - Our Services */}
          <div>
            <h4 className="font-display text-[15px] font-semibold text-white mb-4">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              <li>{navLink('Car Sales', '/cars')}</li>
              <li>{navLink('Car Finance', '/finance')}</li>
              <li>{navLink('Car Insurance', '/finance')}</li>
              <li>{navLink('Vehicle Exchange', '/services')}</li>
              <li>{navLink('Authorized Service', '/services')}</li>
              <li>{navLink('Genuine Spare Parts', '/services')}</li>
            </ul>
          </div>

          {/* Column 4 - Contact Information (Showroom Address) */}
          <div className="space-y-3">
            <h4 className="font-display text-[15px] font-semibold text-white mb-4">
              Showroom Contact (Eluru)
            </h4>
            <div className="flex items-start gap-2.5 text-[14px] text-slate-300 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
              <div>
                <p className="font-medium text-white">Vatluru Showroom</p>
                <p>{settings.showroomAddressLine1},</p>
                <p>{settings.showroomAddressLine2},</p>
                <p>{settings.showroomCityStatePin}</p>
                <p className="text-[13px] text-slate-400 mt-1">
                  Landmark: {settings.showroomLandmark}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-[14px] text-slate-300">
              <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <a
                href={buildTelUrl(settings.salesPhone)}
                className="hover:text-white transition-colors tabular-nums"
              >
                Sales: {formatIndianPhone(settings.salesPhone)}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[14px] text-slate-300">
              <Phone className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <a
                href={buildTelUrl(settings.servicePhone)}
                className="hover:text-white transition-colors tabular-nums"
              >
                Service: {formatIndianPhone(settings.servicePhone)}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[14px] text-slate-300">
              <MessageCircle className="w-4 h-4 text-[#4ADE80] shrink-0" />
              <a
                href={buildWhatsappUrl(settings.whatsappNumber, settings.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors tabular-nums"
              >
                WhatsApp: {formatIndianPhone(settings.whatsappNumber)}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[14px] text-slate-300">
              <Mail className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <a
                href={`mailto:${settings.email}`}
                className="hover:text-white transition-colors break-all"
              >
                {settings.email}
              </a>
            </div>
          </div>
        </div>

        {/* Legal & Trade Information (strictly separated from Showroom Location) */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-[12px] text-slate-400 leading-relaxed">
            <div>
              <p className="font-semibold text-slate-200 mb-1">
                Legal &amp; Registered Business Information
              </p>
              <p>
                Legal Name: {settings.legalName} · Trade Name: {settings.tradeName} · Constitution: {settings.constitution}
              </p>
              <p className="mt-0.5">
                Registered Principal Place of Business (Not the Showroom):{' '}
                {settings.registeredAddressLine1}, {settings.registeredAddressLine2},{' '}
                {settings.registeredCityStatePin}
              </p>
            </div>
            <div className="lg:text-right flex flex-col lg:items-end justify-between gap-2">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-white transition-colors"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('disclaimer')}
                  className="hover:text-white transition-colors"
                >
                  Disclaimer
                </button>
                <a
                  href="/admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/admin');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Dealer Admin
                </a>
              </div>
              <p className="text-slate-400">
                © {year} {settings.legalName}. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
