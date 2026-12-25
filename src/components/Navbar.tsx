import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ARENA_LOGO_IMAGE } from '../data/defaultData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Cars', path: '/cars' },
  { label: 'Services', path: '/services' },
  { label: 'Finance', path: '/finance' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact Us', path: '/contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/');
          }}
          className="flex items-center gap-3 shrink-0 whitespace-nowrap group"
          aria-label="Reddy & Reddy Motors Home"
        >
          <img
            src={ARENA_LOGO_IMAGE}
            alt="Maruti Suzuki ARENA"
            className="h-9 w-auto object-contain shrink-0"
          />
          <span className="font-display font-bold text-[17px] lg:text-[18px] tracking-tight text-[#0D1B3E] whitespace-nowrap shrink-0 group-hover:text-[#1B3B96] transition-colors">
            Reddy &amp; Reddy Motors
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.path === '/'
                ? currentPath === '/'
                : currentPath === link.path || currentPath.startsWith(`${link.path}/`);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.path);
                }}
                className={`relative py-1 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#1B3B96] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#1B3B96]'
                    : 'text-[#334155] hover:text-[#1B3B96]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/test-drive"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/test-drive');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-[13px] font-semibold text-white bg-[#1B3B96] hover:bg-[#142D73] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Book a Test Drive
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2E8F0] text-[#0D1B3E] hover:bg-[#F4F6F9] transition-colors shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E2E8F0] shadow-lg">
          <nav
            aria-label="Mobile navigation"
            className="max-w-[1320px] mx-auto px-4 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.path === '/'
                  ? currentPath === '/'
                  : currentPath === link.path || currentPath.startsWith(`${link.path}/`);
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.path);
                  }}
                  className={`px-3 py-3 text-[15px] font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#EEF2FF] text-[#1B3B96]'
                      : 'text-[#1E293B] hover:bg-[#F4F6F9]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E2E8F0] flex flex-col gap-2">
              <a
                href="/test-drive"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/test-drive');
                }}
                className="w-full inline-flex items-center justify-center px-4 py-3 text-[14px] font-semibold text-white bg-[#1B3B96] hover:bg-[#142D73] rounded-md transition-colors"
              >
                Book a Test Drive
              </a>
              <a
                href="/on-road-price"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/on-road-price');
                }}
                className="w-full inline-flex items-center justify-center px-4 py-3 text-[14px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md transition-colors"
              >
                Get On-Road Price
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
