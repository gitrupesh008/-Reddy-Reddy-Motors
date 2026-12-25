import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { DealershipSettings, VehicleModel } from '../types';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';
import { buildTelUrl, buildWhatsappUrl, formatIndianPhone } from '../utils/links';

interface ContactPageProps {
  settings: DealershipSettings;
  vehicles: VehicleModel[];
}

export function ContactPage({ settings, vehicles }: ContactPageProps) {
  return (
    <>
      <SeoHead
        title="Contact Reddy & Reddy Motors | Vatluru, Eluru Showroom"
        description="Visit Reddy & Reddy Motors Maruti Suzuki ARENA showroom on Old NH-5 Road, Vatluru, Eluru. Call, WhatsApp, get Google Maps directions, or send an enquiry online."
        path="/contact"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">Contact Us</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Visit or Reach Reddy &amp; Reddy Motors
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Our showroom team on Old NH-5 Road, Vatluru, Eluru is ready to assist with sales, test drives, on-road pricing, finance, exchange, and authorized service enquiries.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Cards & Showroom Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg space-y-4">
              <div className="flex items-center gap-2 text-[#1B3B96] text-[13px] font-semibold">
                <MapPin className="w-4 h-4" />
                <span>Showroom Address (Visit Us Here)</span>
              </div>
              <div className="text-[15px] text-[#334155] leading-relaxed">
                <p className="font-display text-[20px] font-bold text-[#0D1B3E] mb-1">
                  {settings.dealershipName}
                </p>
                <p>{settings.showroomAddressLine1},</p>
                <p>{settings.showroomAddressLine2},</p>
                <p>{settings.showroomCityStatePin}</p>
                <p className="text-[14px] text-[#475569] mt-2">
                  Landmark: {settings.showroomLandmark}
                </p>
              </div>

              <div className="pt-4 border-t border-[#CBD5E1] space-y-2.5 text-[14px]">
                <div className="flex items-center gap-2.5 text-[#0D1B3E]">
                  <Phone className="w-4 h-4 text-[#1B3B96] shrink-0" />
                  <a href={buildTelUrl(settings.salesPhone)} className="font-medium hover:text-[#1B3B96] tabular-nums">
                    Sales: {formatIndianPhone(settings.salesPhone)}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#0D1B3E]">
                  <Phone className="w-4 h-4 text-[#1B3B96] shrink-0" />
                  <a href={buildTelUrl(settings.servicePhone)} className="font-medium hover:text-[#1B3B96] tabular-nums">
                    Service: {formatIndianPhone(settings.servicePhone)}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#0D1B3E]">
                  <MessageCircle className="w-4 h-4 text-[#15803D] shrink-0" />
                  <a
                    href={buildWhatsappUrl(settings.whatsappNumber, settings.defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-[#15803D] tabular-nums"
                  >
                    WhatsApp: {formatIndianPhone(settings.whatsappNumber)}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#0D1B3E]">
                  <Mail className="w-4 h-4 text-[#1B3B96] shrink-0" />
                  <a href={`mailto:${settings.email}`} className="font-medium hover:text-[#1B3B96] break-all">
                    {settings.email}
                  </a>
                </div>
              </div>

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={buildTelUrl(settings.salesPhone)}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[13px] font-semibold bg-[#1B3B96] hover:bg-[#142D73] text-white rounded-md whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsappUrl(settings.whatsappNumber, settings.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[13px] font-semibold bg-[#15803D] hover:bg-[#166534] text-white rounded-md whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={settings.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-[13px] font-semibold text-[#1B3B96] border border-[#1B3B96] bg-white hover:bg-[#EEF2FF] rounded-md whitespace-nowrap"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            <div className="p-5 bg-white border border-[#E2E8F0] rounded-lg space-y-1.5 text-[13px] text-[#475569]">
              <p className="font-semibold text-[#0D1B3E]">Showroom &amp; Service Timings</p>
              <p>Sales: {settings.showroomHours}</p>
              <p>Service: {settings.serviceHours}</p>
            </div>
          </div>

          {/* General Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-[24px] font-bold text-[#0D1B3E] mb-2">
              Send Us an Enquiry
            </h2>
            <p className="text-[14px] text-[#475569] mb-6">
              Have a question about models, availability, service, or dealership timings? Drop us a message and our team will respond promptly.
            </p>
            <EnquiryForm
              category="general"
              vehicles={vehicles}
              submitLabel="Send Enquiry"
              sourcePage="/contact"
            />
          </div>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="py-14 bg-[#F4F6F9] border-t border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[24px] font-bold text-[#0D1B3E]">
                Locate Us on Google Maps
              </h2>
              <p className="text-[14px] text-[#475569]">
                Old NH-5 Road, beside Sir C.R. Reddy Women&apos;s College, Vatluru, Eluru – 534007
              </p>
            </div>
            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-[13px] font-semibold text-[#1B3B96] border border-[#1B3B96] bg-white hover:bg-[#EEF2FF] rounded-md self-start whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" />
              <span>Open in Google Maps</span>
            </a>
          </div>
          <div className="aspect-[16/8] min-h-[340px] w-full rounded-lg overflow-hidden border border-[#E2E8F0] bg-[#E2E8F0]">
            <iframe
              title="Reddy & Reddy Motors Vatluru Eluru Showroom Location"
              src={settings.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
