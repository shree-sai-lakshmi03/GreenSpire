import React, { useState } from 'react';
import {
  Calculator,
  Landmark,
  Shield,
  Store,
  TrendingUp,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const MANDI_PRICES = [
  { crop: 'Heirloom Tomato', market: 'Lasalgaon Mandi (14 km)', pricePerQtl: 2850, change: '+6.2%', advice: 'Hold 3 days — Grade-A demand rising' },
  { crop: 'Paddy / Rice (Common)', market: 'Central Valley Yard (22 km)', pricePerQtl: 2320, change: '+1.8%', advice: 'Sell partial lot above MSP' },
  { crop: 'Winter Wheat', market: 'Nashik APMC Yard (18 km)', pricePerQtl: 2480, change: '+3.1%', advice: 'Optimal moisture (<12%) earns bonus' },
  { crop: 'Cotton (Medium Staple)', market: 'Regional Ginning Market', pricePerQtl: 7150, change: '-0.9%', advice: 'Store dry bales until next week auction' },
  { crop: 'Sugarcane', market: 'Co-op Sugar Mill', pricePerQtl: 340, change: '+2.4%', advice: 'Schedule mill token within 5 days' },
  { crop: 'Banana (Cavendish)', market: 'Pune Gultekdi Mandi', pricePerQtl: 1960, change: '+4.5%', advice: 'Strong retail demand — harvest ripe bunches' },
];

const FERTILIZER_COMPARISON = [
  { product: 'Neem-Coated Urea (45 kg)', agriCoop: '$11.40', greenSupply: '$12.10', valleyDirect: '$11.15' },
  { product: 'DAP 18-46-0 (50 kg)', agriCoop: '$22.80', greenSupply: '$21.90', valleyDirect: '$22.40' },
  { product: 'MOP Potash 0-0-60 (50 kg)', agriCoop: '$19.50', greenSupply: '$20.20', valleyDirect: '$18.95' },
  { product: 'Bacillus subtilis Bio-Kit (1 L)', agriCoop: '$16.00', greenSupply: '$14.80', valleyDirect: '$15.50' },
];

const GOVT_SCHEMES = [
  {
    name: 'Micro-Irrigation & Drip Modernization Subsidy',
    category: 'Irrigation',
    benefit: 'Up to 55% capital subsidy for smallholders installing pressure-regulated drip lines',
    eligibility: 'Registered farm plot + soil/water source proof',
  },
  {
    name: 'PMFBY / Weather-Indexed Crop Insurance',
    category: 'Insurance',
    benefit: 'Covers yield loss from extreme rainfall, hail, drought & localized fungal epidemics',
    eligibility: 'Sowing certificate + 72-hour loss intimation with geo-tagged crop photos',
  },
  {
    name: 'Soil Health Card & Organic Carbon Grant',
    category: 'Soil Health',
    benefit: 'Free seasonal NPK, pH & micronutrient lab testing + bio-compost incentives',
    eligibility: 'Active farmer profile & seasonal crop record',
  },
];

export const MarketAndSchemesPage: React.FC = () => {
  const { t } = useLanguage();
  const [seedCost, setSeedCost] = useState(420);
  const [fertilizerCost, setFertilizerCost] = useState(560);
  const [irrigationLaborCost, setIrrigationLaborCost] = useState(680);
  const [expectedRevenue, setExpectedRevenue] = useState(3450);
  const [schemeFilter, setSchemeFilter] = useState('All');

  const totalExpense = seedCost + fertilizerCost + irrigationLaborCost;
  const netProfit = expectedRevenue - totalExpense;
  const roiPct = totalExpense > 0 ? Math.round((netProfit / totalExpense) * 100) : 0;

  const filteredSchemes = GOVT_SCHEMES.filter(
    (s) => schemeFilter === 'All' || s.category === schemeFilter
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* High-Clarity Markets Background Image */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/markets-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 25, 22, 0.35) 0%, rgba(17, 25, 22, 0.68) 55%, rgba(17, 25, 22, 0.88) 100%)',
          }}
        />
      </div>
      <div className="relative z-10 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="glass-card rounded-3xl p-6 sm:p-8 border-[#70C66B]/25">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-bold text-[#B7E4A8]">
          <Store className="w-4 h-4 text-[#70C66B]" />
          {t.markets.badge}
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
          {t.markets.title}
        </h1>
        <p className="text-sm text-[#9AB3A1]">
          {t.markets.subtitle}
        </p>
      </div>

      {/* Market Price Tracker + Harvest Selling Advice */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#70C66B]" />
          {t.markets.mandiTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MANDI_PRICES.map((m) => (
            <div
              key={m.crop}
              className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <p className="font-bold text-sm text-white">{m.crop}</p>
                  <p className="text-[11px] text-[#9AB3A1]">{m.market}</p>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    m.change.startsWith('+')
                      ? 'bg-[#70C66B]/20 text-[#B7E4A8]'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {m.change}
                </span>
              </div>
              <p className="font-display text-2xl font-bold text-[#70C66B]">
                ₹{m.pricePerQtl.toLocaleString()} <span className="text-xs text-[#9AB3A1]">/ qtl (Demo)</span>
              </p>
              <p className="text-xs text-white/85 pt-1 border-t border-white/10">{m.advice}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Profit Calculator + Fertilizer Price Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-[#70C66B]" />
            {t.markets.profitTitle}
          </h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-[#B7E4A8] mb-1">Seeds &amp; Planting ($)</label>
              <input
                type="number"
                value={seedCost}
                onChange={(e) => setSeedCost(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-white"
              />
            </div>
            <div>
              <label className="block text-[#B7E4A8] mb-1">Fertilizer &amp; Bio-Inputs ($)</label>
              <input
                type="number"
                value={fertilizerCost}
                onChange={(e) => setFertilizerCost(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-white"
              />
            </div>
            <div>
              <label className="block text-[#B7E4A8] mb-1">Irrigation &amp; Labor ($)</label>
              <input
                type="number"
                value={irrigationLaborCost}
                onChange={(e) => setIrrigationLaborCost(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-white"
              />
            </div>
            <div>
              <label className="block text-[#B7E4A8] mb-1">Expected Revenue ($)</label>
              <input
                type="number"
                value={expectedRevenue}
                onChange={(e) => setExpectedRevenue(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-white"
              />
            </div>
          </div>
          <div className="rounded-2xl bg-[#123D2A]/75 border border-[#70C66B]/35 p-4 flex justify-between items-center">
            <div>
              <p className="text-xs text-[#B7E4A8]">Estimated Net Profit</p>
              <p className="font-display text-3xl font-bold text-white">
                ${netProfit.toLocaleString()}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold">
              ROI: {roiPct}%
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">
            {t.markets.fertilizerTitle}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[#B7E4A8]">
                  <th className="py-2.5 pr-3">Product</th>
                  <th className="py-2.5 px-3">AgriCo-op</th>
                  <th className="py-2.5 px-3">GreenSupply</th>
                  <th className="py-2.5 pl-3">ValleyDirect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {FERTILIZER_COMPARISON.map((row) => (
                  <tr key={row.product}>
                    <td className="py-3 pr-3 font-semibold text-white">{row.product}</td>
                    <td className="py-3 px-3 text-[#9AB3A1]">{row.agriCoop}</td>
                    <td className="py-3 px-3 text-[#9AB3A1]">{row.greenSupply}</td>
                    <td className="py-3 pl-3 font-bold text-[#70C66B]">{row.valleyDirect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Government Scheme Finder & Crop Insurance Assistant */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Landmark className="w-5 h-5 text-[#70C66B]" />
            {t.markets.schemesTitle}
          </h2>
          <div className="flex gap-1.5">
            {['All', 'Irrigation', 'Insurance', 'Soil Health'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSchemeFilter(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                  schemeFilter === cat
                    ? 'bg-[#70C66B] text-[#050E08]'
                    : 'bg-white/[0.05] text-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredSchemes.map((s) => (
            <div
              key={s.name}
              className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
            >
              <span className="px-2.5 py-0.5 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] text-[10px] font-bold">
                {s.category}
              </span>
              <h3 className="font-display font-bold text-sm text-white">{s.name}</h3>
              <p className="text-xs text-[#9AB3A1]">{s.benefit}</p>
              <p className="text-[11px] text-[#B7E4A8] pt-1 border-t border-white/10 flex items-start gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#70C66B] shrink-0 mt-0.5" />
                {s.eligibility}
              </p>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};
