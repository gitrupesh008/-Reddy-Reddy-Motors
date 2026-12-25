import { Check, MessageCircle, Phone } from 'lucide-react';
import { DealershipSettings, VehicleModel } from '../types';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { buildTelUrl, buildWhatsappUrl, formatIndianPhone } from '../utils/links';

interface OnRoadPricePageProps {
  vehicles: VehicleModel[];
  settings: DealershipSettings;
  preselectedModel?: string;
}

export function OnRoadPricePage({
  vehicles,
  settings,
  preselectedModel,
}: OnRoadPricePageProps) {
  return (
    <>
      <SeoHead
        title="Get Maruti Suzuki On-Road Price in Eluru | Reddy & Reddy Motors"
        description="Request an accurate itemized on-road price quotation for Brezza, Swift, Dzire, Ertiga, WagonR, Celerio, Alto K10 & Eeco in Eluru from Reddy & Reddy Motors."
        path="/on-road-price"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">On-Road Price Enquiry</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Get Best On-Road Price in Eluru
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Receive a transparent quotation covering ex-showroom price, road tax, registration, insurance options, and optional accessories for your selected Maruti Suzuki ARENA variant.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-[22px] font-bold text-[#0D1B3E] mb-2">
              Request Your Personalized Quotation
            </h2>
            <p className="text-[14px] text-[#475569] mb-6">
              Select your preferred model, fuel type, and transmission so our team can share an exact quote.
            </p>
            <EnquiryForm
              category="on_road_price"
              vehicles={vehicles}
              defaultVehicleModel={preselectedModel}
              submitLabel="Get Best On-Road Price"
              sourcePage="/on-road-price"
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-4">
              <h3 className="font-display text-[18px] font-semibold text-[#0D1B3E]">
                Included in Our Quote Breakdown
              </h3>
              <ul className="space-y-3 text-[14px] text-[#334155]">
                {[
                  'Current ex-showroom price by variant',
                  'Applicable Andhra Pradesh road tax & registration',
                  'Insurance coverage options explained clearly',
                  'Optional extended warranty & genuine accessories',
                  'Current dealership offers & exchange benefits',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1B3B96] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3">
              <h3 className="font-display text-[17px] font-semibold text-[#0D1B3E]">
                Prefer a Quick Call or WhatsApp?
              </h3>
              <a
                href={buildTelUrl(settings.salesPhone)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold bg-[#1B3B96] text-white hover:bg-[#142D73] rounded-md tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>Call {formatIndianPhone(settings.salesPhone)}</span>
              </a>
              <a
                href={buildWhatsappUrl(settings.whatsappNumber, settings.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold bg-[#15803D] text-white hover:bg-[#166534] rounded-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Price Request</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
