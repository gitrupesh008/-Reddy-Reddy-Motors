import { useState, useEffect } from 'react';
import { ArrowLeft, Check, MessageCircle, Phone } from 'lucide-react';
import { DealershipSettings, VehicleModel } from '../types';
import { VehicleIllustration } from '../components/VehicleIllustration';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { buildTelUrl, buildWhatsappUrl } from '../utils/links';

interface CarDetailPageProps {
  slug: string;
  vehicles: VehicleModel[];
  settings: DealershipSettings;
  onNavigate: (path: string, preselectedModel?: string) => void;
}

export function CarDetailPage({ slug, vehicles, settings, onNavigate }: CarDetailPageProps) {
  const vehicle = vehicles.find((v) => v.slug === slug);
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);

  useEffect(() => {
    setActiveSwatchIdx(0);
  }, [slug]);

  if (!vehicle) {
    return (
      <section className="max-w-[900px] mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-[28px] font-bold text-[#0D1B3E]">Vehicle Not Found</h1>
        <p className="text-[#475569]">We could not find the requested Maruti Suzuki ARENA model.</p>
        <button
          type="button"
          onClick={() => onNavigate('/cars')}
          className="px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] text-white rounded-md"
        >
          Back to Our Cars
        </button>
      </section>
    );
  }

  const activeSwatch = vehicle.colorSwatches[activeSwatchIdx] || vehicle.colorSwatches[0];
  const related = vehicles.filter((v) => v.slug !== vehicle.slug).slice(0, 3);
  const whatsappText = `Hello Reddy & Reddy Motors, I am interested in the ${vehicle.name}. Please share current variant availability and on-road price in Eluru.`;

  return (
    <>
      <SeoHead
        title={`${vehicle.name} On-Road Price & Test Drive in Eluru | Reddy & Reddy Motors`}
        description={`${vehicle.tagline} Request the ${vehicle.name} on-road price in Eluru or book a test drive at Reddy & Reddy Motors, Vatluru.`}
        path={`/cars/${vehicle.slug}`}
      />

      {/* Breadcrumb bar */}
      <div className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-[13px] text-[#475569]">
          <button
            type="button"
            onClick={() => onNavigate('/cars')}
            className="inline-flex items-center gap-1.5 font-medium text-[#1B3B96] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Our Cars</span>
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#0D1B3E] font-medium">{vehicle.name}</span>
        </div>
      </div>

      {/* Main Vehicle Showcase */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Studio visual & paint finish preview */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[16/11] w-full rounded-lg overflow-hidden border border-[#E2E8F0]">
              <VehicleIllustration
                vehicle={vehicle}
                colorHex={activeSwatch?.hex}
                accentHex={activeSwatch?.accentHex}
                showStudioLabel
              />
            </div>

            {!vehicle.imageUrl && vehicle.colorSwatches.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-[#F4F6F9] rounded-lg border border-[#E2E8F0]">
                <div>
                  <p className="text-[12px] text-[#64748B]">Preview Finish</p>
                  <p className="text-[14px] font-semibold text-[#0D1B3E]">
                    {activeSwatch?.name}
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  {vehicle.colorSwatches.map((swatch, idx) => (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() => setActiveSwatchIdx(idx)}
                      aria-label={`Preview ${swatch.name}`}
                      title={swatch.name}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        idx === activeSwatchIdx
                          ? 'border-[#1B3B96] scale-110'
                          : 'border-white shadow-sm hover:scale-105'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Summary & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[13px] font-semibold text-[#1B3B96] mb-1">
                Maruti Suzuki ARENA · {vehicle.bodyStyle}
              </p>
              <h1 className="font-display text-[clamp(2rem,3vw,2.6rem)] font-bold text-[#0D1B3E] tracking-tight">
                {vehicle.name}
              </h1>
              <p className="text-[15px] text-[#475569] leading-relaxed mt-3">
                {vehicle.description}
              </p>
            </div>

            <div className="p-5 bg-[#F4F6F9] rounded-lg border border-[#E2E8F0]">
              <p className="text-[12px] text-[#64748B] mb-1">Starting Price Reference</p>
              <p className="font-display text-[28px] font-bold text-[#0D1B3E] tabular-nums">
                {vehicle.startingPriceDisplay}
              </p>
              <p className="text-[13px] text-[#475569] mt-1">{vehicle.priceStatusNote}</p>
              <p className="text-[12px] text-[#64748B] mt-2">{vehicle.availabilityNote}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/on-road-price', vehicle.name)}
                className="px-5 py-3 text-[14px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md transition-colors"
              >
                Get On-Road Price
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/test-drive', vehicle.name)}
                className="px-5 py-3 text-[14px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md transition-colors"
              >
                Book a Test Drive
              </button>
              <a
                href={buildTelUrl(settings.salesPhone)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#0D1B3E] border border-[#CBD5E1] hover:border-[#1B3B96] rounded-md transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Sales Desk</span>
              </a>
              <a
                href={buildWhatsappUrl(settings.whatsappNumber, whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#15803D] border border-[#BBF7D0] bg-[#F0FDF4] hover:bg-[#DCFCE7] rounded-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Quote</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Specifications & Key Highlights */}
      <section className="py-14 bg-[#F4F6F9] border-y border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-[24px] font-bold text-[#0D1B3E] mb-5">
              Verified Overview Specifications
            </h2>
            <dl className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] bg-white rounded-lg overflow-hidden">
              {[
                ['Body Style', vehicle.bodyStyle],
                ['Engine Summary', vehicle.engineSummary],
                ['Fuel Options', vehicle.fuelOptions.join(', ')],
                ['Transmission Options', vehicle.transmissionOptions.join(', ')],
                ['Seating Capacity', vehicle.seatingCapacity],
                ['Showroom Location', 'Old NH-5 Road, Vatluru, Eluru'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 px-5 py-3.5 text-[14px]">
                  <dt className="text-[#64748B]">{label}</dt>
                  <dd className="font-semibold text-[#0D1B3E] text-right tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="text-[12px] text-[#64748B] mt-3">
              Last catalog check: {vehicle.updatedAt}. Confirm exact variant specifications at the showroom before booking.
            </p>
          </div>

          <div>
            <h2 className="font-display text-[24px] font-bold text-[#0D1B3E] mb-5">
              Key Highlights
            </h2>
            <ul className="space-y-3 bg-white border border-[#E2E8F0] rounded-lg p-6">
              {vehicle.keyFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-3 text-[15px] text-[#334155]">
                  <Check className="w-5 h-5 text-[#1B3B96] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Direct On-Road Price Enquiry Form */}
      <section className="py-16 bg-white">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <p className="text-[13px] font-semibold text-[#1B3B96]">Eluru Dealership Quote</p>
            <h2 className="font-display text-[28px] font-bold text-[#0D1B3E]">
              Request {vehicle.name} On-Road Price
            </h2>
            <p className="text-[15px] text-[#475569]">
              Tell us your preferred fuel type and transmission to receive an itemized on-road price quotation for Eluru.
            </p>
          </div>
          <div className="p-6 sm:p-8 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg">
            <EnquiryForm
              category="on_road_price"
              vehicles={vehicles}
              defaultVehicleModel={vehicle.name}
              submitLabel="Get Best On-Road Price"
              sourcePage={`/cars/${vehicle.slug}`}
            />
          </div>
        </div>
      </section>

      {/* Related Models */}
      <section className="py-14 bg-[#F4F6F9] border-t border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[22px] font-bold text-[#0D1B3E] mb-6">
            Explore Other ARENA Models
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(`/cars/${item.slug}`)}
                className="group text-left bg-white border border-[#E2E8F0] rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <VehicleIllustration vehicle={item} />
                </div>
                <div className="p-4">
                  <p className="text-[12px] text-[#64748B]">{item.bodyStyle}</p>
                  <h3 className="font-display text-[17px] font-semibold text-[#0D1B3E] group-hover:text-[#1B3B96]">
                    {item.name}
                  </h3>
                  <p className="text-[14px] font-semibold text-[#334155] tabular-nums mt-1">
                    {item.startingPriceDisplay}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
