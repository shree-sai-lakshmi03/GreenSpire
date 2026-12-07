import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Droplets,
  Leaf,
  MapPin,
  Plus,
  Sprout,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ActivityLogEntry,
  FarmRecord,
  GrowthStage,
  IrrigationType,
  SoilType,
} from '../types';

interface FarmsAndCalendarProps {
  farms: FarmRecord[];
  activityLogs: ActivityLogEntry[];
  onAddFarm: (farm: FarmRecord) => void;
  onUpdateStage: (farmId: string, stage: GrowthStage) => void;
}

const STAGES: Array<{
  stage: GrowthStage;
  daysRange: string;
  guidance: string;
  reminder: string;
}> = [
  {
    stage: 'Germination',
    daysRange: 'Days 1–14',
    guidance: 'Keep top 5 cm seedbed evenly moist without crusting; check emergence uniformity.',
    reminder: 'Inspect for damping-off in cool mornings',
  },
  {
    stage: 'Vegetative',
    daysRange: 'Days 15–42',
    guidance: 'Support canopy branching with balanced N-P-K and clean lower-stem airflow.',
    reminder: 'Scout lower foliage & install trellis/stakes',
  },
  {
    stage: 'Flowering',
    daysRange: 'Days 43–64',
    guidance: 'Maintain steady morning drip moisture to prevent pollen desiccation or blossom drop.',
    reminder: 'Shift fertilizer ratio toward K & Ca',
  },
  {
    stage: 'Fruiting',
    daysRange: 'Days 65–92',
    guidance: 'Avoid erratic moisture swings; prune senescent bottom leaves to block blight splash.',
    reminder: 'Weekly AI leaf scan + sticky trap review',
  },
  {
    stage: 'Harvesting',
    daysRange: 'Days 93–115',
    guidance: 'Taper irrigation slightly to concentrate fruit brix/dry matter and prevent splitting.',
    reminder: 'Record yield weight & post-harvest residue plan',
  },
];

export const FarmsAndCalendar: React.FC<FarmsAndCalendarProps> = ({
  farms,
  activityLogs,
  onAddFarm,
  onUpdateStage,
}) => {
  const { t } = useLanguage();
  const [selectedFarmId, setSelectedFarmId] = useState(farms[0]?.id ?? '');
  const [showAddModal, setShowAddModal] = useState(false);

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [cropType, setCropType] = useState('Heirloom Tomatoes');
  const [acreage, setAcreage] = useState(25);
  const [plantingDate, setPlantingDate] = useState('2026-11-01');
  const [expectedHarvest, setExpectedHarvest] = useState('2027-02-15');
  const [growthStage, setGrowthStage] = useState<GrowthStage>('Vegetative');
  const [soilType, setSoilType] = useState<SoilType>('Loamy');
  const [irrigationType, setIrrigationType] = useState<IrrigationType>('Drip');

  const activeFarm = farms.find((f) => f.id === selectedFarmId) ?? farms[0];
  const activeStageIdx = STAGES.findIndex((s) => s.stage === activeFarm?.growthStage);
  const farmActivities = activityLogs.filter((a) => a.farmName === activeFarm?.name);

  const handleCreateFarm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newFarm: FarmRecord = {
      id: `plot-${Date.now()}`,
      name: name.trim(),
      location: location.trim() || 'Nashik Valley, CA',
      acreage,
      cropType,
      plantingDate,
      growthStage,
      expectedHarvest,
      soilType,
      irrigationType,
      healthScore: 94,
      status: 'Healthy',
      plantsCount: acreage * 250,
      infectedCount: 0,
      soilPh: 6.5,
      moisture: 58,
    };
    onAddFarm(newFarm);
    setSelectedFarmId(newFarm.id);
    setName('');
    setLocation('');
    setShowAddModal(false);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {t.modules.farmsTitle}
          </h1>
          <p className="text-sm text-[#9AB3A1]">
            {t.modules.farmsSub}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm hover:bg-[#86d681] cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          {t.modules.addFarmBtn}
        </button>
      </div>

      {/* Multi-Farm Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {farms.map((farm) => {
          const isSelected = farm.id === activeFarm?.id;
          return (
            <button
              key={farm.id}
              type="button"
              onClick={() => setSelectedFarmId(farm.id)}
              className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#123D2A]/85 border-[#70C66B] shadow-[0_0_24px_rgba(112,198,107,0.2)]'
                  : 'glass-card border-white/10 hover:border-[#70C66B]/45'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-sm text-white truncate">
                  {farm.name}
                </span>
                <span className="text-[11px] font-bold text-[#70C66B]">{farm.healthScore}%</span>
              </div>
              <p className="text-xs text-[#B7E4A8] mt-1">{farm.cropType}</p>
              <p className="text-[11px] text-[#9AB3A1] mt-1 flex items-center gap-1 truncate">
                <MapPin className="w-3 h-3 text-[#70C66B] shrink-0" />
                {farm.location}
              </p>
              <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-[#9AB3A1]">
                <span>{farm.growthStage}</span>
                <span>{farm.acreage} ac</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Farm Profile + Crop Growth Calendar */}
      {activeFarm && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Farm Profile Details */}
          <div className="xl:col-span-5 glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-[#70C66B]" />
                  {activeFarm.name}
                </h2>
                <p className="text-xs text-[#9AB3A1]">{activeFarm.location}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] text-xs font-bold">
                {activeFarm.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1]">Crop &amp; Acreage</span>
                <p className="font-bold text-white mt-0.5">
                  {activeFarm.cropType} ({activeFarm.acreage} ac)
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1]">Soil &amp; Irrigation</span>
                <p className="font-bold text-white mt-0.5">
                  {activeFarm.soilType} · {activeFarm.irrigationType}
                </p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1]">Planting Date</span>
                <p className="font-bold text-white mt-0.5">{activeFarm.plantingDate}</p>
              </div>
              <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                <span className="text-[#9AB3A1]">Expected Harvest</span>
                <p className="font-bold text-[#70C66B] mt-0.5">{activeFarm.expectedHarvest}</p>
              </div>
            </div>

            {/* Farm Activity History */}
            <div className="space-y-2.5 pt-2 border-t border-white/10">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#B7E4A8]">
                Farm Irrigation, Fertilizer &amp; Health Log
              </h3>
              {farmActivities.length > 0 ? (
                farmActivities.map((act) => (
                  <div
                    key={act.id}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-xs flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-bold text-[#70C66B]">{act.category}</span>
                      <p className="text-white/90 mt-0.5">{act.description}</p>
                    </div>
                    <span className="text-[#9AB3A1] shrink-0">{act.date}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-[#9AB3A1]">
                  No recent field entries logged for this plot yet.
                </p>
              )}
            </div>
          </div>

          {/* Interactive 5-Stage Crop Growth Calendar */}
          <div className="xl:col-span-7 glass-card rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#70C66B]" />
                  Crop Growth Calendar ({activeFarm.cropType})
                </h2>
                <p className="text-xs text-[#9AB3A1]">
                  Click any phenological stage to update plot stage &amp; view tailored guidance
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#70C66B]">
                <Droplets className="w-4 h-4" />
                Moisture: {activeFarm.moisture}%
              </span>
            </div>

            <div className="space-y-3">
              {STAGES.map((item, idx) => {
                const isCurrent = item.stage === activeFarm.growthStage;
                const isDone = idx < activeStageIdx;
                return (
                  <div
                    key={item.stage}
                    onClick={() => onUpdateStage(activeFarm.id, item.stage)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        onUpdateStage(activeFarm.id, item.stage);
                      }
                    }}
                    className={`rounded-2xl p-4 border transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#123D2A]/85 border-[#70C66B] shadow-lg'
                        : isDone
                          ? 'bg-white/[0.04] border-[#70C66B]/30'
                          : 'bg-white/[0.02] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            isCurrent
                              ? 'bg-[#70C66B] text-[#050E08]'
                              : isDone
                                ? 'bg-[#70C66B]/25 text-[#70C66B]'
                                : 'bg-white/10 text-[#9AB3A1]'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </span>
                        <div>
                          <span className="font-display font-bold text-sm text-white">
                            {item.stage}
                          </span>
                          <span className="text-xs text-[#9AB3A1] ml-2">({item.daysRange})</span>
                        </div>
                      </div>
                      {isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#70C66B] text-[#050E08] text-[10px] font-bold uppercase">
                          Active Stage
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#9AB3A1] mt-2 pl-10">{item.guidance}</p>
                    <p className="text-[11px] text-[#B7E4A8] mt-1 pl-10 font-medium">
                      Reminder: {item.reminder}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Register Farm Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-lg w-full p-6 space-y-4 bg-[#07140C]">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Leaf className="w-5 h-5 text-[#70C66B]" />
                Register New Farm Plot
              </h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateFarm} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Farm / Plot Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="West Orchard E5"
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Crop Type
                  </label>
                  <input
                    type="text"
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">Location</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Napa North, CA"
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">Acreage</label>
                  <input
                    type="number"
                    min={1}
                    value={acreage}
                    onChange={(e) => setAcreage(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Planting Date
                  </label>
                  <input
                    type="date"
                    value={plantingDate}
                    onChange={(e) => setPlantingDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Expected Harvest
                  </label>
                  <input
                    type="date"
                    value={expectedHarvest}
                    onChange={(e) => setExpectedHarvest(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <select
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value as GrowthStage)}
                  className="px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                >
                  {STAGES.map((s) => (
                    <option key={s.stage} value={s.stage} className="bg-[#07140C]">
                      {s.stage}
                    </option>
                  ))}
                </select>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value as SoilType)}
                  className="px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                >
                  {(['Loamy', 'Clay Loam', 'Sandy Loam', 'Silt Loam'] as const).map((s) => (
                    <option key={s} value={s} className="bg-[#07140C]">
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  value={irrigationType}
                  onChange={(e) => setIrrigationType(e.target.value as IrrigationType)}
                  className="px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                >
                  {(['Drip', 'Sprinkler', 'Furrow', 'Rainfed'] as const).map((s) => (
                    <option key={s} value={s} className="bg-[#07140C]">
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-full glass-pill text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] cursor-pointer"
                >
                  Save Farm Plot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
