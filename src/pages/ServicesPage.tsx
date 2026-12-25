import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { VehicleModel } from '../types';
import { SERVICE_WORKSHOP_IMAGE } from '../data/defaultData';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';

interface ServicesPageProps {
  vehicles: VehicleModel[];
  onNavigate: (path: string) => void;
}

type ServiceFormTab = 'finance' | 'service' | 'exchange';

export function ServicesPage({ vehicles, onNavigate }: ServicesPageProps) {
  const [activeTab, setActiveTab] = useState<ServiceFormTab>('service');

  const scrollToForm = (tab: ServiceFormTab) => {
    setActiveTab(tab);
    document.getElementById('service-enquiry-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="What We Offer | Sales, Finance, Service & True Value | Reddy & Reddy Motors Eluru"
        description="Complete Maruti Suzuki ARENA services in Eluru: new car sales, finance & insurance guidance, authorized vehicle servicing with genuine spare parts, and True Value car exchange."
        path="/services"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">What We Offer</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Four Pillars of Complete Ownership Support
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            From choosing your first hatchback or family SUV to financing, insuring, servicing, and upgrading your vehicle, Reddy &amp; Reddy Motors supports every stage of ownership in Eluru.
          </p>
        </div>
      </section>

      {/* Four Major Service Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 1. Complete ARENA Vehicle Lineup */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E8F0] items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[13px] font-semibold text-[#1B3B96] tabular-nums">01.</p>
              <h2 className="font-display text-[28px] font-bold text-[#0D1B3E]">
                Complete ARENA Vehicle Lineup
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed max-w-[62ch]">
                Explore the complete range of Maruti Suzuki ARENA vehicles — Brezza, Swift, Dzire, Ertiga, WagonR, Celerio, Alto K10, and Eeco — and find a car that matches your lifestyle, preferences, and budget.
              </p>
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('/cars')}
                className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md transition-colors"
              >
                <span>Explore All 8 Models</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2. Hassle-Free Finance & Insurance */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E8F0] items-start">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[13px] font-semibold text-[#1B3B96] tabular-nums">02.</p>
              <h2 className="font-display text-[28px] font-bold text-[#0D1B3E]">
                Hassle-Free Finance &amp; Insurance
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Our team guides you through documentation and plan comparisons so you can make informed financial decisions. Loan approvals and interest rates are subject to lender eligibility and prevailing terms.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToForm('finance')}
                  className="px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md"
                >
                  Finance Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/finance')}
                  className="px-5 py-2.5 text-[14px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md"
                >
                  Open EMI Estimator
                </button>
              </div>
            </div>
            <ul className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F4F6F9] p-6 rounded-lg border border-[#E2E8F0]">
              {[
                'Customized car loan options',
                'Finance application guidance',
                'Competitive interest rate information',
                'EMI assistance & planning',
                'New car insurance assistance',
                'Insurance policy renewals',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#334155]">
                  <Check className="w-4 h-4 text-[#1B3B96] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Authorized Service & Genuine Spare Parts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#E2E8F0] items-stretch">
            <div className="lg:col-span-6 rounded-lg overflow-hidden border border-[#E2E8F0] min-h-[260px]">
              <img
                src={SERVICE_WORKSHOP_IMAGE}
                alt="Authorized Maruti Suzuki service bay with technician"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
              <p className="text-[13px] font-semibold text-[#1B3B96] tabular-nums">03.</p>
              <h2 className="font-display text-[28px] font-bold text-[#0D1B3E]">
                Authorized Service &amp; Genuine Spare Parts
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Authorized servicing protects your vehicle&apos;s performance, safety, and long-term resale value through proper diagnostic standards and genuine components.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[14px] text-[#334155]">
                {[
                  'Professional service assistance',
                  'Certified and trained technicians',
                  'Genuine Maruti Suzuki spare parts',
                  'Periodic vehicle maintenance',
                  'Vehicle inspection & repair assistance',
                  'Customer service support',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1B3B96] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToForm('service')}
                  className="px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md"
                >
                  Schedule Service
                </button>
              </div>
            </div>
          </div>

          {/* 4. Car Exchange & Maruti Suzuki True Value */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[13px] font-semibold text-[#1B3B96] tabular-nums">04.</p>
              <h2 className="font-display text-[28px] font-bold text-[#0D1B3E]">
                Car Exchange &amp; Maruti Suzuki True Value
              </h2>
              <p className="text-[15px] text-[#475569] leading-relaxed">
                Upgrade your current car smoothly with a physical inspection, transparent valuation, and streamlined transition into a brand-new Maruti Suzuki ARENA model.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => scrollToForm('exchange')}
                  className="px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md"
                >
                  Exchange Your Car
                </button>
              </div>
            </div>
            <ul className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F4F6F9] p-6 rounded-lg border border-[#E2E8F0]">
              {[
                'Pre-owned vehicle evaluation',
                'Fair and transparent valuation',
                'Hassle-free exchange assistance',
                'Guidance on upgrading to a new car',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#334155]">
                  <Check className="w-4 h-4 text-[#1B3B96] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Service / Finance / Exchange Enquiry Form */}
      <section id="service-enquiry-section" className="py-16 bg-[#F4F6F9] border-t border-[#E2E8F0]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-6">
            <p className="text-[13px] font-semibold text-[#1B3B96]">Submit Service Request</p>
            <h2 className="font-display text-[28px] font-bold text-[#0D1B3E]">
              How Can Our Team Assist You?
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg mb-6">
            {(
              [
                ['service', 'Schedule Service'],
                ['finance', 'Finance & Insurance'],
                ['exchange', 'Exchange Your Car'],
              ] as [ServiceFormTab, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                  activeTab === key
                    ? 'bg-[#1B3B96] text-white'
                    : 'text-[#334155] hover:bg-[#F4F6F9]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <EnquiryForm
              key={activeTab}
              category={activeTab}
              vehicles={vehicles}
              submitLabel={
                activeTab === 'service'
                  ? 'Request Service Appointment'
                  : activeTab === 'finance'
                  ? 'Submit Finance Inquiry'
                  : 'Request Exchange Valuation'
              }
              sourcePage="/services"
            />
          </div>
        </div>
      </section>
    </>
  );
}
