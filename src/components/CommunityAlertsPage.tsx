import React, { useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  CheckCircle2,
  MapPin,
  Plus,
  Radar,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CommunityAlert, FarmerProfile } from '../types';
import { OutbreakMap } from './OutbreakMap';

interface CommunityAlertsPageProps {
  alerts: CommunityAlert[];
  farmer: FarmerProfile;
  onAddAlert: (alert: CommunityAlert) => void;
}

export const CommunityAlertsPage: React.FC<CommunityAlertsPageProps> = ({
  alerts,
  farmer,
  onAddAlert,
}) => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'high' | 'moderate' | 'low'>('all');
  const [showReportModal, setShowReportModal] = useState(false);

  const [newDisease, setNewDisease] = useState('');
  const [newCrop, setNewCrop] = useState('Tomatoes');
  const [newRegion, setNewRegion] = useState(farmer.location.split(',')[0] || 'Valley North');
  const [newSeverity, setNewSeverity] = useState<'high' | 'moderate' | 'low'>('moderate');
  const [newAcres, setNewAcres] = useState(15);
  const [newAdvice, setNewAdvice] = useState('');

  const filteredAlerts = alerts.filter((alert) => {
    const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      alert.disease.toLowerCase().includes(q) ||
      alert.crop.toLowerCase().includes(q) ||
      alert.region.toLowerCase().includes(q) ||
      alert.title.toLowerCase().includes(q);
    return matchesSeverity && matchesSearch;
  });

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDisease.trim()) return;

    onAddAlert({
      id: `alt-${Date.now()}`,
      title: `${newDisease.trim()} Alert in ${newRegion.trim()}`,
      disease: newDisease.trim(),
      crop: newCrop,
      region: newRegion.trim(),
      distanceKm: 1.5,
      severity: newSeverity,
      reportedBy: `${farmer.name} · ${farmer.farmName}`,
      reportedAt: 'Just now',
      affectedAcres: newAcres,
      advice:
        newAdvice.trim() ||
        'Scout perimeter rows early morning and minimize overhead canopy wetting.',
      coordinates: {
        x: Math.floor(28 + Math.random() * 44),
        y: Math.floor(26 + Math.random() * 48),
      },
      verified: true,
    });

    setNewDisease('');
    setNewAdvice('');
    setShowReportModal(false);
  };

  const severityChip = (severity: CommunityAlert['severity']) => {
    switch (severity) {
      case 'high':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/35';
      case 'moderate':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/35';
      default:
        return 'bg-[#70C66B]/20 text-[#B7E4A8] border-[#70C66B]/40';
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#050E08] text-white py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Header */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 border-[#70C66B]/25">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-[#B7E4A8] text-xs font-bold">
              <Radar className="w-4 h-4 text-[#70C66B]" />
              <span>{t.alerts.badge}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t.alerts.title}
            </h1>
            <p className="text-sm text-[#9AB3A1]">
              Monitor verified crop disease sightings within 20 km of {farmer.farmName} and
              share early warnings to protect neighboring harvests.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm hover:bg-[#86d681] shadow-[0_0_24px_rgba(112,198,107,0.3)] transition-colors self-start md:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {t.alerts.reportBtn}
          </button>
        </div>

        {/* Map + Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#70C66B]" />
                {t.alerts.mapTitle}
              </h2>
              <span className="text-xs font-semibold text-[#70C66B]">
                {filteredAlerts.length} active pins shown
              </span>
            </div>
            <OutbreakMap
              alerts={filteredAlerts.length > 0 ? filteredAlerts : alerts}
              farmName={farmer.farmName}
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="glass-card rounded-2xl p-5 space-y-4">
              <h2 className="font-display text-base font-bold text-white">
                {t.alerts.filterTitle}
              </h2>
              <div className="relative">
                <Search className="w-4 h-4 text-[#70C66B]/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.alerts.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#70C66B]"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {(['all', 'high', 'moderate', 'low'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSeverityFilter(lvl)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition-colors cursor-pointer ${
                      severityFilter === lvl
                        ? 'bg-[#70C66B] text-[#050E08]'
                        : 'bg-white/[0.05] text-white/80 hover:bg-white/10'
                    }`}
                  >
                    {lvl === 'all' ? `All (${alerts.length})` : `${lvl} Risk`}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-3 border-[#70C66B]/25">
              <div className="flex items-center gap-2 text-[#70C66B] font-bold text-sm">
                <ShieldAlert className="w-4 h-4" />
                <span>Co-op Biosecurity Protocol</span>
              </div>
              <p className="text-xs text-[#9AB3A1] leading-relaxed">
                When high-severity blight or rust is reported within 10 km, sanitize shared
                pruning tools, inspect windward border rows first, and delay overhead
                sprinklers during humid mornings.
              </p>
            </div>
          </div>
        </div>

        {/* Alert Cards Feed */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAlerts.map((alert) => (
            <article
              key={alert.id}
              className="glass-card rounded-2xl p-5 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase border ${severityChip(
                      alert.severity
                    )}`}
                  >
                    {alert.severity} Risk
                  </span>
                  <span className="text-xs font-semibold text-[#70C66B]">
                    {alert.distanceKm} km away · {alert.reportedAt}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {alert.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#B7E4A8] mt-0.5">
                    {alert.disease} · Crop: {alert.crop} ({alert.affectedAcres} acres)
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-xs text-[#9AB3A1] leading-relaxed">
                  <span className="font-bold text-white">Recommended Action: </span>
                  {alert.advice}
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#9AB3A1]">
                <span className="flex items-center gap-1.5">
                  <BellRing className="w-3.5 h-3.5 text-[#70C66B]" />
                  {alert.reportedBy}
                </span>
                {alert.verified && (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#B7E4A8]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#70C66B]" />
                    Verified Grower
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Report Outbreak Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-lg w-full p-6 sm:p-7 space-y-5 bg-[#07140C]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-400" />
                <h2 className="font-display text-xl font-bold text-white">
                  Report Crop Disease Outbreak
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowReportModal(false)}
                className="p-2 rounded-full hover:bg-white/10 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReport} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                  Disease / Symptom Name *
                </label>
                <input
                  type="text"
                  required
                  value={newDisease}
                  onChange={(e) => setNewDisease(e.target.value)}
                  placeholder="e.g., Late Blight or Powdery Mildew"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#70C66B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Affected Crop
                  </label>
                  <select
                    value={newCrop}
                    onChange={(e) => setNewCrop(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  >
                    <option value="Tomatoes" className="bg-[#07140C]">Tomatoes</option>
                    <option value="Winter Wheat" className="bg-[#07140C]">Winter Wheat</option>
                    <option value="Sweet Corn" className="bg-[#07140C]">Sweet Corn</option>
                    <option value="Bell Peppers" className="bg-[#07140C]">Bell Peppers</option>
                    <option value="Potatoes" className="bg-[#07140C]">Potatoes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Severity Level
                  </label>
                  <select
                    value={newSeverity}
                    onChange={(e) =>
                      setNewSeverity(e.target.value as 'high' | 'moderate' | 'low')
                    }
                    className="w-full px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  >
                    <option value="low" className="bg-[#07140C]">Low Watch</option>
                    <option value="moderate" className="bg-[#07140C]">Moderate</option>
                    <option value="high" className="bg-[#07140C]">High Risk</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Region / Area
                  </label>
                  <input
                    type="text"
                    value={newRegion}
                    onChange={(e) => setNewRegion(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                    Affected Acres
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={2000}
                    value={newAcres}
                    onChange={(e) => setNewAcres(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                  Preventive Advice for Nearby Farmers
                </label>
                <textarea
                  rows={3}
                  value={newAdvice}
                  onChange={(e) => setNewAdvice(e.target.value)}
                  placeholder="Share scouting tips or irrigation adjustments..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#70C66B]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowReportModal(false)}
                  className="px-4 py-2.5 rounded-full glass-pill text-sm font-semibold text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-full bg-[#70C66B] text-[#050E08] text-sm font-bold hover:bg-[#86d681] cursor-pointer"
                >
                  Publish Regional Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
