import React, { useRef, useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  MapPin,
  Plus,
  Radar,
  Search,
  Send,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CommunityAlert,
  FarmRecord,
  FarmerProfile,
  FarmerReportSubmission,
} from '../types';
import { OutbreakMap } from './OutbreakMap';

interface SurveillanceAndReportingProps {
  alerts: CommunityAlert[];
  farms: FarmRecord[];
  farmer: FarmerProfile;
  submissions: FarmerReportSubmission[];
  onAddAlert: (alert: CommunityAlert) => void;
  onSubmitReport: (submission: FarmerReportSubmission) => void;
}

const REGION_FREQUENCY = [
  { region: 'Niphad Block', count: 14, risk: 'High' },
  { region: 'Sinnar Valley', count: 9, risk: 'Moderate' },
  { region: 'Nashik North', count: 6, risk: 'Moderate' },
  { region: 'Dindori Plains', count: 4, risk: 'Low' },
];

export const SurveillanceAndReporting: React.FC<SurveillanceAndReportingProps> = ({
  alerts,
  farms,
  farmer,
  submissions,
  onAddAlert,
  onSubmitReport,
}) => {
  const { t } = useLanguage();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [tab, setTab] = useState<'surveillance' | 'reporting'>('surveillance');
  const [searchQuery, setSearchQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');

  // Farmer Report Form State
  const [farmName, setFarmName] = useState(farms[0]?.name ?? farmer.farmName);
  const [location, setLocation] = useState(farms[0]?.location ?? farmer.location);
  const [cropType, setCropType] = useState('Heirloom Tomato');
  const [symptomsText, setSymptomsText] = useState('Concentric dark lesions, yellowing lower leaves');
  const [observations, setObservations] = useState('');
  const [photoUrl, setPhotoUrl] = useState('/images/sample-tomato-blight.jpg');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const filteredAlerts = alerts.filter((a) => {
    const q = searchQuery.trim().toLowerCase();
    const qOk =
      !q ||
      a.disease.toLowerCase().includes(q) ||
      a.region.toLowerCase().includes(q) ||
      a.crop.toLowerCase().includes(q);
    const cOk = cropFilter === 'all' || a.crop.toLowerCase().includes(cropFilter.toLowerCase());
    return qOk && cOk;
  });

  const handlePhotoUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmitFarmerReport = (e: React.FormEvent) => {
    e.preventDefault();
    const submission: FarmerReportSubmission = {
      id: `sub-${Date.now()}`,
      farmName,
      location,
      cropType,
      symptoms: symptomsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      observations: observations.trim() || 'Field observation submitted via Greenspire Farmer Reporting.',
      imageUrl: photoUrl,
      aiPrediction: cropType.includes('Wheat') ? 'Wheat Leaf Rust (Puccinia)' : 'Early Blight Watch',
      aiConfidence: 94.2,
      environmentalSummary: '23°C · 76% RH · Farmer Field Report',
      submittedAt: 'Just now',
      status: 'Pending Verification',
    };
    onSubmitReport(submission);
    onAddAlert({
      id: `alt-${Date.now()}`,
      title: `${cropType} Symptom Report · ${farmName}`,
      disease: submission.aiPrediction,
      crop: cropType,
      region: location.split(',')[0] || farmName,
      distanceKm: 1.2,
      severity: 'moderate',
      reportedBy: `${farmer.name} · ${farmName}`,
      reportedAt: 'Just now',
      affectedAcres: 10,
      advice: submission.observations,
      coordinates: { x: 58, y: 44 },
      verified: false,
    });
    setObservations('');
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3500);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* High-Clarity Satellite Surveillance Background Image */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/surveillance-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 25, 22, 0.38) 0%, rgba(17, 25, 22, 0.70) 55%, rgba(17, 25, 22, 0.88) 100%)',
          }}
        />
      </div>
      <div className="relative z-10 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-[#70C66B]/25">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-bold text-[#B7E4A8]">
            <Radar className="w-4 h-4 text-[#70C66B]" />
            {t.alerts.badge}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            {t.alerts.title}
          </h1>
          <p className="text-sm text-[#9AB3A1]">
            {t.alerts.subtitle}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab('surveillance')}
            className={`px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer ${
              tab === 'surveillance'
                ? 'bg-[#70C66B] text-[#050E08]'
                : 'glass-pill text-white/80'
            }`}
          >
            {t.alerts.surveillanceTab}
          </button>
          <button
            type="button"
            onClick={() => setTab('reporting')}
            className={`px-4 py-2.5 rounded-full text-xs font-bold cursor-pointer ${
              tab === 'reporting'
                ? 'bg-[#70C66B] text-[#050E08]'
                : 'glass-pill text-white/80'
            }`}
          >
            {t.alerts.reportingTab} ({submissions.length})
          </button>
        </div>
      </div>

      {tab === 'surveillance' ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#70C66B]" />
                  {t.alerts.mapTitle}
                </h2>
                <span className="text-xs text-[#70C66B] font-semibold">
                  {filteredAlerts.length} regional clusters
                </span>
              </div>
              <OutbreakMap alerts={filteredAlerts.length ? filteredAlerts : alerts} farmName={farmer.farmName} />
            </div>

            <div className="lg:col-span-5 space-y-4">
              {/* Regional Frequency Bars */}
              <div className="glass-card rounded-2xl p-5 space-y-4">
                <h2 className="font-display text-base font-bold text-white">
                  {t.alerts.freqTitle}
                </h2>
                <div className="space-y-3">
                  {REGION_FREQUENCY.map((r) => (
                    <div key={r.region} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-white">{r.region}</span>
                        <span className="text-[#70C66B] font-bold">
                          {r.count} reports ({r.risk})
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#70C66B]"
                          style={{ width: `${Math.min(100, r.count * 6)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Search & Crop Filter */}
              <div className="glass-card rounded-2xl p-5 space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#70C66B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.alerts.searchPlaceholder}
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['all', 'Tomato', 'Wheat', 'Corn', 'Peppers'].map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCropFilter(c)}
                      className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                        cropFilter === c
                          ? 'bg-[#70C66B] text-[#050E08]'
                          : 'bg-white/[0.05] text-white/75'
                      }`}
                    >
                      {c === 'all' ? 'All Crops' : c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Alerts Feed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAlerts.map((alert) => (
              <article key={alert.id} className="glass-card rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] font-bold uppercase">
                    {alert.severity} Risk
                  </span>
                  <span className="text-[#70C66B] font-semibold">
                    {alert.distanceKm} km · {alert.reportedAt}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-white">{alert.title}</h3>
                <p className="text-xs text-[#B7E4A8]">
                  {alert.disease} · {alert.crop} ({alert.affectedAcres} ac)
                </p>
                <p className="text-xs text-[#9AB3A1] rounded-xl bg-white/[0.04] p-3 border border-white/10">
                  {alert.advice}
                </p>
                <div className="flex justify-between text-[11px] text-[#9AB3A1] pt-1">
                  <span className="flex items-center gap-1">
                    <BellRing className="w-3.5 h-3.5 text-[#70C66B]" /> {alert.reportedBy}
                  </span>
                  {alert.verified && (
                    <span className="flex items-center gap-1 text-[#70C66B]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        /* FARMER REPORTING SYSTEM */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSubmitFarmerReport}
            className="lg:col-span-5 glass-card rounded-2xl p-6 space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#70C66B]" />
              Submit Field Disease / Symptom Report
            </h2>

            {submittedNotice && (
              <div className="rounded-xl bg-[#70C66B]/20 border border-[#70C66B] p-3 text-xs text-[#B7E4A8] font-semibold">
                Report submitted! Added to Expert Verification Queue &amp; Regional Alerts.
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#B7E4A8] mb-1">Farm</label>
                <input
                  type="text"
                  value={farmName}
                  onChange={(e) => setFarmName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#B7E4A8] mb-1">Crop Type</label>
                <select
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                >
                  <option value="Heirloom Tomato" className="bg-[#07140C]">Heirloom Tomato</option>
                  <option value="Winter Wheat" className="bg-[#07140C]">Winter Wheat</option>
                  <option value="Sweet Corn" className="bg-[#07140C]">Sweet Corn</option>
                  <option value="Bell Pepper" className="bg-[#07140C]">Bell Pepper</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#B7E4A8] mb-1">Farm Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                Observed Symptoms (comma-separated)
              </label>
              <input
                type="text"
                value={symptomsText}
                onChange={(e) => setSymptomsText(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                Field Observations
              </label>
              <textarea
                rows={3}
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Describe spread pattern, recent irrigation, or weather..."
                className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
              />
            </div>

            <div>
              <input
                ref={fileRef}
                type="file"
                accept=".jpg,.jpeg,.png,.webp"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handlePhotoUpload(f);
                }}
              />
              <div className="flex items-center gap-3">
                <img
                  src={photoUrl}
                  alt="Report preview"
                  className="w-16 h-16 rounded-xl object-cover border border-white/15"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs font-bold text-[#B7E4A8] cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4 text-[#70C66B]" />
                  Attach Crop Photo
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm hover:bg-[#86d681] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Submit Report for Verification
            </button>
          </form>

          {/* Submissions Status Tracker */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-white">
              Previous Submissions &amp; Verification Status
            </h2>
            <div className="space-y-3">
              {submissions.map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-xl bg-white/[0.04] border border-white/10 p-4 flex flex-col sm:flex-row gap-4"
                >
                  <img
                    src={sub.imageUrl}
                    alt={sub.cropType}
                    className="w-full sm:w-20 h-28 sm:h-20 rounded-xl object-cover shrink-0 border border-white/15"
                  />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="font-bold text-sm text-white">
                        {sub.cropType} · {sub.farmName}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          sub.status === 'Pending Verification'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-[#70C66B]/20 text-[#B7E4A8]'
                        }`}
                      >
                        {sub.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#70C66B]">
                      AI Prediction: {sub.aiPrediction} ({sub.aiConfidence}%)
                    </p>
                    <p className="text-xs text-[#9AB3A1]">{sub.observations}</p>
                    {sub.expertRecommendations && (
                      <p className="text-xs text-[#B7E4A8] pt-1">
                        <strong>Expert Note ({sub.expertName}):</strong> {sub.expertRecommendations}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
