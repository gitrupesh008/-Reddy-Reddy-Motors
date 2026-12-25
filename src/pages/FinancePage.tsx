import { useState } from 'react';
import { Check } from 'lucide-react';
import { VehicleModel } from '../types';
import { EnquiryForm } from '../components/EnquiryForm';
import { SeoHead } from '../components/SeoHead';

interface FinancePageProps {
  vehicles: VehicleModel[];
}

export function FinancePage({ vehicles }: FinancePageProps) {
  const [loanAmount, setLoanAmount] = useState(600000);
  const [annualRate, setAnnualRate] = useState(9.2);
  const [tenureYears, setTenureYears] = useState(5);

  const months = tenureYears * 12;
  const monthlyRate = annualRate / 12 / 100;
  const emi =
    monthlyRate === 0
      ? loanAmount / months
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayable = emi * months;
  const totalInterest = totalPayable - loanAmount;

  const formatInr = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Math.round(value));

  return (
    <>
      <SeoHead
        title="Car Finance, Insurance & EMI Estimator | Reddy & Reddy Motors Eluru"
        description="Plan your Maruti Suzuki car loan with our illustrative EMI estimator and submit a finance or insurance enquiry with Reddy & Reddy Motors in Eluru."
        path="/finance"
      />

      <section className="bg-[#0D1B3E] text-white py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-[13px] font-semibold text-[#93C5FD]">Finance &amp; Insurance</p>
          <h1 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-bold tracking-tight">
            Car Finance &amp; Insurance Assistance
          </h1>
          <p className="text-[16px] text-slate-200 max-w-[65ch] leading-relaxed">
            Use our illustrative EMI calculator to plan budgets, then reach our finance desk for customized loan guidance, documentation checklists, new policies, and renewals.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Interactive EMI Estimator */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-[26px] font-bold text-[#0D1B3E]">
                Illustrative EMI Estimator
              </h2>
              <p className="text-[14px] text-[#475569]">
                Adjust loan amount, illustrative interest rate, and tenure to view an approximate monthly payment. This is an educational estimate — final terms depend on lender evaluation.
              </p>
            </div>

            <div className="p-6 sm:p-8 bg-[#F4F6F9] border border-[#E2E8F0] rounded-lg space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2 text-[14px]">
                  <label htmlFor="loan-amount" className="font-medium text-[#1E293B]">
                    Loan Amount
                  </label>
                  <span className="font-semibold text-[#0D1B3E] tabular-nums">
                    {formatInr(loanAmount)}
                  </span>
                </div>
                <input
                  id="loan-amount"
                  type="range"
                  min={100000}
                  max={1800000}
                  step={25000}
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-[#1B3B96]"
                />
                <div className="flex justify-between text-[12px] text-[#64748B] tabular-nums mt-1">
                  <span>₹1 Lakh</span>
                  <span>₹18 Lakh</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2 text-[14px]">
                  <label htmlFor="interest-rate" className="font-medium text-[#1E293B]">
                    Illustrative Interest Rate (% p.a.)
                  </label>
                  <span className="font-semibold text-[#0D1B3E] tabular-nums">
                    {annualRate.toFixed(1)}%
                  </span>
                </div>
                <input
                  id="interest-rate"
                  type="range"
                  min={7}
                  max={15}
                  step={0.1}
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full accent-[#1B3B96]"
                />
                <div className="flex justify-between text-[12px] text-[#64748B] tabular-nums mt-1">
                  <span>7.0%</span>
                  <span>15.0%</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2 text-[14px]">
                  <label htmlFor="tenure" className="font-medium text-[#1E293B]">
                    Loan Tenure (Years)
                  </label>
                  <span className="font-semibold text-[#0D1B3E] tabular-nums">
                    {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'} ({months} months)
                  </span>
                </div>
                <input
                  id="tenure"
                  type="range"
                  min={1}
                  max={7}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full accent-[#1B3B96]"
                />
                <div className="flex justify-between text-[12px] text-[#64748B] tabular-nums mt-1">
                  <span>1 Yr</span>
                  <span>7 Yrs</span>
                </div>
              </div>

              <div className="pt-5 border-t border-[#CBD5E1] grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <p className="text-[12px] text-[#64748B]">Estimated Monthly EMI</p>
                  <p className="font-display text-[22px] font-bold text-[#1B3B96] tabular-nums mt-0.5">
                    {formatInr(emi)}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#64748B]">Illustrative Interest</p>
                  <p className="font-display text-[18px] font-semibold text-[#0D1B3E] tabular-nums mt-1">
                    {formatInr(totalInterest)}
                  </p>
                </div>
                <div>
                  <p className="text-[12px] text-[#64748B]">Total Payable</p>
                  <p className="font-display text-[18px] font-semibold text-[#0D1B3E] tabular-nums mt-1">
                    {formatInr(totalPayable)}
                  </p>
                </div>
              </div>

              <p className="text-[12px] text-[#64748B] leading-relaxed">
                Disclaimer: This calculator provides indicative estimates only. Reddy &amp; Reddy Motors does not advertise guaranteed loan approvals or fixed interest rates. Actual loan eligibility, processing fees, and interest rates are set by participating banks/NBFCs.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              <h3 className="font-display text-[18px] font-semibold text-[#0D1B3E]">
                How We Support You
              </h3>
              {[
                'Customized loan options matched to salaried and self-employed profiles',
                'Clear checklist of required KYC and income documents',
                'New comprehensive / third-party insurance guidance',
                'Timely policy renewal assistance and claim support guidance',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-[14px] text-[#334155]">
                  <Check className="w-4 h-4 text-[#1B3B96] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Finance Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#E2E8F0] rounded-lg p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-[24px] font-bold text-[#0D1B3E] mb-2">
                Finance &amp; Insurance Inquiry
              </h2>
              <p className="text-[14px] text-[#475569] mb-6">
                Submit your details and preferred model. Our finance executive will share available options and documentation guidance.
              </p>
              <EnquiryForm
                category="finance"
                vehicles={vehicles}
                submitLabel="Submit Finance Inquiry"
                sourcePage="/finance"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
