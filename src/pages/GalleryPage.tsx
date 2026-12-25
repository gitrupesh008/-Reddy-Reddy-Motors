import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { VehicleModel } from '../types';
import { GALLERY_ITEMS } from '../data/defaultData';
import { VehicleIllustration } from '../components/VehicleIllustration';
import { SeoHead } from '../components/SeoHead';

interface GalleryPageProps {
  vehicles: VehicleModel[];
}

const CATEGORIES = ['All', 'Showroom', 'Service', 'Vehicle Showcase'] as const;

export function GalleryPage({ vehicles }: GalleryPageProps) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items = GALLERY_ITEMS.filter((g) => filter === 'All' || g.category === filter);
  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, items.length]);

  return (
    <>
      <SeoHead
        title="Showroom & Workshop Gallery | Reddy & Reddy Motors Eluru"
        description="Explore the showroom exterior, service workshop facilities, and Maruti Suzuki ARENA vehicle showcase previews at Reddy & Reddy Motors in Vatluru, Eluru."
        path="/gallery"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">Gallery</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Showroom, Workshop &amp; Vehicles
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Preview our showroom concept, authorized service workshop bays, and ARENA lineup. Authentic customer delivery and dealership event photos can be added directly by the dealership team.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`px-3.5 py-2 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#1B3B96] text-white'
                    : 'text-[#334155] hover:bg-[#F4F6F9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const vehicle = item.vehicleSlug
              ? vehicles.find((v) => v.slug === item.vehicleSlug)
              : undefined;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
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
                <div className="p-5">
                  <p className="text-[12px] text-[#64748B] mb-1">{item.category}</p>
                  <h2 className="font-display text-[17px] font-semibold text-[#0D1B3E]">
                    {item.title}
                  </h2>
                  <p className="text-[13px] text-[#475569] mt-1 line-clamp-2">{item.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                }}
                className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % items.length);
                }}
                className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`aspect-[16/10] w-full ${
                activeItem.category === 'Vehicle Showcase' ? 'bg-white p-6 flex items-center justify-center' : 'bg-[#F1F4F8]'
              }`}
            >
              {activeItem.imageUrl ? (
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  className={`w-full h-full ${
                    activeItem.category === 'Vehicle Showcase' ? 'object-contain' : 'object-cover'
                  }`}
                />
              ) : (
                (() => {
                  const v = vehicles.find((item) => item.slug === activeItem.vehicleSlug);
                  return v ? <VehicleIllustration vehicle={v} showStudioLabel /> : null;
                })()
              )}
            </div>
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-[12px] text-[#64748B]">{activeItem.category}</p>
                <h3 className="font-display text-[20px] font-semibold text-[#0D1B3E]">
                  {activeItem.title}
                </h3>
                <p className="text-[14px] text-[#475569] mt-1">{activeItem.caption}</p>
              </div>
              <span className="text-[13px] text-[#64748B] tabular-nums shrink-0">
                {lightboxIdx + 1} / {items.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
