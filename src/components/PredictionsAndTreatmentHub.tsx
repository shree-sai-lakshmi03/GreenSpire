import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRightLeft,
  Award,
  CheckCircle2,
  Radar,
  RefreshCw,
  ShieldCheck,
  Sprout,
  TrendingUp,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CommunityAlert, FarmRecord, SoilMetrics, WeatherSnapshot } from '../types';

interface PredictionsAndTreatmentHubProps {
  farms: FarmRecord[];
  alerts: CommunityAlert[];
  soil: SoilMetrics;
  weather: WeatherSnapshot;
}

export const PredictionsAndTreatmentHub: React.FC<PredictionsAndTreatmentHubProps> = ({
  farms,
  alerts,
  soil,
  weather,
}) => {
  const { t } = useLanguage();
  // Yield Predictor State
  const [yieldCrop, setYieldCrop] = useState<'Tomato' | 'Rice' | 'Wheat' | 'Cotton' | 'Sugarcane' | 'Banana'>('Tomato');
  const [yieldAcres, setYieldAcres] = useState(12);
  const [irrigationQuality, setIrrigationQuality] = useState<'Optimal Drip' | 'Moderate' | 'Rainfed'>('Optimal Drip');

  // Treatment Effectiveness Tracker State
  const beforeRef = useRef<HTMLInputElement | null>(null);
  const afterRef = useRef<HTMLInputElement | null>(null);
  const [beforeImg, setBeforeImg] = useState('/images/sample-tomato-blight.jpg');
  const [afterImg, setAfterImg] = useState('/images/sample-healthy-corn.jpg');
  const [treatmentResult, setTreatmentResult] = useState<{
    lesionDropPct: number;
    recoveryScore: number;
    verdict: string;
  }>({
    lesionDropPct: 64,
    recoveryScore: 86,
    verdict: 'Significant Improvement — Lower-canopy lesions stabilized and new foliage is clean.',
  });

  // Yield Calculation (Demo Model)
  const baseYieldPerAcreTonnes: Record<typeof yieldCrop, number> = {
    Tomato: 14.2,
    Rice: 2.8,
    Wheat: 2.2,
    Cotton: 1.4,
    Sugarcane: 38.0,
    Banana: 18.5,
  };
  const irrMult =
    irrigationQuality === 'Optimal Drip' ? 1.12 : irrigationQuality === 'Moderate' ? 0.96 : 0.82;
  const soilMult = soil.ph >= 6.0 && soil.ph <= 6.8 ? 1.06 : 0.92;
  const estTonnes =
    Math.round(baseYieldPerAcreTonnes[yieldCrop] * yieldAcres * irrMult * soilMult * 10) / 10;

  // Outbreak Risk Prediction
  const outbreakRiskPct = Math.min(
    94,
    Math.round(weather.humidityPct * 0.55 + alerts.length * 6.5)
  );

  // Sustainability Score Breakdown
  const sustainabilityItems = [
    { label: 'Water Conservation (Drip + Rain Skip)', score: 91 },
    { label: 'Soil Health & Organic Carbon (2.8%)', score: 88 },
    { label: 'Biological & IPM First Defense', score: 86 },
    { label: 'Multi-Crop Diversity (4 Active Crops)', score: 85 },
  ];
  const overallSustainability = Math.round(
    sustainabilityItems.reduce((a, b) => a + b.score, 0) / sustainabilityItems.length
  );

  const handlePhotoSwap = (file: File, which: 'before' | 'after') => {
    const reader = new FileReader();
    reader.onload = () => {
      if (which === 'before') setBeforeImg(reader.result as string);
      else setAfterImg(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const runTreatmentCompare = () => {
    setTreatmentResult({
      lesionDropPct: 68,
      recoveryScore: 89,
      verdict:
        'Visible Symptom Recovery Confirmed — Necrotic halo expansion halted; continue preventive schedule for 4 more days (Demo Analysis).',
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* High-Clarity Predictions Background Image */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/predictions-bg.jpg"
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
      {/* Signature Feature Banner: "Your Neighbour's Crop Health Matters" */}
      <div className="glass-card rounded-3xl p-6 sm:p-7 border-[#70C66B]/45 bg-gradient-to-r from-[#123D2A]/95 via-[#0C2A1C]/90 to-[#07140C]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold">
              <Radar className="w-3.5 h-3.5" />
              {t.predictions.signatureBadge}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t.predictions.title}
            </h1>
            <p className="text-sm text-[#B7E4A8]">
              {t.predictions.subtitle}
            </p>
          </div>
          <div className="rounded-2xl bg-black/35 border border-[#70C66B]/40 px-5 py-3 text-center shrink-0">
            <p className="text-[11px] text-[#B7E4A8] uppercase font-bold">
              {t.predictions.probLabel}
            </p>
            <p className="font-display text-3xl font-bold text-[#70C66B]">{outbreakRiskPct}%</p>
            <p className="text-[10px] text-[#9AB3A1]">Solanaceae &amp; Cereal Cluster</p>
          </div>
        </div>
      </div>

      {/* Row 1: Disease Outbreak Prediction + Crop Yield Prediction */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Disease Outbreak Prediction */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            {t.predictions.outbreakTitle}
          </h2>
          <p className="text-xs text-[#9AB3A1]">
            Combines regional reports ({alerts.length}), relative humidity ({weather.humidityPct}%),
            and temperature ({weather.temperatureC}°C) across {farms.length} registered plots.
          </p>

          <div className="space-y-3">
            {[
              {
                crop: 'Tomato & Potato (Early Blight)',
                risk: outbreakRiskPct,
                advice: 'High spore germination window — switch to 06:00 AM drip & mulch beds.',
              },
              {
                crop: 'Rice & Wheat (Blast / Leaf Rust)',
                risk: 58,
                advice: 'Moderate wind dispersal risk from Sinnar Valley corridor.',
              },
              {
                crop: 'Cotton & Sugarcane (Leaf Spot)',
                risk: 34,
                advice: 'Low current risk — maintain weekly border scouting.',
              },
            ].map((item) => (
              <div
                key={item.crop}
                className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-1.5"
              >
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-white">{item.crop}</span>
                  <span className={item.risk >= 70 ? 'text-amber-300' : 'text-[#70C66B]'}>
                    {item.risk}% Risk
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.risk >= 70 ? 'bg-amber-400' : 'bg-[#70C66B]'
                    }`}
                    style={{ width: `${item.risk}%` }}
                  />
                </div>
                <p className="text-[11px] text-[#9AB3A1]">{item.advice}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Crop Yield Prediction */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#70C66B]" />
            {t.predictions.yieldTitle}
          </h2>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#B7E4A8] mb-1">Crop</label>
              <select
                value={yieldCrop}
                onChange={(e) => setYieldCrop(e.target.value as typeof yieldCrop)}
                className="w-full px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              >
                {(['Tomato', 'Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Banana'] as const).map((c) => (
                  <option key={c} value={c} className="bg-[#07140C]">
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#B7E4A8] mb-1">Acres</label>
              <input
                type="number"
                min={1}
                max={500}
                value={yieldAcres}
                onChange={(e) => setYieldAcres(Math.max(1, Number(e.target.value)))}
                className="w-full px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#B7E4A8] mb-1">Irrigation</label>
              <select
                value={irrigationQuality}
                onChange={(e) => setIrrigationQuality(e.target.value as typeof irrigationQuality)}
                className="w-full px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              >
                <option value="Optimal Drip" className="bg-[#07140C]">Optimal Drip</option>
                <option value="Moderate" className="bg-[#07140C]">Moderate</option>
                <option value="Rainfed" className="bg-[#07140C]">Rainfed</option>
              </select>
            </div>
          </div>

          <div className="rounded-2xl bg-[#123D2A]/75 border border-[#70C66B]/35 p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#B7E4A8]">Estimated Expected Harvest</p>
              <p className="font-display text-4xl font-bold text-white mt-1">
                {estTonnes} <span className="text-lg text-[#70C66B]">tonnes</span>
              </p>
              <p className="text-[11px] text-[#9AB3A1] mt-1">
                Adjusted for pH {soil.ph}, Potassium {soil.potassiumPct}%, &amp; {irrigationQuality}
              </p>
            </div>
            <Sprout className="w-11 h-11 text-[#70C66B]" />
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-xs text-[#9AB3A1]">
            <strong className="text-white">{t.predictions.rotationPrefix}</strong>{' '}
            <span className="text-[#70C66B] font-semibold">{yieldCrop}</span>, rotate to{' '}
            <span className="text-[#B7E4A8] font-semibold">
              {yieldCrop === 'Tomato'
                ? 'Sweet Corn or Legume Cover (Crimson Clover)'
                : yieldCrop === 'Rice'
                  ? 'Moong / Black Gram Pulse Crop'
                  : 'Soybean or Nitrogen-fixing Pulses'}
            </span>{' '}
            to break soil-borne pathogen cycles and restore root-zone nitrogen.
          </div>
        </div>
      </div>

      {/* Row 2: Treatment Effectiveness Tracker + Farm Sustainability Score */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Treatment Effectiveness Tracker */}
        <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-[#70C66B]" />
              {t.predictions.treatmentTitle}
            </h2>
            <button
              type="button"
              onClick={runTreatmentCompare}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {t.predictions.compareBtn}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-amber-300">Before Treatment (Day 1)</span>
                <button
                  type="button"
                  onClick={() => beforeRef.current?.click()}
                  className="text-[11px] text-[#B7E4A8] underline cursor-pointer"
                >
                  Upload Photo
                </button>
              </div>
              <input
                ref={beforeRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handlePhotoSwap(f, 'before');
                }}
              />
              <img src={beforeImg} alt="Before treatment" className="w-full h-36 object-cover rounded-xl" />
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-[#70C66B]/30 p-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#70C66B]">After Treatment (Day 7)</span>
                <button
                  type="button"
                  onClick={() => afterRef.current?.click()}
                  className="text-[11px] text-[#B7E4A8] underline cursor-pointer"
                >
                  <UploadCloud className="w-3 h-3 inline mr-1" />
                  Upload Photo
                </button>
              </div>
              <input
                ref={afterRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handlePhotoSwap(f, 'after');
                }}
              />
              <img src={afterImg} alt="After treatment" className="w-full h-36 object-cover rounded-xl" />
            </div>
          </div>

          <div className="rounded-xl bg-[#123D2A]/70 border border-[#70C66B]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-[#70C66B] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Recovery Score: {treatmentResult.recoveryScore}% · Lesion Area Reduced by{' '}
                {treatmentResult.lesionDropPct}%
              </p>
              <p className="text-xs text-white/85">{treatmentResult.verdict}</p>
            </div>
          </div>
        </div>

        {/* Farm Sustainability Score */}
        <div className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-[#70C66B]" />
              {t.predictions.sustainabilityTitle}
            </h2>
            <span className="px-3 py-1 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold">
              {overallSustainability} / 100
            </span>
          </div>

          <div className="space-y-3">
            {sustainabilityItems.map((item) => (
              <div key={item.label} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/90">{item.label}</span>
                  <span className="font-bold text-[#70C66B]">{item.score}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#70C66B]"
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex items-start gap-2.5 text-xs text-[#B7E4A8]">
            <ShieldCheck className="w-4 h-4 text-[#70C66B] shrink-0 mt-0.5" />
            <span>
              Eligible for Eco-Certified Buyer Premium &amp; Drip Conservation Subsidy checks.
            </span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};
