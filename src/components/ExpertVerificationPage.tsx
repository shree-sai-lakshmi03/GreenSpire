import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  History,
  Microscope,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { FarmerReportSubmission } from '../types';

interface ExpertVerificationPageProps {
  submissions: FarmerReportSubmission[];
  onVerifySubmission: (
    id: string,
    payload: {
      status: 'Verified by Expert' | 'Diagnosis Corrected';
      expertName: string;
      expertNotes: string;
      correctedDiagnosis?: string;
      expertRecommendations: string;
    }
  ) => void;
}

export const ExpertVerificationPage: React.FC<ExpertVerificationPageProps> = ({
  submissions,
  onVerifySubmission,
}) => {
  const { t } = useLanguage();
  const pending = submissions.filter((s) => s.status === 'Pending Verification');
  const history = submissions.filter((s) => s.status !== 'Pending Verification');

  const [selectedId, setSelectedId] = useState<string>(pending[0]?.id ?? submissions[0]?.id ?? '');
  const [expertName, setExpertName] = useState('Dr. Aris Thorne, Plant Pathologist');
  const [expertNotes, setExpertNotes] = useState(
    'Concentric target-board necrosis and lower-canopy distribution confirm Alternaria colonization.'
  );
  const [correctedDiagnosis, setCorrectedDiagnosis] = useState('');
  const [recommendations, setRecommendations] = useState(
    'Prune infected lower foliage, apply 5 cm straw mulch, and treat with Bacillus subtilis at dusk.'
  );

  const active =
    submissions.find((s) => s.id === selectedId) ?? pending[0] ?? submissions[0];

  const handleAction = (mode: 'Verified by Expert' | 'Diagnosis Corrected') => {
    if (!active) return;
    onVerifySubmission(active.id, {
      status: mode,
      expertName,
      expertNotes,
      correctedDiagnosis:
        mode === 'Diagnosis Corrected'
          ? correctedDiagnosis.trim() || 'Septoria Leaf Spot (Revised)'
          : undefined,
      expertRecommendations: recommendations,
    });
    const nextPending = pending.find((p) => p.id !== active.id);
    if (nextPending) setSelectedId(nextPending.id);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-[#70C66B]/25">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-bold text-[#B7E4A8]">
            <ShieldCheck className="w-4 h-4 text-[#70C66B]" />
            {t.modules.expertBadge}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
            {t.modules.expertTitle}
          </h1>
          <p className="text-sm text-[#9AB3A1]">
            {t.modules.expertSub}
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-2xl bg-amber-500/15 border border-amber-500/35 px-4 py-2 text-center">
            <p className="text-[11px] text-amber-200">Pending Queue</p>
            <p className="font-display text-2xl font-bold text-amber-300">{pending.length}</p>
          </div>
          <div className="rounded-2xl bg-[#70C66B]/15 border border-[#70C66B]/35 px-4 py-2 text-center">
            <p className="text-[11px] text-[#B7E4A8]">Verified Total</p>
            <p className="font-display text-2xl font-bold text-[#70C66B]">{history.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Queue */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#B7E4A8]">
            Pending Verification Queue ({pending.length})
          </h2>
          {pending.length === 0 ? (
            <div className="glass-card rounded-2xl p-6 text-center text-xs text-[#9AB3A1]">
              All farmer submissions have been reviewed by an agricultural expert.
            </div>
          ) : (
            pending.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  active?.id === item.id
                    ? 'bg-[#123D2A]/85 border-[#70C66B]'
                    : 'glass-card border-white/10 hover:border-[#70C66B]/45'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.imageUrl}
                    alt={item.cropType}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 border border-white/15"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-sm text-white truncate">
                      {item.cropType} · {item.farmName}
                    </p>
                    <p className="text-xs text-[#70C66B] truncate">
                      AI: {item.aiPrediction} ({item.aiConfidence}%)
                    </p>
                    <p className="text-[11px] text-[#9AB3A1] mt-0.5">{item.submittedAt}</p>
                  </div>
                </div>
              </button>
            ))
          )}

          {/* Verification History */}
          <div className="pt-4 space-y-2.5">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#9AB3A1] flex items-center gap-1.5">
              <History className="w-4 h-4 text-[#70C66B]" />
              Verification History ({history.length})
            </h2>
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedId(item.id);
                }}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-xs cursor-pointer hover:border-[#70C66B]/40"
              >
                <div className="flex justify-between font-bold text-white">
                  <span>{item.cropType} · {item.farmName}</span>
                  <span className="text-[#70C66B]">{item.status}</span>
                </div>
                <p className="text-[#9AB3A1] mt-1 line-clamp-1">{item.expertRecommendations}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Expert Review Workspace */}
        <div className="lg:col-span-8">
          {active && (
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-5">
                  <img
                    src={active.imageUrl}
                    alt={active.cropType}
                    className="w-full h-56 rounded-2xl object-cover border border-white/15"
                  />
                </div>
                <div className="md:col-span-7 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] text-xs font-bold">
                      {active.status}
                    </span>
                    <span className="text-xs text-[#9AB3A1]">{active.submittedAt}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    {active.cropType} · {active.farmName}
                  </h2>
                  <p className="text-xs text-[#9AB3A1]">{active.location}</p>
                  <div className="rounded-xl bg-[#123D2A]/70 border border-[#70C66B]/30 p-3 text-xs space-y-1">
                    <p className="font-bold text-[#70C66B] flex items-center gap-1.5">
                      <Microscope className="w-4 h-4" />
                      AI Prediction: {active.aiPrediction} ({active.aiConfidence}% confidence)
                    </p>
                    <p className="text-[#B7E4A8]">Context: {active.environmentalSummary}</p>
                    <p className="text-white/85">Farmer Notes: {active.observations}</p>
                  </div>
                </div>
              </div>

              {active.status === 'Pending Verification' ? (
                <div className="space-y-4 pt-3 border-t border-white/10">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                        Verifying Agronomist
                      </label>
                      <input
                        type="text"
                        value={expertName}
                        onChange={(e) => setExpertName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                        Revised Diagnosis (only if correcting AI)
                      </label>
                      <input
                        type="text"
                        value={correctedDiagnosis}
                        onChange={(e) => setCorrectedDiagnosis(e.target.value)}
                        placeholder="Optional: e.g., Septoria Leaf Spot"
                        className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                      Expert Observations
                    </label>
                    <textarea
                      rows={2}
                      value={expertNotes}
                      onChange={(e) => setExpertNotes(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#B7E4A8] mb-1">
                      Treatment &amp; Field Recommendations
                    </label>
                    <textarea
                      rows={2}
                      value={recommendations}
                      onChange={(e) => setRecommendations(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleAction('Verified by Expert')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Approve AI Diagnosis
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction('Diagnosis Corrected')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-pill text-amber-300 border-amber-500/35 text-xs font-bold hover:bg-amber-500/15 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      Submit Corrected Diagnosis
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#123D2A]/60 border border-[#70C66B]/35 p-5 space-y-2 text-xs">
                  <p className="font-bold text-[#70C66B] flex items-center gap-1.5">
                    <ClipboardCheck className="w-4 h-4" />
                    {active.status} by {active.expertName} ({active.verifiedAt})
                  </p>
                  {active.correctedDiagnosis && (
                    <p className="text-amber-300 font-bold">
                      Corrected Diagnosis: {active.correctedDiagnosis}
                    </p>
                  )}
                  <p className="text-white/90">
                    <strong>Observations:</strong> {active.expertNotes}
                  </p>
                  <p className="text-[#B7E4A8]">
                    <strong>Recommendations:</strong> {active.expertRecommendations}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
