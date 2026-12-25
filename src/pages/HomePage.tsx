import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Wrench,
  RefreshCw,
  IndianRupee,
  Check,
  X,
} from 'lucide-react';
import { DealershipSettings, VehicleModel } from '../types';
import {
  FAQ_ITEMS,
  GALLERY_ITEMS,
  HERO_SHOWROOM_IMAGE,
  SERVICE_WORKSHOP_IMAGE,
} from '../data/defaultData';
import { VehicleCard } from '../components/VehicleCard';
import { EnquiryForm } from '../components/EnquiryForm';
import { VehicleIllustration } from '../components/VehicleIllustration';
import { SeoHead } from '../components/SeoHead';
import { buildTelUrl, buildWhatsappUrl, formatIndianPhone } from '../utils/links';

interface HomePageProps {
  settings: DealershipSettings;
  vehicles: VehicleModel[];
  onNavigate: (path: string, preselectedModel?: string) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Authorized Maruti Suzuki ARENA Dealership',
    detail: 'Official retail, delivery, and ownership guidance backed by Maruti Suzuki standards in Eluru.',
  },
  {
    number: '02',
    title: 'Transparent Pricing and Guidance',
    detail: 'Clear ex-showroom to on-road cost breakdowns with zero surprise charges or hidden terms.',
  },
  {
    number: '03',
    title: 'Customer-Focused Sales Team',
    detail: 'Friendly, knowledgeable advisors helping you compare variants, fuels, and transmissions.',
  },
  {
    number: '04',
    title: 'Hassle-Free Finance Assistance',
    detail: 'Step-by-step documentation guidance for customized car loans and insurance renewals.',
  },
  {
    number: '05',
    title: 'Genuine Spare Parts',
    detail: 'Authorized Maruti Suzuki genuine parts supporting reliability, fitment, and warranty compliance.',
  },
  {
    number: '06',
    title: 'Professional Vehicle Servicing',
    detail: 'Certified technicians and diagnostic tools for periodic maintenance and repairs.',
  },
  {
    number: '07',
    title: 'Convenient Car Exchange Options',
    detail: 'Transparent pre-owned vehicle valuation and smooth upgrade pathways through True Value.',
  },
];

export function HomePage({ settings, vehicles, onNavigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const featuredVehicles = vehicles.filter((v) => v.featured).slice(0, 4);
  const activeLightbox = lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <>
      <SeoHead
        title="Reddy & Reddy Motors – Maruti Suzuki ARENA Eluru"
        description="Authorized Maruti Suzuki ARENA dealership on Old NH-5 Road, Vatluru, Eluru. Explore Brezza, Swift, Dzire, Ertiga, WagonR, Celerio, Alto K10 & Eeco, book test drives, and request on-road prices."
        path="/"
      />

      {/* 1. Hero Banner */}
      <section className="relative bg-[#0D1B3E] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_SHOWROOM_IMAGE}
            alt="Reddy & Reddy Motors Maruti Suzuki ARENA Showroom in Vatluru, Eluru"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0A1633]/92 via-[#0D1B3E]/80 to-[#0D1B3E]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
          <div className="max-w-2xl space-y-5">
            <p className="text-[14px] font-medium text-[#93C5FD] tracking-normal">
              Authorized Maruti Suzuki ARENA Dealership · Vatluru, Eluru
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              Welcome to Reddy &amp; Reddy Motors.
            </h1>
            <p className="font-display text-[clamp(1.25rem,2.2vw,1.65rem)] font-medium text-slate-100 leading-snug">
              Your Authorized Maruti Suzuki ARENA Dealership in Eluru.
            </p>
            <p className="text-[16px] leading-relaxed text-slate-200 max-w-[60ch]">
              Discover your dream car with Reddy &amp; Reddy Motors. Experience the perfect combination of style, performance, reliability, and exceptional customer service.
            </p>

            <p className="inline-flex items-start gap-2 text-[14px] text-slate-200 pt-1">
              <MapPin className="w-4 h-4 text-[#60A5FA] shrink-0 mt-1" />
              <span>
                Located on Old NH-5, beside Sir C.R. Reddy Women&apos;s College, Vatluru, Eluru.
              </span>
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/test-drive')}
                className="px-6 py-3 text-[14px] font-semibold bg-[#1D56D8] hover:bg-[#1645B5] text-white rounded-md transition-colors whitespace-nowrap"
              >
                Book a Test Drive
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/cars')}
                className="px-6 py-3 text-[14px] font-semibold bg-white text-[#0D1B3E] hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
              >
                Explore Our Cars
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/on-road-price')}
                className="px-5 py-3 text-[14px] font-semibold border border-white/60 text-white hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
              >
                Get On-Road Price
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-5 py-3 text-[14px] font-semibold text-slate-100 underline underline-offset-4 hover:text-white transition-colors whitespace-nowrap"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Strip */}
      <section className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <a
            href={buildTelUrl(settings.salesPhone)}
            className="flex items-center gap-3 text-[#0D1B3E] hover:text-[#1B3B96] transition-colors"
          >
            <Phone className="w-5 h-5 text-[#1B3B96] shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B]">Sales Enquiry</p>
              <p className="text-[14px] font-semibold tabular-nums truncate">
                {formatIndianPhone(settings.salesPhone)}
              </p>
            </div>
          </a>
          <a
            href={buildWhatsappUrl(settings.whatsappNumber, settings.defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#0D1B3E] hover:text-[#15803D] transition-colors"
          >
            <MessageCircle className="w-5 h-5 text-[#15803D] shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B]">WhatsApp Support</p>
              <p className="text-[14px] font-semibold tabular-nums truncate">
                {formatIndianPhone(settings.whatsappNumber)}
              </p>
            </div>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="flex items-center gap-3 text-left text-[#0D1B3E] hover:text-[#1B3B96] transition-colors"
          >
            <Wrench className="w-5 h-5 text-[#1B3B96] shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B]">Authorized Workshop</p>
              <p className="text-[14px] font-semibold truncate">Schedule Service</p>
            </div>
          </button>
          <a
            href={settings.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-[#0D1B3E] hover:text-[#1B3B96] transition-colors"
          >
            <Navigation className="w-5 h-5 text-[#1B3B96] shrink-0" />
            <div className="min-w-0">
              <p className="text-[12px] text-[#64748B]">Visit Showroom</p>
              <p className="text-[14px] font-semibold truncate">Get Directions</p>
            </div>
          </a>
        </div>
      </section>

      {/* 2. About Reddy & Reddy Motors */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-[13px] font-semibold text-[#1B3B96]">About Our Dealership</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#0D1B3E] tracking-tight leading-tight">
              Welcome to Reddy &amp; Reddy Motors
            </h2>
            <p className="text-[16px] leading-relaxed text-[#334155]">
              Reddy &amp; Reddy Motors is an authorized Maruti Suzuki ARENA dealership in Eluru, committed to delivering an exceptional car-buying and ownership experience.
            </p>
            <p className="text-[16px] leading-relaxed text-[#475569]">
              We believe in transparency, customer satisfaction, and automotive excellence. From selecting your dream car to financing, insurance, servicing, and vehicle exchange, our team is dedicated to supporting you at every step of your journey.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md transition-colors"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4 bg-[#F4F6F9] p-6 sm:p-8 rounded-lg border border-[#E2E8F0]">
            {[
              { title: 'Trust', desc: 'Authorized Maruti Suzuki ARENA showroom serving Eluru and West Godavari.' },
              { title: 'Transparency', desc: 'Clear quotations, upfront road-tax guidance, and honest documentation support.' },
              { title: 'Customer Satisfaction', desc: 'Long-term ownership care across sales, insurance, service, and exchange.' },
            ].map((pillar) => (
              <div key={pillar.title} className="pb-4 border-b border-[#E2E8F0] last:border-b-0 last:pb-0">
                <h3 className="font-display text-[18px] font-semibold text-[#0D1B3E] mb-1">
                  {pillar.title}
                </h3>
                <p className="text-[14px] text-[#475569] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Maruti Suzuki ARENA Cars */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[#1B3B96]">Maruti Suzuki ARENA Lineup</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#0D1B3E] tracking-tight">
                Featured Maruti Suzuki Cars
              </h2>
              <p className="text-[15px] text-[#475569] max-w-[60ch]">
                Explore popular models available for enquiry and test drive in Eluru. Indicative starting ranges can be confirmed with our sales advisors.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/cars')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#0D1B3E] hover:bg-[#1B3B96] rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>View All 8 Models</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.slug}
                vehicle={vehicle}
                onExplore={(slug) => onNavigate(`/cars/${slug}`)}
                onGetPrice={(model) => onNavigate('/on-road-price', model)}
                onBookTestDrive={(model) => onNavigate('/test-drive', model)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-12">
            <p className="text-[13px] font-semibold text-[#1B3B96]">Why Choose Us</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#0D1B3E] tracking-tight">
              Built Around Honest Guidance &amp; Care
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number} className="pt-5 border-t border-[#E2E8F0]">
                <p className="text-[13px] font-semibold text-[#1B3B96] tabular-nums mb-2">
                  {item.number}.
                </p>
                <h3 className="font-display text-[17px] font-semibold text-[#0D1B3E] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] text-[#475569] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Services */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[13px] font-semibold text-[#1B3B96]">What We Offer</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#0D1B3E] tracking-tight">
                Complete Sales &amp; Ownership Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1B3B96] hover:text-[#142D73] whitespace-nowrap"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Highlighted Authorized Service card with real workshop photography */}
            <div className="bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#E2E8F0]">
                <img
                  src={SERVICE_WORKSHOP_IMAGE}
                  alt="Authorized Maruti Suzuki service workshop bay with trained technician"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <h3 className="font-display text-[22px] font-semibold text-[#0D1B3E] mb-2">
                  Authorized Service &amp; Genuine Spare Parts
                </h3>
                <p className="text-[15px] text-[#475569] leading-relaxed mb-5">
                  Keep your vehicle dependable with certified technicians, periodic maintenance, inspections, repair support, and genuine Maruti Suzuki spare parts.
                </p>
                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-white bg-[#1B3B96] hover:bg-[#142D73] rounded-md transition-colors"
                  >
                    <span>Schedule Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Secondary 3 service pillars stacked cleanly */}
            <div className="grid grid-cols-1 gap-6">
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <ShieldCheck className="w-6 h-6 text-[#1B3B96] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[19px] font-semibold text-[#0D1B3E] mb-1.5">
                      Complete ARENA Vehicle Lineup
                    </h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed mb-3">
                      Explore Brezza, Swift, Dzire, Ertiga, WagonR, Celerio, Alto K10, and Eeco matched to your lifestyle and budget.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/cars')}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1B3B96] hover:underline"
                    >
                      <span>Browse Models</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <IndianRupee className="w-6 h-6 text-[#1B3B96] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[19px] font-semibold text-[#0D1B3E] mb-1.5">
                      Hassle-Free Finance &amp; Insurance
                    </h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed mb-3">
                      Guidance on customized loan options, EMI planning, new insurance, and renewals. Final rates and approvals depend on lender eligibility.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/finance')}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1B3B96] hover:underline"
                    >
                      <span>Finance Inquiry &amp; EMI Estimator</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  <RefreshCw className="w-6 h-6 text-[#1B3B96] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-[19px] font-semibold text-[#0D1B3E] mb-1.5">
                      Car Exchange &amp; Maruti Suzuki True Value
                    </h3>
                    <p className="text-[14px] text-[#475569] leading-relaxed mb-3">
                      Receive fair, transparent pre-owned vehicle evaluation and straightforward assistance when upgrading to your new car.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1B3B96] hover:underline"
                    >
                      <span>Exchange Your Car</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Book Your Test Drive Band */}
      <section className="py-16 sm:py-20 bg-[#0D1B3E] text-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[13px] font-semibold text-[#93C5FD]">Book Your Test Drive</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight leading-tight">
              Experience Your Preferred Car in Eluru
            </h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Reserve a convenient slot at our Vatluru showroom or request doorstep assistance around Eluru. Our team confirms every booking directly by phone.
            </p>
            <ul className="space-y-2 pt-2 text-[14px] text-slate-200">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>Compare petrol, CNG, manual, and AMT options</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>Direct confirmation from Reddy &amp; Reddy Motors</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span>Zero obligation on-road quote available on request</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 bg-white/5 border border-white/15 rounded-lg p-6 sm:p-8">
            <EnquiryForm
              category="test_drive"
              vehicles={vehicles}
              submitLabel="Book My Test Drive"
              sourcePage="/"
              compact
              darkSurface
            />
          </div>
        </div>
      </section>

      {/* 7 & 8. Finance & Insurance + Exchange & True Value */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-8 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-[13px] font-semibold text-[#1B3B96]">Finance &amp; Insurance</p>
              <h2 className="font-display text-[26px] font-bold text-[#0D1B3E] tracking-tight">
                Structured Loan &amp; Policy Support
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Our finance desk helps you evaluate customized loan tenures, EMI estimates, new car insurance policies, and timely renewals without confusing jargon.
              </p>
              <p className="text-[13px] text-[#64748B]">
                Note: Approvals and interest rates depend on applicant eligibility and prevailing lender terms.
              </p>
            </div>
            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('/finance')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md transition-colors"
              >
                <span>Open Finance &amp; EMI Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-8 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-[13px] font-semibold text-[#1B3B96]">True Value Exchange</p>
              <h2 className="font-display text-[26px] font-bold text-[#0D1B3E] tracking-tight">
                Upgrade Smoothly With Fair Exchange
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Bring your current vehicle for an inspection and transparent evaluation. Apply its exchange value directly toward your next Maruti Suzuki ARENA car.
              </p>
              <p className="text-[13px] text-[#64748B]">
                Valuation is completed after physical inspection and verification of vehicle documents.
              </p>
            </div>
            <div className="pt-6">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md transition-colors"
              >
                <span>Request Exchange Evaluation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials (Transparent — No Fabricated Reviews) */}
      <section className="py-16 bg-[#F4F6F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-[13px] font-semibold text-[#1B3B96]">Customer Stories</p>
            <h2 className="font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-bold text-[#0D1B3E] tracking-tight">
              Verified Customer Reviews Coming Soon
            </h2>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              We publish only genuine, permissioned feedback from Reddy &amp; Reddy Motors customers in Eluru — never synthetic ratings or placeholder quotes. Visit our Google Maps listing to view or share your experience after visiting our showroom.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold text-white bg-[#1B3B96] hover:bg-[#142D73] rounded-md transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" />
              <span>View on Google Maps</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-semibold text-[#0D1B3E] bg-white border border-[#CBD5E1] hover:border-[#1B3B96] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Share Feedback</span>
            </button>
          </div>
        </div>
      </section>

      {/* 10. Dealership Gallery Preview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[#1B3B96]">Gallery</p>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[#0D1B3E] tracking-tight">
                Showroom &amp; Workshop Preview
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1B3B96] hover:text-[#142D73] whitespace-nowrap"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.slice(0, 3).map((item, idx) => {
              const vehicle = item.vehicleSlug
                ? vehicles.find((v) => v.slug === item.vehicleSlug)
                : undefined;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white border border-[#E2E8F0] rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div
                    className={`aspect-[4/3] w-full overflow-hidden ${
                      item.category === 'Vehicle Showcase' ? 'bg-white p-4 flex items-center justify-center' : 'bg-[#F1F4F8]'
                    }`}
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          item.category === 'Vehicle Showcase' ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    ) : vehicle ? (
                      <VehicleIllustration vehicle={vehicle} showStudioLabel />
                    ) : null}
                  </div>
                  <div className="p-4">
                    <p className="text-[12px] text-[#64748B] mb-1">{item.category}</p>
                    <h3 className="font-display text-[16px] font-semibold text-[#0D1B3E]">
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Location & Contact Information */}
      <section className="py-16 sm:py-20 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-[13px] font-semibold text-[#1B3B96]">Visit Our Showroom</p>
              <h2 className="font-display text-[26px] font-bold text-[#0D1B3E] tracking-tight">
                Vatluru, Eluru Showroom
              </h2>
              <div className="text-[15px] text-[#334155] leading-relaxed space-y-1">
                <p className="font-semibold text-[#0D1B3E]">{settings.dealershipName}</p>
                <p>{settings.showroomAddressLine1},</p>
                <p>{settings.showroomAddressLine2},</p>
                <p>{settings.showroomCityStatePin}</p>
                <p className="text-[14px] text-[#475569] pt-1">
                  Landmark: {settings.showroomLandmark}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E2E8F0] space-y-1.5 text-[14px] text-[#334155]">
                <p>
                  <span className="text-[#64748B]">Sales Hours:</span> {settings.showroomHours}
                </p>
                <p>
                  <span className="text-[#64748B]">Service Hours:</span> {settings.serviceHours}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={buildTelUrl(settings.salesPhone)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[340px] rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#E2E8F0]">
            <iframe
              title="Reddy & Reddy Motors Vatluru Eluru Showroom Map"
              src={settings.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* 12. Frequently Asked Questions */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-10">
            <p className="text-[13px] font-semibold text-[#1B3B96]">FAQ</p>
            <h2 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold text-[#0D1B3E] tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-[17px] font-semibold text-[#0D1B3E]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#475569] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-[15px] leading-relaxed text-[#475569] max-w-[68ch]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery Preview */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`aspect-[16/10] w-full ${
                activeLightbox.category === 'Vehicle Showcase' ? 'bg-white p-6 flex items-center justify-center' : 'bg-[#F1F4F8]'
              }`}
            >
              {activeLightbox.imageUrl ? (
                <img
                  src={activeLightbox.imageUrl}
                  alt={activeLightbox.title}
                  className={`w-full h-full ${
                    activeLightbox.category === 'Vehicle Showcase' ? 'object-contain' : 'object-cover'
                  }`}
                />
              ) : (
                (() => {
                  const v = vehicles.find((item) => item.slug === activeLightbox.vehicleSlug);
                  return v ? <VehicleIllustration vehicle={v} showStudioLabel /> : null;
                })()
              )}
            </div>
            <div className="p-5">
              <p className="text-[12px] text-[#64748B]">{activeLightbox.category}</p>
              <h3 className="font-display text-[20px] font-semibold text-[#0D1B3E] mt-0.5">
                {activeLightbox.title}
              </h3>
              <p className="text-[14px] text-[#475569] mt-1">{activeLightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
