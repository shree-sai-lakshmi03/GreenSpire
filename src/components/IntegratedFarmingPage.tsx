import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  Info,
  Layers,
  MapPin,
  Plus,
  Search,
  ShieldAlert,
  Sparkles,
  Sprout,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { INTEGRATED_SYSTEMS } from '../data/integratedFarmingData';
import { evaluateAllSystems } from '../data/integratedFarmingRules';
import {
  EvidenceStatus,
  FarmRecord,
  FarmerActivityItem,
  FarmerProfile,
  IntegratedFarmingContext,
  IntegratedSystemSpec,
  PesticideIntensity,
  SystemEvaluationResult,
  WaterAvailability,
} from '../types';

interface IntegratedFarmingPageProps {
  farmer: FarmerProfile;
  farms: FarmRecord[];
  activities: FarmerActivityItem[];
  onActivitiesChange: React.Dispatch<React.SetStateAction<FarmerActivityItem[]>>;
  evaluationResults: SystemEvaluationResult[] | null;
  onEvaluationResultsChange: (results: SystemEvaluationResult[] | null) => void;
}

type TabKey = 'activities' | 'discover' | 'recommend' | 'resources';

const ACTIVITY_CATEGORIES = [
  'Crop cultivation',
  'Dairy and livestock',
  'Poultry',
  'Fish farming',
  'Shrimp, prawn and crab farming',
  'Beekeeping',
  'Sericulture',
  'Mushroom cultivation',
  'Vermicomposting',
  'Agroforestry',
  'Fodder cultivation',
  'Other aquaculture and specialized farming',
] as const;

interface FarmerActivityItem {
  id: string;
  category: string;
  speciesOrCrop: string;
  scaleLabel: string;
  seasonOrCycle: string;
  infrastructure: string;
  byproducts: string;
}

const EVIDENCE_BADGE: Record<
  EvidenceStatus,
  { label: string; className: string }
> = {
  established: {
    label: 'Established Practice',
    className: 'bg-[#70C66B]/15 text-[#B7E4A8] border-[#70C66B]/40',
  },
  conditional: {
    label: 'Conditional Practice',
    className: 'bg-amber-500/15 text-amber-200 border-amber-400/40',
  },
  expert_verification_required: {
    label: 'Expert Verification Required',
    className: 'bg-orange-500/15 text-orange-200 border-orange-400/40',
  },
};

export const IntegratedFarmingPage: React.FC<IntegratedFarmingPageProps> = ({
  farmer,
  farms,
  activities,
  onActivitiesChange: setActivities,
  evaluationResults,
  onEvaluationResultsChange: setEvaluationResults,
}) => {
  const [activeTab, setActiveTab] = useState<TabKey>('activities');
  const [selectedFarmId, setSelectedFarmId] = useState<string>(
    farms[0]?.id ?? 'all'
  );

  // Dynamic Add Activity Form
  const [newCategory, setNewCategory] = useState<string>(ACTIVITY_CATEGORIES[0]);
  const [newSpecies, setNewSpecies] = useState('');
  const [newScale, setNewScale] = useState('');
  const [newSeason, setNewSeason] = useState('');
  const [newInfra, setNewInfra] = useState('');
  const [newByproducts, setNewByproducts] = useState('');

  // Discover Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [evidenceFilter, setEvidenceFilter] = useState<string>('all');

  // Context for Stage 1-2 Evaluation
  const [waterAvailability, setWaterAvailability] = useState<WaterAvailability | ''>('Seasonal');
  const [pesticideIntensity, setPesticideIntensity] = useState<PesticideIntensity | ''>('low');
  const [selectedInfra, setSelectedInfra] = useState<string[]>(['shaded_shed']);
  const [objectives] = useState<string[]>(['Additional income', 'Waste reduction']);

  // Implementation Details Modal
  const [detailSystem, setDetailSystem] = useState<IntegratedSystemSpec | null>(null);

  const selectedFarms = useMemo(() => {
    if (selectedFarmId === 'all') return farms;
    return farms.filter((f) => f.id === selectedFarmId);
  }, [farms, selectedFarmId]);

  const totalAcreage = useMemo(
    () => selectedFarms.reduce((sum, f) => sum + f.acreage, 0),
    [selectedFarms]
  );

  const activeLocation =
    selectedFarms[0]?.location ?? farmer.location;

  const filteredSystems = useMemo(() => {
    return INTEGRATED_SYSTEMS.filter((sys) => {
      const matchesSearch =
        sys.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sys.howItWorks.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sys.activitiesInvolved.some((a) =>
          a.toLowerCase().includes(searchQuery.toLowerCase())
        );
      const matchesEvidence =
        evidenceFilter === 'all' || sys.evidence.status === evidenceFilter;
      return matchesSearch && matchesEvidence;
    });
  }, [searchQuery, evidenceFilter]);

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpecies.trim()) return;
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        category: newCategory,
        speciesOrCrop: newSpecies.trim(),
        scaleLabel: newScale.trim() || 'Unspecified',
        seasonOrCycle: newSeason.trim() || 'Year-round',
        infrastructure: newInfra.trim(),
        byproducts: newByproducts.trim(),
      },
      ...prev,
    ]);
    setNewSpecies('');
    setNewScale('');
    setNewSeason('');
    setNewInfra('');
    setNewByproducts('');
  };

  const handleRemoveActivity = (id: string) => {
    setActivities((prev) => prev.filter((a) => a.id !== id));
  };

  const toggleInfra = (key: string) => {
    setSelectedInfra((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleEvaluateOpportunities = () => {
    const byproducts = activities
      .map((a) => a.byproducts)
      .filter(Boolean);

    const context: IntegratedFarmingContext = {
      waterAvailability: waterAvailability || undefined,
      pesticideIntensity: pesticideIntensity || undefined,
      availableByproducts: byproducts,
      existingInfrastructure: selectedInfra,
      objectives,
    };

    const results = evaluateAllSystems(farmer, selectedFarms, context);
    setEvaluationResults(results);
    setActiveTab('recommend');
  };

  return (
    <div className="relative min-h-screen bg-[#111916] text-[#E8E5DA] pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* High-Clarity Integrated Farming Background Image */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/integrated-farming-bg.jpg"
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
      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        {/* A. Page Header (Open Editorial Layout) */}
        <div className="pb-6 border-b border-[#B6C5B0]/15">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#70C66B]/15 border border-[#70C66B]/30 text-[#B7E4A8] text-xs font-medium mb-3">
                <Layers className="w-3.5 h-3.5" />
                AgriSentry · Integrated Farming Intelligence
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Integrated Farming Intelligence
              </h1>
              <p className="text-sm text-[#9AB3A1] mt-1 max-w-2xl">
                Discover how your farming activities can work together to improve resource efficiency, diversify income and reduce agricultural waste.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-[#050E08]/70 border border-white/10 rounded-xl px-3.5 py-2">
                <label className="block text-[10px] uppercase tracking-wider text-[#9AB3A1]">
                  Selected Farm
                </label>
                <select
                  value={selectedFarmId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedFarmId(id);
                    const matched = farms.find((f) => f.id === id);
                    if (matched) {
                      setWaterAvailability(
                        matched.irrigationType === 'Rainfed' ? 'Rainfed' : 'Seasonal'
                      );
                    }
                  }}
                  className="bg-transparent text-sm font-medium text-white focus:outline-none"
                >
                  <option value="all" className="bg-[#050E08]">
                    All Farms ({farms.length})
                  </option>
                  {farms.map((f) => (
                    <option key={f.id} value={f.id} className="bg-[#050E08]">
                      {f.name} ({f.cropType})
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleEvaluateOpportunities}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#70C66B] text-[#050E08] font-semibold text-sm hover:bg-[#B7E4A8] transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Evaluate Opportunities
              </button>
            </div>
          </div>

          {/* Context Summary Strip */}
          <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div>
              <span className="text-[#9AB3A1] block">Farmer</span>
              <span className="font-semibold text-white">{farmer.name}</span>
            </div>
            <div>
              <span className="text-[#9AB3A1] block">Location</span>
              <span className="font-semibold text-white inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#70C66B]" />
                {activeLocation}
              </span>
            </div>
            <div>
              <span className="text-[#9AB3A1] block">Total Acreage</span>
              <span className="font-semibold text-white">{totalAcreage.toFixed(1)} acres</span>
            </div>
            <div>
              <span className="text-[#9AB3A1] block">Active Activities</span>
              <span className="font-semibold text-[#B7E4A8]">{activities.length} logged (session only)</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 pb-3">
          {(
            [
              { id: 'activities', label: 'My Farming Activities' },
              { id: 'discover', label: `Discover Systems (${INTEGRATED_SYSTEMS.length})` },
              { id: 'recommend', label: 'Recommended Combinations' },
              { id: 'resources', label: 'Resource Relationships' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1B5E3B] text-white border border-[#70C66B]/40'
                  : 'bg-white/[0.04] text-[#9AB3A1] hover:text-white border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* B. My Farming Activities */}
        {activeTab === 'activities' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={handleAddActivity}
              className="lg:col-span-1 rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-4 h-fit"
            >
              <h2 className="text-base font-semibold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#70C66B]" />
                Add Farming Activity
              </h2>
              <div>
                <label className="block text-xs text-[#9AB3A1] mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-sm text-white"
                >
                  {ACTIVITY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-[#9AB3A1] mb-1">
                  {newCategory.includes('Crop') || newCategory.includes('Fodder')
                    ? 'Crop / Variety *'
                    : 'Species / Activity Name *'}
                </label>
                <input
                  type="text"
                  required
                  value={newSpecies}
                  onChange={(e) => setNewSpecies(e.target.value)}
                  placeholder="e.g., Paddy, Dairy Cattle, Tilapia"
                  className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#9AB3A1] mb-1">Area / Quantity</label>
                  <input
                    type="text"
                    value={newScale}
                    onChange={(e) => setNewScale(e.target.value)}
                    placeholder="e.g., 2 acres / 5 cows"
                    className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#9AB3A1] mb-1">Season / Cycle</label>
                  <input
                    type="text"
                    value={newSeason}
                    onChange={(e) => setNewSeason(e.target.value)}
                    placeholder="e.g., Kharif / Perennial"
                    className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-sm text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#9AB3A1] mb-1">Available Byproducts</label>
                <input
                  type="text"
                  value={newByproducts}
                  onChange={(e) => setNewByproducts(e.target.value)}
                  placeholder="e.g., Paddy straw, Cattle dung"
                  className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#1B5E3B] hover:bg-[#70C66B] hover:text-[#050E08] text-white font-semibold text-sm transition cursor-pointer"
              >
                Add to Session
              </button>
              <p className="text-[11px] text-[#9AB3A1]">
                Note: Changes are stored in local browser session state only.
              </p>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {activities.length === 0 ? (
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-8 text-center text-[#9AB3A1]">
                  No activities logged yet. Add a crop, livestock, or aquaculture activity to begin.
                </div>
              ) : (
                activities.map((act) => (
                  <div
                    key={act.id}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Sprout className="w-4 h-4 text-[#70C66B]" />
                        <span className="font-semibold text-white">{act.speciesOrCrop}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-[#123D2A] text-[#B7E4A8]">
                          {act.category}
                        </span>
                      </div>
                      <p className="text-xs text-[#9AB3A1]">
                        Scale: {act.scaleLabel} · Cycle: {act.seasonOrCycle}
                      </p>
                      {act.byproducts && (
                        <p className="text-xs text-amber-200/90">
                          Byproducts: {act.byproducts}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => handleRemoveActivity(act.id)}
                      className="p-2 rounded-lg text-[#9AB3A1] hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                      aria-label="Remove activity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* C. Discover Integrated Farming Systems */}
        {activeTab === 'discover' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#9AB3A1] absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search systems, crops, fish, poultry, mushroom..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white"
                />
              </div>
              <select
                value={evidenceFilter}
                onChange={(e) => setEvidenceFilter(e.target.value)}
                className="rounded-xl bg-[#050E08] border border-white/15 px-3.5 py-2.5 text-sm text-white"
              >
                <option value="all">All Evidence Levels</option>
                <option value="established">Established Practice</option>
                <option value="conditional">Conditional Practice</option>
                <option value="expert_verification_required">Expert Verification Required</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredSystems.map((sys) => {
                const badge = EVIDENCE_BADGE[sys.evidence.status];
                return (
                  <div
                    key={sys.id}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-semibold text-white">{sys.name}</h3>
                        <span
                          className={`text-[11px] px-2.5 py-0.5 rounded-full border shrink-0 ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-xs text-[#9AB3A1]">{sys.howItWorks}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {sys.activitiesInvolved.map((a) => (
                          <span
                            key={a}
                            className="text-[11px] px-2 py-0.5 rounded-md bg-[#123D2A]/80 text-[#B7E4A8] capitalize"
                          >
                            {a.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                      <div className="text-xs space-y-1 pt-1">
                        <p className="text-white/90">
                          <span className="text-[#70C66B] font-medium">Key Exchange:</span>{' '}
                          {sys.resourceExchanges[0]?.resource} → {sys.resourceExchanges[0]?.benefit}
                        </p>
                        <p className="text-amber-200/80">
                          <span className="font-medium">Risks:</span> {sys.risks.join(', ')}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setDetailSystem(sys)}
                      className="w-full py-2 rounded-xl bg-white/[0.05] hover:bg-[#1B5E3B] text-sm font-medium text-white transition cursor-pointer"
                    >
                      View Implementation Details
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* D. Recommended Combinations */}
        {activeTab === 'recommend' && (
          <div className="space-y-6">
            {/* Context Controls */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Farm Context for Deterministic Rule Engine
                  </h2>
                  <p className="text-xs text-[#9AB3A1]">
                    Leave a field blank to test the &quot;Needs More Information&quot; safety state.
                  </p>
                </div>
                <button
                  onClick={handleEvaluateOpportunities}
                  className="px-4 py-2 rounded-xl bg-[#70C66B] text-[#050E08] font-semibold text-sm hover:bg-[#B7E4A8] transition cursor-pointer"
                >
                  Run Evaluation
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <label className="block text-xs text-[#9AB3A1] mb-1">Water Availability</label>
                  <select
                    value={waterAvailability}
                    onChange={(e) => setWaterAvailability(e.target.value as WaterAvailability | '')}
                    className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="">-- Unspecified --</option>
                    <option value="Rainfed">Rainfed</option>
                    <option value="Seasonal">Seasonal</option>
                    <option value="Perennial">Perennial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#9AB3A1] mb-1">Pesticide Intensity</label>
                  <select
                    value={pesticideIntensity}
                    onChange={(e) => setPesticideIntensity(e.target.value as PesticideIntensity | '')}
                    className="w-full rounded-xl bg-[#050E08] border border-white/15 px-3 py-2 text-white"
                  >
                    <option value="">-- Unspecified --</option>
                    <option value="none">None (Organic)</option>
                    <option value="low">Low</option>
                    <option value="moderate">Moderate</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#9AB3A1] mb-1">Existing Infrastructure</label>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      { id: 'shaded_shed', label: 'Shaded Shed' },
                      { id: 'fish_pond', label: 'Fish Pond' },
                      { id: 'perimeter_netting', label: 'Netting' },
                      { id: 'reliable_power', label: 'Reliable Power' },
                    ].map((inf) => (
                      <button
                        key={inf.id}
                        type="button"
                        onClick={() => toggleInfra(inf.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs border transition cursor-pointer ${
                          selectedInfra.includes(inf.id)
                            ? 'bg-[#1B5E3B] border-[#70C66B] text-white'
                            : 'bg-[#050E08] border-white/15 text-[#9AB3A1]'
                        }`}
                      >
                        {inf.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {!evaluationResults ? (
              <div className="rounded-2xl bg-white/[0.02] border border-white/10 p-8 text-center text-[#9AB3A1]">
                Click <strong className="text-white">Evaluate Opportunities</strong> to run the Stage 1–2 compatibility engine.
              </div>
            ) : (
              <div className="space-y-4">
                {evaluationResults.map((res) => {
                  const spec = INTEGRATED_SYSTEMS.find((s) => s.id === res.systemId)!;
                  const badge = EVIDENCE_BADGE[res.evidenceStatus];
                  return (
                    <div
                      key={res.systemId}
                      className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          {res.status === 'compatible' && (
                            <CheckCircle2 className="w-5 h-5 text-[#70C66B]" />
                          )}
                          {res.status === 'needs_more_information' && (
                            <HelpCircle className="w-5 h-5 text-amber-300" />
                          )}
                          {res.status === 'incompatible' && (
                            <XCircle className="w-5 h-5 text-orange-400" />
                          )}
                          <h3 className="text-base font-semibold text-white">{res.systemName}</h3>
                          <span className={`text-[11px] px-2.5 py-0.5 rounded-full border ${badge.className}`}>
                            {badge.label}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {res.scoreBreakdown && (
                            <span className="text-sm font-bold text-[#B7E4A8]">
                              Structural Fit: {res.scoreBreakdown.totalScore}/100
                            </span>
                          )}
                          <span
                            className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${
                              res.status === 'compatible'
                                ? 'bg-[#70C66B]/20 text-[#B7E4A8]'
                                : res.status === 'needs_more_information'
                                ? 'bg-amber-500/20 text-amber-200'
                                : 'bg-orange-500/20 text-orange-200'
                            }`}
                          >
                            {res.status === 'compatible'
                              ? 'Compatible'
                              : res.status === 'needs_more_information'
                              ? 'Needs More Information'
                              : 'Not Suitable'}
                          </span>
                        </div>
                      </div>

                      {res.status === 'needs_more_information' && (
                        <p className="text-xs text-amber-200">
                          Missing required information: {res.missingInformation.join(', ')}
                        </p>
                      )}

                      {res.status === 'incompatible' && (
                        <ul className="text-xs text-orange-200 list-disc list-inside space-y-1">
                          {res.failedConstraints.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      )}

                      {res.scoreBreakdown && (
                        <div className="space-y-2 pt-1">
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                            <div className="bg-[#050E08]/60 rounded-lg p-2">
                              Resource: {res.scoreBreakdown.resourceSynergy}/40
                            </div>
                            <div className="bg-[#050E08]/60 rounded-lg p-2">
                              Environment: {res.scoreBreakdown.environmentalFit}/30
                            </div>
                            <div className="bg-[#050E08]/60 rounded-lg p-2">
                              Infrastructure: {res.scoreBreakdown.infrastructureFit}/20
                            </div>
                            <div className="bg-[#050E08]/60 rounded-lg p-2">
                              Objectives: {res.scoreBreakdown.objectiveAlignment}/10
                            </div>
                          </div>
                          <p className="text-[11px] text-[#9AB3A1] italic">
                            {res.scoreBreakdown.disclaimer}
                          </p>
                        </div>
                      )}

                      <div className="flex justify-end">
                        <button
                          onClick={() => setDetailSystem(spec)}
                          className="text-xs text-[#70C66B] hover:underline cursor-pointer"
                        >
                          Inspect Implementation & Biosecurity →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* E. Resource Relationships */}
        {activeTab === 'resources' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INTEGRATED_SYSTEMS.flatMap((sys) =>
              sys.resourceExchanges.map((ex, idx) => (
                <div
                  key={`${sys.id}-${idx}`}
                  className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 space-y-3"
                >
                  <div className="text-xs text-[#9AB3A1]">{sys.name}</div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white flex-wrap">
                    <span className="px-2.5 py-1 rounded-lg bg-[#123D2A] text-[#B7E4A8] capitalize">
                      {ex.fromActivity.replace('_', ' ')}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#70C66B]" />
                    <span className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-200">
                      {ex.resource}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#70C66B]" />
                    <span className="px-2.5 py-1 rounded-lg bg-[#1B5E3B] text-white capitalize">
                      {ex.toActivity.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs text-[#9AB3A1]">
                    <strong className="text-white">Processing:</strong> {ex.processingRequired}
                  </p>
                  <p className="text-xs text-amber-200/90">
                    <strong className="text-white">Safety Condition:</strong> {ex.exchangeConditions}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* F. Implementation Details Modal */}
      {detailSystem && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0A1F14] border border-[#70C66B]/30 p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">{detailSystem.name}</h2>
                <p className="text-xs text-[#9AB3A1] mt-1">
                  Reviewer: {detailSystem.evidence.reviewer} · Version {detailSystem.evidence.version}
                </p>
              </div>
              <button
                onClick={() => setDetailSystem(null)}
                className="p-1.5 rounded-lg text-[#9AB3A1] hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-xl bg-white/[0.04]">
                <h4 className="font-semibold text-[#B7E4A8] text-xs uppercase mb-1">
                  Environmental & Seasonal Conditions
                </h4>
                <p className="text-xs text-white/90">{detailSystem.environmentalConditions}</p>
                <p className="text-xs text-[#9AB3A1] mt-1">{detailSystem.seasonalConstraints}</p>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.04]">
                <h4 className="font-semibold text-[#B7E4A8] text-xs uppercase mb-1">
                  Biosecurity & Risks
                </h4>
                <ul className="text-xs text-white/90 list-disc list-inside space-y-1">
                  {detailSystem.biosecurityRequirements.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-400/30">
                <h4 className="font-semibold text-orange-200 text-xs uppercase mb-1 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" />
                  When NOT to Adopt (Contraindications)
                </h4>
                <ul className="text-xs text-orange-100 list-disc list-inside space-y-1">
                  {detailSystem.contraindications.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.04] text-xs text-[#9AB3A1] flex items-start gap-2">
                <Info className="w-4 h-4 text-[#70C66B] shrink-0 mt-0.5" />
                <span>
                  Sources: {detailSystem.evidence.sources.join('; ')}. Consult a local agronomist before capital investment.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
