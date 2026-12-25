import { useState } from 'react';
import { X } from 'lucide-react';
import { BodyStyle, VehicleModel } from '../types';
import { VehicleCard } from '../components/VehicleCard';
import { SeoHead } from '../components/SeoHead';

interface CarsPageProps {
  vehicles: VehicleModel[];
  onNavigate: (path: string, preselectedModel?: string) => void;
}

const BODY_FILTERS: ('All' | BodyStyle)[] = ['All', 'SUV', 'Hatchback', 'Sedan', 'MPV', 'Van'];

export function CarsPage({ vehicles, onNavigate }: CarsPageProps) {
  const [bodyFilter, setBodyFilter] = useState<'All' | BodyStyle>('All');
  const [fuelFilter, setFuelFilter] = useState<'All' | 'Petrol' | 'CNG'>('All');
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filtered = vehicles.filter((v) => {
    const matchesBody = bodyFilter === 'All' || v.bodyStyle === bodyFilter;
    const matchesFuel = fuelFilter === 'All' || v.fuelOptions.includes(fuelFilter);
    return matchesBody && matchesFuel;
  });

  const comparedVehicles = compareSlugs
    .map((slug) => vehicles.find((v) => v.slug === slug))
    .filter((v): v is VehicleModel => Boolean(v));

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug);
      if (prev.length >= 3) return [...prev.slice(1), slug];
      return [...prev, slug];
    });
  };

  return (
    <>
      <SeoHead
        title="Maruti Suzuki ARENA Cars in Eluru | Reddy & Reddy Motors"
        description="Explore all 8 Maruti Suzuki ARENA models at Reddy & Reddy Motors, Eluru: Brezza, Swift, Dzire, Ertiga, WagonR, Celerio, Alto K10 & Eeco. Compare specs, request on-road prices & book test drives."
        path="/cars"
      />

      {/* Page Header */}
      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">Our Cars · Maruti Suzuki ARENA</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Explore Our Complete Vehicle Lineup
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Discover all eight Maruti Suzuki ARENA models available for enquiry, test drives, and delivery planning at our Vatluru, Eluru showroom. Indicative prices can be confirmed via an official on-road quote.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="bg-[#F4F6F9] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg self-start">
            {BODY_FILTERS.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setBodyFilter(style)}
                className={`px-3.5 py-2 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                  bodyFilter === style
                    ? 'bg-[#1B3B96] text-white'
                    : 'text-[#334155] hover:bg-[#F4F6F9]'
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg">
              {(['All', 'Petrol', 'CNG'] as const).map((fuel) => (
                <button
                  key={fuel}
                  type="button"
                  onClick={() => setFuelFilter(fuel)}
                  className={`px-3 py-1.5 text-[12px] font-semibold rounded-md transition-colors whitespace-nowrap ${
                    fuelFilter === fuel
                      ? 'bg-[#0D1B3E] text-white'
                      : 'text-[#475569] hover:bg-[#F4F6F9]'
                  }`}
                >
                  {fuel === 'All' ? 'All Fuels' : fuel}
                </button>
              ))}
            </div>
            <span className="text-[13px] text-[#64748B] tabular-nums">
              {filtered.length} {filtered.length === 1 ? 'model' : 'models'}
            </span>
          </div>
        </div>
      </section>

      {/* Vehicle Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-[#F4F6F9] rounded-lg border border-[#E2E8F0]">
              <p className="font-display text-[20px] font-semibold text-[#0D1B3E]">
                No models match the selected filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setBodyFilter('All');
                  setFuelFilter('All');
                }}
                className="mt-4 px-5 py-2.5 text-[14px] font-semibold bg-[#1B3B96] text-white rounded-md"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((vehicle) => (
                <VehicleCard
                  key={vehicle.slug}
                  vehicle={vehicle}
                  onExplore={(slug) => onNavigate(`/cars/${slug}`)}
                  onGetPrice={(model) => onNavigate('/on-road-price', model)}
                  onBookTestDrive={(model) => onNavigate('/test-drive', model)}
                  isCompared={compareSlugs.includes(vehicle.slug)}
                  onToggleCompare={toggleCompare}
                />
              ))}
            </div>
          )}

          <p className="mt-10 text-[13px] text-[#64748B] leading-relaxed max-w-4xl">
            * Prices shown are indicative pan-India ex-showroom reference ranges and may change with variant selection, taxes, and manufacturer revisions. Specifications such as fuel options and transmission availability vary by trim. Please contact Reddy &amp; Reddy Motors, Eluru for current verified pricing and stock.
          </p>
        </div>
      </section>

      {/* Bottom Comparison Bar when user checks vehicles */}
      {compareSlugs.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-[#0D1B3E] text-white border-t border-white/15 shadow-lg">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3 pr-20 sm:pr-44">
            <div className="flex items-center gap-2 text-[13px]">
              <span className="font-semibold tabular-nums">
                Compare ({compareSlugs.length}/3):
              </span>
              <span className="text-slate-200 truncate max-w-[240px] sm:max-w-md">
                {comparedVehicles.map((v) => v.shortName).join(' · ')}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCompareSlugs([])}
                className="px-3 py-1.5 text-[12px] font-medium text-slate-300 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setShowCompare(true)}
                className="px-4 py-1.5 text-[13px] font-semibold bg-[#1D56D8] hover:bg-[#1645B5] text-white rounded-md whitespace-nowrap"
              >
                Compare Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Dialog */}
      {showCompare && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowCompare(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[85vh] overflow-auto bg-white rounded-lg border border-[#E2E8F0] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between">
              <h2 className="font-display text-[20px] font-bold text-[#0D1B3E]">
                Compare Maruti Suzuki ARENA Models
              </h2>
              <button
                type="button"
                onClick={() => setShowCompare(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md hover:bg-[#F4F6F9]"
                aria-label="Close comparison table"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="border-b border-[#E2E8F0]">
                    <th className="py-3 pr-4 text-[#64748B] font-medium w-44">Specification</th>
                    {comparedVehicles.map((v) => (
                      <th key={v.slug} className="py-3 px-4 font-display text-[17px] font-semibold text-[#0D1B3E]">
                        {v.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  <tr>
                    <td className="py-3 pr-4 text-[#64748B]">Body Style</td>
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-3 px-4 font-medium">{v.bodyStyle}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#64748B]">Indicative Starting Price</td>
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-3 px-4 font-semibold text-[#0D1B3E] tabular-nums">
                        {v.startingPriceDisplay}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#64748B]">Engine Summary</td>
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-3 px-4 tabular-nums">{v.engineSummary}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#64748B]">Fuel Options</td>
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-3 px-4">{v.fuelOptions.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#64748B]">Transmissions</td>
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-3 px-4">{v.transmissionOptions.join(', ')}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 text-[#64748B]">Seating Capacity</td>
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-3 px-4">{v.seatingCapacity}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4" />
                    {comparedVehicles.map((v) => (
                      <td key={v.slug} className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => {
                            setShowCompare(false);
                            onNavigate('/on-road-price', v.name);
                          }}
                          className="px-4 py-2 text-[13px] font-semibold bg-[#1B3B96] text-white rounded-md hover:bg-[#142D73] whitespace-nowrap"
                        >
                          Get On-Road Price
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
