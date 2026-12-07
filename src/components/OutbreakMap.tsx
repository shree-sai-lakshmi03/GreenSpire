import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { CommunityAlert } from '../types';

interface OutbreakMapProps {
  alerts: CommunityAlert[];
  farmName: string;
  compact?: boolean;
  onSelectAlert?: (alert: CommunityAlert) => void;
}

export const OutbreakMap: React.FC<OutbreakMapProps> = ({
  alerts,
  farmName,
  compact = false,
  onSelectAlert,
}) => {
  const { t } = useLanguage();
  const [selectedId, setSelectedId] = useState<string>(alerts[0]?.id ?? '');
  const activeAlert = alerts.find((a) => a.id === selectedId) ?? alerts[0];

  const severityColor = (severity: CommunityAlert['severity']) => {
    switch (severity) {
      case 'high':
        return {
          dot: 'bg-rose-500 border-white',
          ring: 'bg-rose-400',
          badge: 'bg-rose-100 text-rose-800',
          label: 'High Risk',
        };
      case 'moderate':
        return {
          dot: 'bg-amber-500 border-white',
          ring: 'bg-amber-400',
          badge: 'bg-amber-100 text-amber-800',
          label: 'Moderate',
        };
      default:
        return {
          dot: 'bg-[#70C66B] border-white',
          ring: 'bg-[#70C66B]',
          badge: 'bg-[#B7E4A8]/60 text-[#123D2A]',
          label: 'Low Watch',
        };
    }
  };

  return (
    <div className="space-y-3">
      {/* Interactive Regional Radar Surface */}
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-[#1B5E3B]/15 bg-gradient-to-br from-[#123D2A] via-[#174D34] to-[#1B5E3B] ${
          compact ? 'h-56' : 'h-72 sm:h-80'
        }`}
      >
        {/* Topographic grid & radar rings */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
          viewBox="0 0 400 260"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="agri-grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#B7E4A8"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="400" height="260" fill="url(#agri-grid)" />
          <path
            d="M0 190 Q110 155 210 185 T400 165"
            fill="none"
            stroke="#70C66B"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <circle cx="200" cy="130" r="42" fill="none" stroke="#B7E4A8" strokeWidth="1" />
          <circle cx="200" cy="130" r="82" fill="none" stroke="#B7E4A8" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="200" cy="130" r="122" fill="none" stroke="#B7E4A8" strokeWidth="0.9" strokeDasharray="3 5" />
        </svg>

        {/* Rotating Radar Sweep Overlay */}
        <div
          className="absolute left-1/2 top-1/2 w-[150%] aspect-square -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-35"
          aria-hidden="true"
        >
          <div
            className="w-full h-full rounded-full animate-radar-sweep"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(112, 198, 107, 0.45) 0deg, rgba(112, 198, 107, 0.08) 38deg, transparent 70deg, transparent 360deg)',
            }}
          />
        </div>

        {/* Distance Scale Labels */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-sm text-[11px] text-[#B7E4A8] font-medium">
          <Navigation className="w-3 h-3 text-[#70C66B]" />
          <span>{t.alerts.radarRadius}</span>
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-3 text-[11px] text-white/80 bg-black/25 backdrop-blur-sm px-2.5 py-1 rounded-lg">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" /> High
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> Moderate
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#70C66B] inline-block" /> Low
          </span>
        </div>

        {/* Center Farm Pin */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10"
          title={farmName}
        >
          <div className="relative flex items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-[#70C66B] animate-pulse-ring" />
            <div className="relative w-8 h-8 rounded-full bg-[#70C66B] text-[#123D2A] border-2 border-white shadow-lg flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
          </div>
          <span className="mt-1 px-2 py-0.5 rounded-md bg-[#123D2A]/90 text-[10px] font-bold text-[#B7E4A8] whitespace-nowrap border border-[#70C66B]/40">
            {t.alerts.yourFarm}
          </span>
        </div>

        {/* Outbreak Pins */}
        {alerts.map((alert) => {
          const style = severityColor(alert.severity);
          const isSelected = activeAlert?.id === alert.id;
          return (
            <button
              key={alert.id}
              type="button"
              onClick={() => {
                setSelectedId(alert.id);
                onSelectAlert?.(alert);
              }}
              style={{
                left: `${alert.coordinates.x}%`,
                top: `${alert.coordinates.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group z-20 cursor-pointer focus:outline-none"
              aria-label={`${alert.disease} in ${alert.region}`}
            >
              {alert.severity === 'high' && (
                <span
                  className={`absolute inset-0 rounded-full ${style.ring} animate-pulse-ring`}
                />
              )}
              <span
                className={`relative flex items-center justify-center rounded-full border-2 shadow-md transition-transform ${
                  style.dot
                } ${isSelected ? 'w-6 h-6 scale-125 ring-4 ring-white/35' : 'w-4 h-4 group-hover:scale-125'}`}
              >
                {isSelected && <AlertTriangle className="w-3 h-3 text-white" />}
              </span>
              <span
                className={`hidden sm:block mt-1 px-1.5 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap transition-opacity ${
                  isSelected
                    ? 'bg-white text-[#123D2A] shadow'
                    : 'bg-[#123D2A]/85 text-white/90 opacity-0 group-hover:opacity-100'
                }`}
              >
                {alert.region} ({alert.distanceKm} km)
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Pin Info Strip */}
      {activeAlert && (
        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                  severityColor(activeAlert.severity).badge
                }`}
              >
                {severityColor(activeAlert.severity).label}
              </span>
              <span className="text-sm font-bold text-white">
                {activeAlert.disease}
              </span>
              {activeAlert.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B7E4A8]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#70C66B]" />
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs text-[#9AB3A1]">
              {activeAlert.region} · {activeAlert.distanceKm} km away · {activeAlert.crop} ({activeAlert.reportedAt})
            </p>
          </div>
          <span className="text-xs font-semibold text-[#70C66B] shrink-0">
            {activeAlert.affectedAcres} acres affected
          </span>
        </div>
      )}
    </div>
  );
};
