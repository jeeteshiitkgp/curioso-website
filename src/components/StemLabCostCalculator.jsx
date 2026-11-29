"use client";

import { useState } from 'react';

const formatLakhs = (rupees) => `₹${(rupees / 100000).toFixed(1)}L`;
const formatInr = (rupees) => `₹${Math.round(rupees).toLocaleString('en-IN')}`;

export default function StemLabCostCalculator() {
  const [students, setStudents] = useState(300);

  // 5-Year Horizon Comparison (Verified Indian Market Quotes)
  // 1. Standard STEM / Robotics Provider (Turnkey Lab + Resident Trainer + Yearly Kits/LMS/AMC)
  const providerUpfront = Math.round(Math.max(9, 10 + ((students - 300) / 1200) * 5) * 100000);
  const extraBatches = Math.max(0, (students - 300) / 300);
  const providerYearly = Math.round((7.3 + extraBatches * 2.4) * 100000);
  const providerTotal5Yr = providerUpfront + providerYearly * 5;
  const providerPerChildYr = providerTotal5Yr / 5 / students;

  // 2. Curioso Model (₹6L upfront + ₹50k/mo x 24 months = ₹18L net; optional after Year 2 + ~₹150/child/yr local raw supplies)
  const curiosoUpfront = 600000;
  const curiosoTraining2Yr = 1200000; // ₹50,000/month x 24 months (2-year minimum)
  const curiosoSupplies5Yr = students * 150 * 5;
  const curiosoTotal5Yr = curiosoUpfront + curiosoTraining2Yr + curiosoSupplies5Yr;
  const curiosoPerChildYr = curiosoTotal5Yr / 5 / students;

  const savings5Yr = providerTotal5Yr - curiosoTotal5Yr;
  const savingsPct = Math.round((savings5Yr / providerTotal5Yr) * 100);

  return (
    <div className="my-8 rounded-2xl bg-white text-slate-900 border-2 border-slate-900 overflow-hidden">
      {/* Header */}
      <div className="px-5 sm:px-7 py-4 bg-slate-50 border-b-2 border-slate-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            5-Year Budget Calculator (India)
          </p>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            Standard STEM Provider vs. Curioso
          </h3>
        </div>
        <div className="inline-flex items-center px-3 py-1.5 border-2 border-slate-900 rounded-lg bg-white font-mono text-xs sm:text-sm font-extrabold text-slate-900 self-start sm:self-auto">
          {students.toLocaleString('en-IN')} students
        </div>
      </div>

      {/* Single Clean Input Control */}
      <div className="p-5 sm:p-7 space-y-6">
        <div>
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-700 mb-2">
            <label htmlFor="stem-student-slider">Middle School / Lab Student Count</label>
            <span className="font-mono text-slate-500">Default: 300 students</span>
          </div>
          <input
            id="stem-student-slider"
            type="range"
            min="150"
            max="1500"
            step="50"
            value={students}
            onChange={(e) => setStudents(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-900"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1.5">
            <span>150</span>
            <span>300</span>
            <span>600</span>
            <span>1,000</span>
            <span>1,500</span>
          </div>
        </div>

        {/* Side-by-Side 5-Year Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-slate-300 rounded-xl p-4 bg-slate-50/70">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Standard STEM Provider (5 Yrs)
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 mt-1">
              {formatLakhs(providerTotal5Yr)}
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
              {formatInr(providerPerChildYr)} / child / year
            </p>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              {formatLakhs(providerUpfront)} setup + {formatLakhs(providerYearly)}/yr for kits, LMS renewal, AMC, and resident trainer.
            </p>
          </div>

          <div className="border-2 border-slate-900 rounded-xl p-4 bg-white">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-900">
              Curioso Model (5 Yrs All-In)
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 mt-1">
              {formatLakhs(curiosoTotal5Yr)}
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1">
              {formatInr(curiosoPerChildYr)} / child / year
            </p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              ₹6.0L setup + ₹12.0L training (₹50k/mo for 2 yrs) + {formatLakhs(curiosoSupplies5Yr)} local supplies. Year 3+ consulting is optional (₹0).
            </p>
          </div>

          <div className="border border-slate-900 rounded-xl p-4 bg-slate-900 text-white">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
              5-Year School Savings
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold font-mono text-white mt-1">
              {formatLakhs(savings5Yr)}
            </p>
            <p className="text-xs sm:text-sm font-bold text-slate-200 mt-1">
              {savingsPct}% lower 5-year total cost
            </p>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              After Year 2, your own trained teachers run the lab with zero mandatory vendor subscription.
            </p>
          </div>
        </div>

        {/* Line-Item Transparency Row */}
        <div className="pt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-slate-500 font-medium">Curioso Upfront</p>
            <p className="font-mono font-bold text-slate-900 mt-0.5">₹6.0 Lakh</p>
          </div>
          <div>
            <p className="text-slate-500 font-medium">2-Yr Consulting</p>
            <p className="font-mono font-bold text-slate-900 mt-0.5">₹50k/mo × 24 mo</p>
          </div>
          <div>
            <p className="text-slate-500 font-medium">Year 3+ Consulting</p>
            <p className="font-mono font-bold text-slate-900 mt-0.5">₹0 (Optional)</p>
          </div>
          <div>
            <p className="text-slate-500 font-medium">Local Raw Supplies</p>
            <p className="font-mono font-bold text-slate-900 mt-0.5">~₹150 / child / yr</p>
          </div>
        </div>
      </div>
    </div>
  );
}
