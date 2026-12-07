import React, { useState } from 'react';
import {
  CloudRain,
  CloudSun,
  Download,
  Droplets,
  FlaskConical,
  ShieldAlert,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  FarmRecord,
  GrowthStage,
  SoilMetrics,
  SoilType,
  WeatherSnapshot,
} from '../types';

interface SoilIrrigationWeatherProps {
  farms: FarmRecord[];
  soil: SoilMetrics;
  weather: WeatherSnapshot;
  defaultTab?: 'irrigation-soil' | 'weather';
}

export const SoilIrrigationWeather: React.FC<SoilIrrigationWeatherProps> = ({
  farms,
  soil,
  weather,
  defaultTab = 'irrigation-soil',
}) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'irrigation' | 'soil' | 'weather'>(
    defaultTab === 'weather' ? 'weather' : 'irrigation'
  );
  const [selectedFarmId, setSelectedFarmId] = useState(farms[0]?.id ?? '');
  const [soilMoistureInput, setSoilMoistureInput] = useState(soil.moisturePct);
  const [rainfallMmInput, setRainfallMmInput] = useState(weather.rainfallMm24h);

  const activeFarm = farms.find((f) => f.id === selectedFarmId) ?? farms[0];
  const stageBaseMm: Record<GrowthStage, number> = {
    Germination: 2.2,
    Vegetative: 3.5,
    Flowering: 4.6,
    Fruiting: 4.9,
    Harvesting: 2.7,
  };
  const soilTextureOffset: Record<SoilType, number> = {
    'Sandy Loam': 0.7,
    Loamy: 0,
    'Silt Loam': -0.2,
    'Clay Loam': -0.5,
  };

  const baseNeed =
    (stageBaseMm[activeFarm?.growthStage ?? 'Fruiting'] ?? 4.0) +
    (soilTextureOffset[activeFarm?.soilType ?? 'Loamy'] ?? 0);
  const moistureCredit = soilMoistureInput > 62 ? 1.1 : soilMoistureInput < 45 ? -0.6 : 0;
  const rainCredit = rainfallMmInput * 0.65;
  const netIrrigationMm = Math.max(0, Math.round((baseNeed - rainCredit - moistureCredit) * 10) / 10);

  const weeklySchedule = [
    { day: 'Mon', action: netIrrigationMm > 0 ? `${netIrrigationMm} mm Drip` : 'Skip', window: '06:00 AM', note: 'Early morning root pulse' },
    { day: 'Tue', action: `${Math.max(1.5, netIrrigationMm).toFixed(1)} mm Drip`, window: '06:00 AM', note: 'Sunny ETo peak' },
    { day: 'Wed', action: 'Skip Cycle', window: 'Rain Credit', note: '6.8 mm rainfall expected' },
    { day: 'Thu', action: `${Math.max(1.2, (netIrrigationMm * 0.8)).toFixed(1)} mm Drip`, window: '06:15 AM', note: 'Post-rain probe verify' },
    { day: 'Fri', action: `${netIrrigationMm > 0 ? netIrrigationMm : 2.8} mm Drip`, window: '06:00 AM', note: 'Warm afternoon compensation' },
  ];

  const handleExportSoilReport = () => {
    const content = `Greenspire Soil Health Report\nFarm: ${activeFarm?.name}\npH: ${soil.ph}\nMoisture: ${soilMoistureInput}%\nN: ${soil.nitrogenPct}% | P: ${soil.phosphorusPct}% | K: ${soil.potassiumPct}%\nOrganic Carbon: ${soil.organicCarbonPct}%\nEC: ${soil.ecDsM} dS/m\nRecommendation: ${soil.recommendation}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `greenspire-soil-report-${activeFarm?.id ?? 'farm'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t.modules.irrigationTitle}
          </h1>
          <p className="text-sm text-[#9AB3A1]">
            {t.modules.irrigationSub}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'irrigation' as const, label: 'Smart Irrigation' },
            { id: 'soil' as const, label: 'Soil Intelligence' },
            { id: 'weather' as const, label: 'Weather & Risk' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#70C66B] text-[#050E08]'
                  : 'glass-pill text-white/80 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SMART IRRIGATION PLANNER */}
      {activeTab === 'irrigation' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Droplets className="w-5 h-5 text-[#70C66B]" />
              Crop &amp; Weather Irrigation Calculator
            </h2>

            <div>
              <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                Select Farm Plot
              </label>
              <select
                value={selectedFarmId}
                onChange={(e) => setSelectedFarmId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
              >
                {farms.map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#07140C]">
                    {f.name} · {f.cropType} ({f.growthStage})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1]">Soil Texture</span>
                <p className="font-bold text-white mt-0.5">{activeFarm?.soilType}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1]">Growth Stage</span>
                <p className="font-bold text-[#70C66B] mt-0.5">{activeFarm?.growthStage}</p>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-white mb-1">
                <span>Live Soil Moisture</span>
                <span className="text-[#70C66B]">{soilMoistureInput}%</span>
              </div>
              <input
                type="range"
                min={25}
                max={85}
                value={soilMoistureInput}
                onChange={(e) => setSoilMoistureInput(Number(e.target.value))}
                className="w-full accent-[#70C66B]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-white mb-1">
                <span>24h Effective Rainfall</span>
                <span className="text-[#70C66B]">{rainfallMmInput.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                min={0}
                max={15}
                step={0.5}
                value={rainfallMmInput}
                onChange={(e) => setRainfallMmInput(Number(e.target.value))}
                className="w-full accent-[#70C66B]"
              />
            </div>

            <div className="rounded-2xl bg-[#123D2A]/80 border border-[#70C66B]/40 p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B7E4A8]">Recommended Net Irrigation</p>
                <p className="font-display text-3xl font-bold text-white mt-1">
                  {netIrrigationMm} mm/day
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold">
                {activeFarm?.irrigationType}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-white">
              Weather-Adjusted Irrigation Schedule &amp; Conservation
            </h2>
            <div className="space-y-2.5">
              {weeklySchedule.map((row) => (
                <div
                  key={row.day}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span className="font-display font-bold text-[#70C66B] w-12">{row.day}</span>
                  <span className="font-bold text-white flex-1">{row.action}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-[#B7E4A8]">
                    {row.window}
                  </span>
                  <span className="text-[#9AB3A1] w-full sm:w-auto sm:text-right">{row.note}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 text-xs">
              <p className="font-bold text-[#B7E4A8]">Water Conservation Recommendations</p>
              <ul className="space-y-1 text-[#9AB3A1]">
                <li>• Pulse drip cycles between 05:30 and 08:00 AM to cut evaporation loss by 24%.</li>
                <li>• Maintain 5 cm straw mulch along {activeFarm?.name} rows to conserve soil moisture.</li>
                <li>• Automatic rain-skip threshold active whenever 24h precipitation exceeds 5.0 mm.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SOIL HEALTH INTELLIGENCE */}
      {activeTab === 'soil' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-[#70C66B]" />
                Comprehensive Soil Chemistry Metrics
              </h2>
              <button
                type="button"
                onClick={handleExportSoilReport}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Soil Report
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Soil pH', val: `${soil.ph}` },
                { label: 'Organic Carbon', val: `${soil.organicCarbonPct}%` },
                { label: 'EC (Salinity)', val: `${soil.ecDsM} dS/m` },
                { label: 'Organic Matter', val: `${soil.organicMatterPct}%` },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-center"
                >
                  <p className="text-[11px] text-[#9AB3A1]">{m.label}</p>
                  <p className="font-display text-xl font-bold text-[#70C66B] mt-1">{m.val}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              {[
                { label: 'Nitrogen (N)', value: soil.nitrogenPct, note: 'Adequate for fruiting; hold extra top-dress' },
                { label: 'Phosphorus (P)', value: soil.phosphorusPct, note: 'Available at pH 6.4' },
                { label: 'Potassium (K)', value: soil.potassiumPct, note: 'Strong cellular disease resilience' },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-white">{item.label}</span>
                    <span className="text-[#70C66B] font-bold">{item.value}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#70C66B]"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-[#9AB3A1]">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 glass-card rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Crop Suitability Insights &amp; Nutrient Plan
            </h2>
            <div className="space-y-2.5">
              {soil.suitabilityNotes.map((row) => (
                <div
                  key={row.crop}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-sm text-white">{row.crop}</p>
                    <p className="text-xs text-[#9AB3A1] mt-0.5">{row.reason}</p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                      row.suitability === 'Optimal'
                        ? 'bg-[#70C66B]/20 text-[#B7E4A8]'
                        : row.suitability === 'Good'
                          ? 'bg-sky-500/20 text-sky-300'
                          : 'bg-amber-500/20 text-amber-300'
                    }`}
                  >
                    {row.suitability}
                  </span>
                </div>
              ))}
            </div>
            <div className="rounded-xl bg-[#123D2A]/70 border border-[#70C66B]/30 p-4 text-xs text-[#B7E4A8]">
              <strong>Soil Management Summary:</strong> {soil.recommendation}
            </div>
          </div>
        </div>
      )}

      {/* WEATHER INTELLIGENCE */}
      {activeTab === 'weather' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <CloudSun className="w-5 h-5 text-[#70C66B]" />
                Current Field Weather
              </h2>
              <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold">
                Disease Risk: {weather.fungalRiskLevel}
              </span>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#123D2A] to-[#1B5E3B]/75 border border-[#70C66B]/30 p-5 flex items-center justify-between">
              <div>
                <p className="text-xs text-[#B7E4A8]">{weather.condition}</p>
                <p className="font-display text-4xl font-bold text-white mt-1">
                  {weather.temperatureC}°C
                </p>
                <p className="text-xs text-white/75 mt-1">24h Rainfall: {weather.rainfallMm24h} mm</p>
              </div>
              <Sun className="w-12 h-12 text-[#70C66B]" />
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1] flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-[#70C66B]" /> Humidity
                </span>
                <p className="font-bold text-lg text-white mt-1">{weather.humidityPct}%</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1] flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-[#70C66B]" /> Wind
                </span>
                <p className="font-bold text-lg text-white mt-1">{weather.windKmh} km/h</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1] flex items-center gap-1">
                  <CloudRain className="w-3.5 h-3.5 text-[#70C66B]" /> Rain
                </span>
                <p className="font-bold text-lg text-white mt-1">{weather.rainChancePct}%</p>
              </div>
            </div>

            <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3.5 flex items-start gap-2.5 text-xs text-amber-200">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                <strong>Environmental Stress &amp; Irrigation Alert:</strong> Elevated morning RH
                ({weather.humidityPct}%) increases Alternaria spore risk. Delay overhead spraying and
                reduce Wednesday drip by 60% ahead of 6.8 mm rain.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Thermometer className="w-5 h-5 text-[#70C66B]" />
              5-Day Forecast &amp; 14-Day Historical Weather Comparison
            </h2>

            <div className="grid grid-cols-5 gap-2.5">
              {weather.forecast.map((d) => (
                <div
                  key={d.day}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-center"
                >
                  <p className="text-xs font-bold text-white">{d.day}</p>
                  <p className="text-lg font-bold text-[#70C66B] mt-1">{d.tempHigh}°</p>
                  <p className="text-[11px] text-[#9AB3A1]">{d.humidity}% RH</p>
                  <p className="text-[10px] text-[#B7E4A8] mt-1">{d.rainMm} mm</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-3">
              <p className="text-xs font-bold text-[#B7E4A8]">
                Historical 14-Day Humidity &amp; Rainfall Trend
              </p>
              <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
                {weather.historical14d.map((pt) => (
                  <div key={pt.label} className="flex flex-col items-center gap-1 h-full justify-end">
                    <div
                      className="w-full max-w-[26px] rounded-t-md bg-[#70C66B]/75"
                      style={{ height: `${pt.avgHumidity}%` }}
                      title={`${pt.avgTemp}°C · ${pt.avgHumidity}% RH · ${pt.rainMm} mm`}
                    />
                    <span className="text-[10px] text-[#9AB3A1]">{pt.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
