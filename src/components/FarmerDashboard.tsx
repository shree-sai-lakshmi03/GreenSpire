import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CheckCheck,
  CloudRain,
  CloudSun,
  Droplets,
  FlaskConical,
  LayoutDashboard,
  Leaf,
  MapPin,
  Microscope,
  Radar,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sprout,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import {
  CommunityAlert,
  CropPlot,
  DiseaseDetectionRecord,
  FarmerProfile,
  NotificationItem,
  PageRoute,
  SoilMetrics,
  SystemEvaluationResult,
  WeatherSnapshot,
} from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { OutbreakMap } from './OutbreakMap';

interface FarmerDashboardProps {
  farmer: FarmerProfile;
  plots: CropPlot[];
  detections: DiseaseDetectionRecord[];
  weather: WeatherSnapshot;
  soil: SoilMetrics;
  alerts: CommunityAlert[];
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onNavigate: (route: PageRoute) => void;
  integratedActivitiesCount: number;
  integratedEvaluations: SystemEvaluationResult[] | null;
}

const WEEKLY_HEALTH_POINTS = [
  { x: 20, y: 68, day: 'Mon', score: 85, note: 'Post-rain canopy check' },
  { x: 105, y: 56, day: 'Tue', score: 87, note: 'Morning drip cycle optimal' },
  { x: 190, y: 61, day: 'Wed', score: 86, note: 'Light mist in Plot A1' },
  { x: 275, y: 45, day: 'Thu', score: 89, note: 'Bio-fungicide applied' },
  { x: 360, y: 48, day: 'Fri', score: 88, note: 'Steady leaf turgor' },
  { x: 445, y: 33, day: 'Sat', score: 91, note: 'Strong sunlight recovery' },
  { x: 535, y: 28, day: 'Sun', score: 92, note: 'Peak canopy vitality' },
];

function useCountUp(target: number, durationMs = 950) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let raf = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return display;
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  farmer,
  plots,
  detections,
  weather,
  soil,
  alerts,
  notifications,
  onMarkAllRead,
  onNavigate,
  integratedActivitiesCount,
  integratedEvaluations,
}) => {
  const { t } = useLanguage();
  const [selectedPlotId, setSelectedPlotId] = useState<string>('all');
  const [barsReady, setBarsReady] = useState(false);
  const [activeDayIdx, setActiveDayIdx] = useState(WEEKLY_HEALTH_POINTS.length - 1);
  const [syncPulse, setSyncPulse] = useState(false);
  const [telemetryOffset, setTelemetryOffset] = useState({ temp: 0, humidity: 0, moisture: 0 });

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.setTimeout(() => setBarsReady(true), 80);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const totalPlants = plots.reduce((acc, p) => acc + p.plantsCount, 0);
  const infectedPlants = plots.reduce((acc, p) => acc + p.infectedCount, 0);
  const healthyPlants = totalPlants - infectedPlants;
  const healthyPct =
    totalPlants > 0 ? Math.round((healthyPlants / totalPlants) * 1000) / 10 : 100;

  const animatedTotal = useCountUp(totalPlants);
  const animatedHealthy = useCountUp(healthyPlants);
  const animatedInfected = useCountUp(infectedPlants);
  const animatedAlerts = useCountUp(alerts.length, 650);

  const filteredPlots =
    selectedPlotId === 'all' ? plots : plots.filter((p) => p.id === selectedPlotId);

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const activePoint = WEEKLY_HEALTH_POINTS[activeDayIdx];

  const liveTemp = weather.temperatureC + telemetryOffset.temp;
  const liveHumidity = Math.min(95, Math.max(40, weather.humidityPct + telemetryOffset.humidity));
  const liveMoisture = Math.min(85, Math.max(35, soil.moisturePct + telemetryOffset.moisture));

  const ringRadius = 32;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const moistureRingOffset = barsReady
    ? ringCircumference - (liveMoisture / 100) * ringCircumference
    : ringCircumference;

  const handleSyncTelemetry = () => {
    setSyncPulse(true);
    setTelemetryOffset((prev) => ({
      temp: prev.temp === 0 ? 1 : 0,
      humidity: prev.humidity === 0 ? -2 : 0,
      moisture: prev.moisture === 0 ? 2 : 0,
    }));
    window.setTimeout(() => setSyncPulse(false), 900);
  };

  const severityBadge = (severity: DiseaseDetectionRecord['severity']) => {
    switch (severity) {
      case 'high':
        return 'bg-rose-500/20 text-rose-300 border border-rose-500/35';
      case 'moderate':
        return 'bg-amber-500/20 text-amber-300 border border-amber-500/35';
      case 'low':
        return 'bg-lime-500/20 text-lime-300 border border-lime-500/35';
      default:
        return 'bg-[#70C66B]/20 text-[#B7E4A8] border border-[#70C66B]/40';
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4.5rem)] bg-[#111916]/85 text-[#E8E5DA] flex flex-col lg:flex-row overflow-hidden">
      {/* Dashboard High-Clarity Agricultural Background Image */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/dashboard-bg.jpg"
          alt=""
          className="w-full h-full object-cover opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 25, 22, 0.45) 0%, rgba(17, 25, 22, 0.72) 55%, rgba(17, 25, 22, 0.88) 100%)',
          }}
        />
      </div>
      {/* Charcoal-Forest Sidebar */}
      <aside className="relative z-10 lg:w-72 bg-[#19231E]/90 text-[#E8E5DA] shrink-0 border-b lg:border-b-0 lg:border-r border-[#B6C5B0]/12">
        <div className="p-5 sm:p-6 space-y-6">
          {/* Farmer Profile Card */}
          <div className="rounded-2xl bg-[#123D2A]/55 border border-[#70C66B]/20 p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-[#70C66B] text-[#050E08] font-display font-extrabold text-base flex items-center justify-center shadow-[0_0_20px_rgba(112,198,107,0.35)]">
                  {farmer.avatarInitials}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#70C66B] border-2 border-[#07140C]" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-white truncate">{farmer.name}</p>
                <p className="text-xs text-[#B7E4A8] truncate">{farmer.farmName}</p>
              </div>
            </div>
            <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-[#9AB3A1]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#70C66B] shrink-0" />
                <span className="truncate text-white/85">{farmer.location}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.dashboard.managedAcreage}</span>
                <span className="font-semibold text-white">{farmer.acreage} {t.dashboard.acres}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>{t.dashboard.climateZone}</span>
                <span className="font-semibold text-[#70C66B]">{farmer.regionCode}</span>
              </div>
            </div>
          </div>

          {/* Sidebar Navigation — All 15 Platform Modules */}
          <nav className="space-y-1.5">
            <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-white/40">
              {t.dashboard.workspaceLabel}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#70C66B] text-[#050E08] font-bold text-sm shadow-[0_0_20px_rgba(112,198,107,0.25)] cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              {t.dashboard.overviewNav}
            </button>
            {[
              { route: 'detection' as PageRoute, label: t.dashboard.sidebarItems.detection, icon: ScanLine },
              { route: 'predictions' as PageRoute, label: t.dashboard.sidebarItems.predictions, icon: Activity },
              { route: 'assistant' as PageRoute, label: t.dashboard.sidebarItems.assistant, icon: Microscope },
              { route: 'satellite-drone' as PageRoute, label: t.dashboard.sidebarItems.satellite, icon: Radar },
              { route: 'farms' as PageRoute, label: t.dashboard.sidebarItems.farms, icon: Sprout },
              { route: 'irrigation-soil' as PageRoute, label: t.dashboard.sidebarItems.irrigation, icon: Droplets },
              { route: 'weather' as PageRoute, label: t.dashboard.sidebarItems.weather, icon: CloudSun },
              { route: 'surveillance' as PageRoute, label: t.dashboard.sidebarItems.surveillance, icon: Radar },
              { route: 'market-finance' as PageRoute, label: t.dashboard.sidebarItems.markets, icon: Leaf },
              { route: 'research' as PageRoute, label: t.dashboard.sidebarItems.research, icon: FlaskConical },
              { route: 'expert' as PageRoute, label: t.dashboard.sidebarItems.expert, icon: ShieldCheck },
              { route: 'operations' as PageRoute, label: t.dashboard.sidebarItems.operations, icon: Activity },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-white/80 hover:bg-white/[0.06] font-medium text-xs transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#70C66B]" />
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/40" />
                </button>
              );
            })}
          </nav>

          {/* Primary Crops Pills */}
          <div className="pt-2 border-t border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/40 mb-2.5">
              {t.dashboard.activeCropsLabel}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {farmer.primaryCrops.map((crop) => (
                <span
                  key={crop}
                  className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[#B7E4A8] text-xs font-medium"
                >
                  {crop}
                </span>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Dashboard Content */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Welcome Header */}
        <div
          className="animate-fade-up flex flex-col md:flex-row md:items-center justify-between gap-4"
          style={{ animationDelay: '30ms' }}
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B7E4A8] glass-pill px-3 py-1 rounded-full mb-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#70C66B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#70C66B]" />
              </span>
              <Sprout className="w-3.5 h-3.5 text-[#70C66B]" />
              <span>{t.dashboard.liveTelemetry} · {farmer.farmName}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t.dashboard.welcomeBack}, {farmer.name.split(' ')[0]}
            </h1>
            <p className="text-sm text-[#9AB3A1] mt-0.5 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#70C66B]" />
              <span>{farmer.location} · {t.dashboard.locationSub}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSyncTelemetry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-pill text-white text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
              title="Refresh sensor readings"
            >
              <RefreshCw
                className={`w-4 h-4 text-[#70C66B] transition-transform duration-700 ${
                  syncPulse ? 'rotate-180' : ''
                }`}
              />
              {syncPulse ? t.dashboard.syncing : t.dashboard.syncSensors}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('detection')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#70C66B] text-[#050E08] text-sm font-bold hover:bg-[#86d681] shadow-[0_0_26px_rgba(112,198,107,0.35)] transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <Microscope className="w-4 h-4" />
              {t.dashboard.newAiScan}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('alerts')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-pill text-[#B7E4A8] text-xs sm:text-sm font-semibold hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4 text-[#70C66B]" />
              {t.dashboard.alertsBtn} ({alerts.length})
            </button>
          </div>
        </div>

        {/* 4 Overview KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div
            className="animate-fade-up glass-card rounded-2xl p-5"
            style={{ animationDelay: '70ms' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9AB3A1]">
                {t.dashboard.kpiTotal}
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#70C66B]/15 text-[#70C66B] flex items-center justify-center">
                <Leaf className="w-5 h-5" />
              </div>
            </div>
            <p className="font-display text-3xl font-bold text-white mt-3 tabular-nums">
              {animatedTotal.toLocaleString()}
            </p>
            <p className="text-xs text-[#9AB3A1] mt-1">
              {plots.length} {t.dashboard.kpiTotalSub} ({farmer.acreage} {t.dashboard.acres})
            </p>
          </div>

          <div
            className="animate-fade-up glass-card rounded-2xl p-5"
            style={{ animationDelay: '130ms' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9AB3A1]">
                {t.dashboard.kpiHealthy}
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#70C66B]/20 text-[#70C66B] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <p className="font-display text-3xl font-bold text-[#70C66B] mt-3 tabular-nums">
              {animatedHealthy.toLocaleString()}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#70C66B] rounded-full transition-all duration-1000 ease-out"
                  style={{ width: barsReady ? `${healthyPct}%` : '0%' }}
                />
              </div>
              <span className="text-xs font-bold text-[#B7E4A8]">{healthyPct}%</span>
            </div>
          </div>

          <div
            className="animate-fade-up glass-card rounded-2xl p-5"
            style={{ animationDelay: '190ms' }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#9AB3A1]">
                {t.dashboard.kpiInfected}
              </span>
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
            </div>
            <p className="font-display text-3xl font-bold text-amber-300 mt-3 tabular-nums">
              {animatedInfected.toLocaleString()}
            </p>
            <p className="text-xs text-[#9AB3A1] mt-1">
              {t.dashboard.kpiInfectedSub}
            </p>
          </div>

          <div
            className="animate-fade-up glass-card rounded-2xl p-5 relative overflow-hidden border-[#70C66B]/30"
            style={{ animationDelay: '250ms' }}
          >
            <div
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#70C66B]/10 to-transparent animate-shimmer pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#B7E4A8]">
                {t.dashboard.kpiAlerts}
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#70C66B]/20 text-[#70C66B] flex items-center justify-center">
                <Radar className="w-5 h-5" />
              </div>
            </div>
            <p className="relative font-display text-3xl font-bold text-white mt-3 tabular-nums">
              {animatedAlerts}
            </p>
            <p className="relative text-xs text-[#B7E4A8] mt-1">
              {t.dashboard.kpiAlertsSub}: {alerts[0]?.distanceKm ?? 6.4} km
            </p>
          </div>
        </div>

        {/* Row 2: Crop Health Overview + Weather Conditions */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Crop Health Overview Widget */}
          <section
            className="animate-fade-up xl:col-span-7 glass-card rounded-2xl p-6 space-y-5"
            style={{ animationDelay: '300ms' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#70C66B]" />
                  {t.dashboard.cropHealthTitle}
                </h2>
                <p className="text-xs text-[#9AB3A1]">
                  {t.dashboard.cropHealthSub}
                </p>
              </div>
              <select
                value={selectedPlotId}
                onChange={(e) => setSelectedPlotId(e.target.value)}
                className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-xs font-semibold text-white focus:outline-none cursor-pointer"
                aria-label="Filter plots"
              >
                <option value="all" className="bg-[#07140C]">All Plots ({plots.length})</option>
                {plots.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#07140C]">
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Interactive Animated SVG Canopy Health Trend Chart */}
            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">{t.dashboard.weeklyIndexLabel}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#70C66B]/20 border border-[#70C66B]/40 text-[#B7E4A8] font-bold">
                    {activePoint.day}: {activePoint.score}%
                  </span>
                </div>
                <span className="font-medium text-[#70C66B]">{activePoint.note}</span>
              </div>
              <svg viewBox="0 0 560 115" className="w-full h-28 overflow-visible">
                <defs>
                  <linearGradient id="healthAreaDark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#70C66B" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#70C66B" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="25"
                  x2="560"
                  y2="25"
                  stroke="#FFFFFF"
                  strokeOpacity="0.08"
                  strokeDasharray="4 4"
                />
                <line
                  x1="0"
                  y1="60"
                  x2="560"
                  y2="60"
                  stroke="#FFFFFF"
                  strokeOpacity="0.08"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 20 68 L 105 56 L 190 61 L 275 45 L 360 48 L 445 33 L 535 28 L 535 95 L 20 95 Z"
                  fill="url(#healthAreaDark)"
                  className="animate-fade-area"
                />
                <path
                  d="M 20 68 L 105 56 L 190 61 L 275 45 L 360 48 L 445 33 L 535 28"
                  fill="none"
                  stroke="#70C66B"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-draw-line"
                />
                {WEEKLY_HEALTH_POINTS.map((pt, idx) => {
                  const isActive = idx === activeDayIdx;
                  const isLatest = idx === WEEKLY_HEALTH_POINTS.length - 1;
                  return (
                    <g
                      key={pt.day}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveDayIdx(idx)}
                      onClick={() => setActiveDayIdx(idx)}
                    >
                      {isLatest && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="10"
                          fill="#70C66B"
                          opacity="0.35"
                          className="animate-ping"
                          style={{ transformOrigin: `${pt.x}px ${pt.y}px` }}
                        />
                      )}
                      {isActive && (
                        <line
                          x1={pt.x}
                          y1={pt.y}
                          x2={pt.x}
                          y2={95}
                          stroke="#70C66B"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? '6.5' : '4.5'}
                        fill={isActive ? '#FFFFFF' : '#050E08'}
                        stroke="#70C66B"
                        strokeWidth="2.5"
                        className="transition-all duration-200"
                      />
                      <text
                        x={pt.x}
                        y="110"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight={isActive ? '700' : '500'}
                        fill={isActive ? '#70C66B' : '#9AB3A1'}
                      >
                        {pt.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Plot Progress List */}
            <div className="space-y-3">
              {filteredPlots.map((plot) => {
                const statusClass =
                  plot.status === 'Healthy'
                    ? 'bg-[#70C66B]/20 text-[#B7E4A8]'
                    : plot.status === 'Watch'
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-rose-500/20 text-rose-300';
                const barClass =
                  plot.healthScore >= 90
                    ? 'bg-[#70C66B]'
                    : plot.healthScore >= 82
                      ? 'bg-amber-400'
                      : 'bg-rose-400';
                return (
                  <div
                    key={plot.id}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 hover:border-[#70C66B]/40 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="font-bold text-sm text-white">{plot.name}</span>
                        <span className="text-xs text-[#9AB3A1] ml-2">
                          · {plot.cropType} ({plot.acreage} ac)
                        </span>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${statusClass}`}>
                        {plot.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${barClass} transition-all duration-1000 ease-out`}
                          style={{ width: barsReady ? `${plot.healthScore}%` : '0%' }}
                        />
                      </div>
                      <span className="text-xs font-bold text-white w-10 text-right tabular-nums">
                        {plot.healthScore}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Weather Conditions Widget */}
          <section
            className="animate-fade-up xl:col-span-5 glass-card rounded-2xl p-6 flex flex-col justify-between space-y-5"
            style={{ animationDelay: '360ms' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#70C66B]" />
                    {t.dashboard.weatherTitle}
                  </h2>
                  <p className="text-xs text-[#9AB3A1]">{farmer.location}</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                    weather.fungalRiskLevel === 'Elevated'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/35'
                      : 'bg-[#70C66B]/20 text-[#B7E4A8]'
                  }`}
                >
                  {t.dashboard.fungalRiskLabel}: {weather.fungalRiskLevel}
                </span>
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#123D2A] to-[#1B5E3B]/75 border border-[#70C66B]/25 text-white p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#B7E4A8] font-medium">{weather.condition}</p>
                  <p className="font-display text-4xl font-bold mt-1">{liveTemp}°C</p>
                  <p className="text-xs text-white/75 mt-1">
                    UV {weather.uvIndex} · {t.dashboard.humidityLabel} {liveHumidity}%
                  </p>
                </div>
                <Sun className="w-12 h-12 text-[#70C66B] animate-float-slow" />
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4">
                <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#B7E4A8] font-medium">
                    <Droplets className="w-3.5 h-3.5 text-[#70C66B]" />
                    {t.dashboard.humidityLabel}
                  </div>
                  <p className="text-lg font-bold text-white mt-1 tabular-nums">
                    {liveHumidity}%
                  </p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#B7E4A8] font-medium">
                    <Wind className="w-3.5 h-3.5 text-[#70C66B]" />
                    {t.dashboard.windLabel}
                  </div>
                  <p className="text-lg font-bold text-white mt-1 tabular-nums">
                    {weather.windKmh} km/h
                  </p>
                </div>
                <div className="rounded-xl bg-white/[0.04] p-3 border border-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#B7E4A8] font-medium">
                    <CloudRain className="w-3.5 h-3.5 text-[#70C66B]" />
                    {t.dashboard.rainRiskLabel}
                  </div>
                  <p className="text-lg font-bold text-white mt-1 tabular-nums">
                    {weather.rainChancePct}%
                  </p>
                </div>
              </div>
            </div>

            {/* 5-day Forecast Strip */}
            <div className="pt-2 border-t border-white/10">
              <p className="text-xs font-bold text-white mb-2.5">{t.dashboard.forecastTitle}</p>
              <div className="grid grid-cols-5 gap-2">
                {weather.forecast.map((day) => (
                  <div
                    key={day.day}
                    className="rounded-xl bg-white/[0.04] p-2.5 text-center border border-white/10 hover:-translate-y-0.5 hover:border-[#70C66B]/45 transition-all"
                  >
                    <p className="text-xs font-bold text-white">{day.day}</p>
                    <div className="my-1.5 flex justify-center">
                      {day.condition === 'Sunny' ? (
                        <Sun className="w-4 h-4 text-amber-300" />
                      ) : day.condition === 'Light Rain' ? (
                        <CloudRain className="w-4 h-4 text-sky-300" />
                      ) : (
                        <CloudSun className="w-4 h-4 text-[#70C66B]" />
                      )}
                    </div>
                    <p className="text-xs font-bold text-white">{day.tempHigh}°</p>
                    <p className="text-[10px] text-[#9AB3A1]">{day.humidity}% RH</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Row 3: Soil Health Summary + Nearby Disease Outbreak Map */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Soil Health Summary */}
          <section
            className="animate-fade-up xl:col-span-5 glass-card rounded-2xl p-6 space-y-5"
            style={{ animationDelay: '420ms' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-[#70C66B]" />
                  {t.dashboard.soilTitle}
                </h2>
                <p className="text-xs text-[#9AB3A1]">
                  {t.dashboard.soilSub}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] border border-[#70C66B]/35 text-xs font-bold">
                pH {soil.ph} Optimal
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Animated Radial Ring Card */}
              <div className="rounded-xl bg-white/[0.04] p-3.5 border border-white/10 flex items-center gap-3">
                <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
                  <svg className="w-18 h-18 -rotate-90" viewBox="0 0 80 80">
                    <circle
                      cx="40"
                      cy="40"
                      r={ringRadius}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeOpacity="0.12"
                      strokeWidth="7"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r={ringRadius}
                      fill="none"
                      stroke="#70C66B"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      strokeDashoffset={moistureRingOffset}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <span className="absolute font-display text-sm font-bold text-white tabular-nums">
                    {liveMoisture}%
                  </span>
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{t.dashboard.soilMoistureLabel}</p>
                  <p className="text-[11px] text-[#9AB3A1] mt-0.5">50–62%</p>
                </div>
              </div>

              <div className="rounded-xl bg-white/[0.04] p-3.5 border border-white/10 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-xs text-[#B7E4A8] font-medium">
                  <Thermometer className="w-3.5 h-3.5 text-[#70C66B]" />
                  {t.dashboard.organicMatterLabel}
                </div>
                <p className="font-display text-2xl font-bold text-white mt-1">
                  {soil.organicMatterPct}%
                </p>
                <p className="text-[11px] text-[#9AB3A1]">EC: {soil.ecDsM} dS/m</p>
              </div>
            </div>

            {/* Animated NPK Nutrient Bars */}
            <div className="space-y-3">
              {[
                { label: 'Nitrogen (N)', value: soil.nitrogenPct, color: 'bg-[#70C66B]' },
                { label: 'Phosphorus (P)', value: soil.phosphorusPct, color: 'bg-[#B7E4A8]' },
                { label: 'Potassium (K)', value: soil.potassiumPct, color: 'bg-emerald-400' },
              ].map((nutrient) => (
                <div key={nutrient.label} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{nutrient.label}</span>
                    <span className="font-bold text-[#70C66B]">{nutrient.value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${nutrient.color} transition-all duration-1000 ease-out`}
                      style={{ width: barsReady ? `${nutrient.value}%` : '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#123D2A]/70 border border-[#70C66B]/30 p-3.5 text-xs text-[#B7E4A8] leading-relaxed">
              <span className="font-bold text-white">{t.dashboard.agronomyInsight}: </span>
              {soil.recommendation}
            </div>
          </section>

          {/* Nearby Disease Outbreak Map Widget */}
          <section
            className="animate-fade-up xl:col-span-7 glass-card rounded-2xl p-6 space-y-4"
            style={{ animationDelay: '480ms' }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Radar className="w-5 h-5 text-[#70C66B]" />
                  {t.dashboard.outbreakMapTitle}
                </h2>
                <p className="text-xs text-[#9AB3A1]">
                  {t.dashboard.outbreakMapSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('alerts')}
                className="text-xs font-bold text-[#70C66B] hover:text-[#B7E4A8] inline-flex items-center gap-1 cursor-pointer"
              >
                {t.dashboard.fullAlertFeed} <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <OutbreakMap alerts={alerts} farmName={farmer.farmName} compact />
          </section>
        </div>

        {/* Row 4: Recent Disease Detections + Recent Notifications */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Recent Disease Detections */}
          <section
            className="animate-fade-up xl:col-span-7 glass-card rounded-2xl p-6 space-y-4"
            style={{ animationDelay: '540ms' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <ScanLine className="w-5 h-5 text-[#70C66B]" />
                  {t.dashboard.recentDetectionsTitle}
                </h2>
                <p className="text-xs text-[#9AB3A1]">
                  {t.dashboard.recentDetectionsSub}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('detection')}
                className="px-3.5 py-1.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] transition-colors cursor-pointer"
              >
                {t.dashboard.uploadBtn}
              </button>
            </div>

            <div className="space-y-3">
              {detections.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-[#70C66B]/45 transition-all group"
                >
                  <div className="overflow-hidden rounded-xl shrink-0 border border-white/15">
                    <img
                      src={item.imageUrl}
                      alt={`${item.crop} — ${item.diseaseName}`}
                      className="w-full sm:w-20 h-32 sm:h-20 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className="font-bold text-sm text-white">
                        {item.crop} · {item.diseaseName}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${severityBadge(
                          item.severity
                        )}`}
                      >
                        {item.severity === 'healthy' ? 'Healthy' : `${item.severity} risk`}
                      </span>
                    </div>
                    <p className="text-xs text-[#9AB3A1] line-clamp-2">{item.summary}</p>
                    <div className="flex items-center flex-wrap gap-3 text-[11px] text-[#70C66B] font-medium pt-0.5">
                      <span>{item.plotName}</span>
                      <span>·</span>
                      <span>{item.confidence}% confidence</span>
                      <span>·</span>
                      <span className="text-white/45">{item.detectedAt}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Notifications */}
          <section
            className="animate-fade-up xl:col-span-5 glass-card rounded-2xl p-6 space-y-4"
            style={{ animationDelay: '600ms' }}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Bell className="w-5 h-5 text-[#70C66B]" />
                  {t.dashboard.notificationsTitle}
                </h2>
                <p className="text-xs text-[#9AB3A1]">
                  {unreadNotifications} {t.dashboard.unreadLabel}
                </p>
              </div>
              {unreadNotifications > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#70C66B] hover:text-[#B7E4A8] cursor-pointer"
                >
                  <CheckCheck className="w-4 h-4" />
                  {t.dashboard.markAllRead}
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {notifications.map((note) => (
                <div
                  key={note.id}
                  className={`rounded-xl p-3.5 border transition-all ${
                    note.read
                      ? 'bg-white/[0.02] border-white/10'
                      : 'bg-[#123D2A]/55 border-[#70C66B]/45'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      {!note.read && (
                        <span className="relative flex h-2 w-2 shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#70C66B] opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#70C66B]" />
                        </span>
                      )}
                      {note.title}
                    </p>
                    <span className="text-[11px] text-white/45 shrink-0">{note.time}</span>
                  </div>
                  <p className="text-xs text-[#9AB3A1] mt-1 leading-relaxed">
                    {note.message}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Integrated Farming Opportunity Summary */}
        <section className="rounded-2xl bg-gradient-to-r from-[#123D2A]/70 to-[#0A1F14] border border-[#70C66B]/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B7E4A8]">
              <Sprout className="w-4 h-4 text-[#70C66B]" />
              Integrated Farming Intelligence
            </div>
            <p className="text-sm text-white font-medium">
              {integratedEvaluations
                ? `${integratedEvaluations.filter((e) => e.status === 'compatible').length} compatible · ${integratedEvaluations.filter((e) => e.status === 'needs_more_information').length} need more info · ${integratedActivitiesCount} active activities`
                : `${integratedActivitiesCount} active activities logged · Run the deterministic rules engine to evaluate 12 integrated systems.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('integrated-farming')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#B7E4A8] transition shrink-0 cursor-pointer"
          >
            Explore Opportunities
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </section>
      </main>
    </div>
  );
};
