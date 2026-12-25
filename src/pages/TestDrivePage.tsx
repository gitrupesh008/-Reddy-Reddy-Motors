import { Check, MapPin, Phone } from 'lucide-react';
import { DealershipSettings, VehicleModel } from '../types';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { buildTelUrl, formatIndianPhone } from '../utils/links';

interface TestDrivePageProps {
  vehicles: VehicleModel[];
  settings: DealershipSettings;
  preselectedModel?: string;
}

export function TestDrivePage({ vehicles, settings, preselectedModel }: TestDrivePageProps) {
  return (
    <>
      <SeoHead
        title="Book a Maruti Suzuki Test Drive in Eluru | Reddy & Reddy Motors"
        description="Schedule a Maruti Suzuki ARENA test drive at Vatluru, Eluru. Choose Brezza, Swift, Dzire, Ertiga, WagonR, Celerio, Alto K10, or Eeco with your preferred date and time."
        path="/test-drive"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">Test Drive Booking</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Book a Test Drive in Eluru
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Experience comfort, visibility, and driving dynamics firsthand before choosing your car. Complete the form below and our team will confirm your slot.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8">
            <h2 className="font-display text-[22px] font-bold text-[#0D1B3E] mb-2">
              Your Test Drive Details
            </h2>
            <p className="text-[14px] text-[#475569] mb-6">
              All fields marked with * are required. Please bring a valid driving licence on the day of your test drive.
            </p>
            <EnquiryForm
              category="test_drive"
              vehicles={vehicles}
              defaultVehicleModel={preselectedModel}
              submitLabel="Book My Test Drive"
              sourcePage="/test-drive"
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-4">
              <h3 className="font-display text-[18px] font-semibold text-[#0D1B3E]">
                What to Expect
              </h3>
              <ul className="space-y-3 text-[14px] text-[#334155]">
                {[
                  'Direct confirmation call from our sales advisor',
                  'Choice of showroom visit or nearby Eluru request',
                  'Side-by-side guidance on variants and fuels',
                  'Optional on-road price sheet & exchange check',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#1B3B96] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#1B3B96] text-[13px] font-semibold">
                <MapPin className="w-4 h-4" />
                <span>Showroom Address</span>
              </div>
              <p className="text-[14px] text-[#334155] leading-relaxed">
                {settings.showroomAddressLine1}, {settings.showroomAddressLine2},{' '}
                {settings.showroomCityStatePin}
              </p>
              <p className="text-[13px] text-[#64748B]">{settings.showroomLandmark}</p>
              <a
                href={buildTelUrl(settings.salesPhone)}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1B3B96] hover:underline pt-2 tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>{formatIndianPhone(settings.salesPhone)}</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
