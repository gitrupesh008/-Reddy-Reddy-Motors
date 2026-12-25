import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import { DealershipSettings } from '../types';
import { HERO_SHOWROOM_IMAGE, SERVICE_WORKSHOP_IMAGE } from '../data/defaultData';
import { SeoHead } from '../components/SeoHead';

interface AboutPageProps {
  settings: DealershipSettings;
  onNavigate: (path: string) => void;
}

export function AboutPage({ settings, onNavigate }: AboutPageProps) {
  return (
    <>
      <SeoHead
        title="About Reddy & Reddy Motors | Authorized Maruti Suzuki ARENA Eluru"
        description="Learn about Reddy & Reddy Motors, your authorized Maruti Suzuki ARENA dealership in Vatluru, Eluru built on trust, transparency, and customer satisfaction."
        path="/about"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">About Us</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Reddy &amp; Reddy Motors, Eluru
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Authorized Maruti Suzuki ARENA dealership serving Eluru and West Godavari with transparent pricing, guided financing, genuine parts, and dependable after-sales support.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h2 className="font-display text-[28px] font-bold text-[#0D1B3E] tracking-tight">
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
                onClick={() => onNavigate('/cars')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] text-white hover:bg-[#142D73] rounded-md"
              >
                <span>Explore Our Cars</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="px-5 py-2.5 text-[14px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md"
              >
                Visit Showroom
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-lg overflow-hidden border border-[#E2E8F0] min-h-[300px]">
            <img
              src={HERO_SHOWROOM_IMAGE}
              alt="Reddy & Reddy Motors Maruti Suzuki ARENA Showroom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Trust',
              desc: 'Authorized representation, transparent showroom operations, and long-term relationships with families across Eluru.',
            },
            {
              title: 'Transparency',
              desc: 'Clear breakdowns of ex-showroom prices, taxes, insurance options, and exchange valuations before you decide.',
            },
            {
              title: 'Customer Satisfaction',
              desc: 'Dedicated sales and service advisors focused on making every test drive, delivery, and maintenance visit smooth.',
            },
          ].map((pillar) => (
            <div key={pillar.title} className="bg-white border border-[#E2E8F0] rounded-lg p-7">
              <ShieldCheck className="w-6 h-6 text-[#1B3B96] mb-3" />
              <h3 className="font-display text-[20px] font-semibold text-[#0D1B3E] mb-2">
                {pillar.title}
              </h3>
              <p className="text-[14px] text-[#475569] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showroom vs Registered Office Clarity */}
      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-lg overflow-hidden border border-[#E2E8F0]">
            <img
              src={SERVICE_WORKSHOP_IMAGE}
              alt="Authorized Maruti Suzuki service facility"
              className="w-full h-full object-cover min-h-[260px]"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-[#1B3B96] font-semibold text-[13px]">
                <MapPin className="w-4 h-4" />
                <span>Showroom &amp; Customer Visits</span>
              </div>
              <h3 className="font-display text-[19px] font-bold text-[#0D1B3E]">
                Vatluru Showroom, Eluru
              </h3>
              <p className="text-[14px] text-[#334155] leading-relaxed">
                {settings.showroomAddressLine1},<br />
                {settings.showroomAddressLine2},<br />
                {settings.showroomCityStatePin}
              </p>
              <p className="text-[13px] text-[#64748B]">
                Landmark: {settings.showroomLandmark}
              </p>
            </div>

            <div className="p-6 bg-white border border-[#E2E8F0] rounded-lg space-y-2">
              <p className="text-[13px] font-semibold text-[#64748B]">Legal Registration Record</p>
              <h3 className="font-display text-[19px] font-bold text-[#0D1B3E]">
                Principal Place of Business
              </h3>
              <p className="text-[13px] text-[#475569] leading-relaxed">
                Legal &amp; Trade Name: <strong>{settings.legalName}</strong><br />
                Constitution: {settings.constitution}<br />
                {settings.registeredAddressLine1},<br />
                {settings.registeredAddressLine2},<br />
                {settings.registeredCityStatePin}
              </p>
              <p className="text-[12px] text-[#64748B]">
                Note: This Vijayawada address is for official registration records only and is not the Eluru showroom.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
