import { ArrowRight } from 'lucide-react';
import { VehicleModel } from '../types';
import { VehicleIllustration } from './VehicleIllustration';

interface VehicleCardProps {
  vehicle: VehicleModel;
  onExplore: (slug: string) => void;
  onGetPrice: (modelName: string) => void;
  onBookTestDrive: (modelName: string) => void;
  isCompared?: boolean;
  onToggleCompare?: (slug: string) => void;
}

export function VehicleCard({
  vehicle,
  onExplore,
  onGetPrice,
  onBookTestDrive,
  isCompared = false,
  onToggleCompare,
}: VehicleCardProps) {
  return (
    <article className="group flex flex-col h-full bg-white border border-[#E2E8F0] rounded-lg overflow-hidden transition-shadow duration-200 hover:shadow-md">
      {/* Media slot (uniform 4:3 aspect ratio across all cards) */}
      <button
        type="button"
        onClick={() => onExplore(vehicle.slug)}
        className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-offset-[-2px]"
        aria-label={`Explore ${vehicle.name}`}
      >
        <VehicleIllustration vehicle={vehicle} />
      </button>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Clean unboxed metadata (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-2 text-[12px] text-[#475569] mb-1.5">
          <span>
            {vehicle.bodyStyle} · {vehicle.fuelOptions.join(' / ')}
          </span>
          {onToggleCompare && (
            <label className="inline-flex items-center gap-1.5 cursor-pointer text-[12px] font-medium text-[#334155] hover:text-[#1B3B96]">
              <input
                type="checkbox"
                checked={isCompared}
                onChange={() => onToggleCompare(vehicle.slug)}
                className="w-3.5 h-3.5 rounded accent-[#1B3B96]"
              />
              <span>Compare</span>
            </label>
          )}
        </div>

        <h3 className="font-display text-[20px] font-semibold text-[#0D1B3E] tracking-tight mb-2">
          <a
            href={`/cars/${vehicle.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onExplore(vehicle.slug);
            }}
            className="hover:text-[#1B3B96] transition-colors"
          >
            {vehicle.name}
          </a>
        </h3>

        <p className="text-[14px] text-[#475569] leading-relaxed mb-4">
          {vehicle.tagline}
        </p>

        {/* Key spec summary */}
        <div className="text-[13px] text-[#334155] space-y-1 py-3 border-y border-[#E2E8F0] mb-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#64748B]">Transmission</span>
            <span className="font-medium text-right">{vehicle.transmissionOptions.join(', ')}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#64748B]">Seating</span>
            <span className="font-medium text-right">{vehicle.seatingCapacity}</span>
          </div>
        </div>

        {/* Indicative price baseline */}
        <div className="mb-5">
          <p className="font-display text-[19px] font-bold text-[#0D1B3E] tabular-nums">
            {vehicle.startingPriceDisplay}
          </p>
          <p className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
            {vehicle.priceStatusNote}
          </p>
        </div>

        {/* Action footer locked to card bottom */}
        <div className="mt-auto space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onGetPrice(vehicle.name)}
              className="px-3 py-2.5 text-[13px] font-semibold text-white bg-[#1B3B96] hover:bg-[#142D73] rounded-md transition-colors whitespace-nowrap"
            >
              On-Road Price
            </button>
            <button
              type="button"
              onClick={() => onBookTestDrive(vehicle.name)}
              className="px-3 py-2.5 text-[13px] font-semibold text-[#1B3B96] border border-[#1B3B96] hover:bg-[#EEF2FF] rounded-md transition-colors whitespace-nowrap"
            >
              Test Drive
            </button>
          </div>
          <button
            type="button"
            onClick={() => onExplore(vehicle.slug)}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-[13px] font-semibold text-[#0D1B3E] hover:text-[#1B3B96] transition-colors"
          >
            <span>Explore More</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
