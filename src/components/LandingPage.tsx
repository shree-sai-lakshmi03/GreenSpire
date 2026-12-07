import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Camera,
  Check,
  CloudSun,
  FlaskConical,
  LayoutDashboard,
  Microscope,
  Play,
  Plus,
  Radar,
  ScanLine,
  ShieldCheck,
  Sprout,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageRoute } from '../types';

interface LandingPageProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  isAuthenticated: boolean;
  onQuickUploadFile?: (file: File) => void;
}

function useAnimatedCount(target: number, durationMs = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value;
}

const DOT_COLUMNS = [2, 3, 4, 3, 5, 4, 6, 8, 9];

const COMMAND_ROUTES: PageRoute[] = [
  'predictions',
  'irrigation-soil',
  'predictions',
  'surveillance',
];

const MODULE_ROUTES: PageRoute[] = [
  'detection',
  'assistant',
  'predictions',
  'satellite-drone',
  'irrigation-soil',
  'surveillance',
  'market-finance',
  'research',
];

const ACCORDION_META = [
  { num: '01', metricValue: '96.4%', route: 'detection' as PageRoute },
  { num: '02', metricValue: '6.4 pH', route: 'dashboard' as PageRoute },
  { num: '03', metricValue: '20 km', route: 'surveillance' as PageRoute },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  isAuthenticated,
  onQuickUploadFile,
}) => {
  const { t } = useLanguage();
  const quickFileRef = useRef<HTMLInputElement | null>(null);
  const [heroDragging, setHeroDragging] = useState(false);

  const [safeModeOn, setSafeModeOn] = useState(true);
  const [expandedRow, setExpandedRow] = useState('02');
  const [openFaq, setOpenFaq] = useState<number>(0);

  const cropsCount = useAnimatedCount(48250);
  const farmersCount = useAnimatedCount(1840);

  const handleHeroFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setHeroDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && onQuickUploadFile) {
      onQuickUploadFile(file);
    } else {
      onNavigate('detection');
    }
  };

  return (
    <div className="bg-[#050E08] text-white flex flex-col">
      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden min-h-[700px] flex items-center border-b border-white/5"
      >
        <div
          className="absolute inset-0 bg-cover bg-right lg:bg-center scale-105 opacity-100 brightness-125 contrast-105"
          style={{ backgroundImage: "url('/images/hero-seedling-orb.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050E08]/95 via-[#050E08]/65 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#050E08]/90 via-transparent to-[#050E08]/20"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 animate-fade-up">
              <h1
                className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.06] text-white"
                style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
              >
                {t.hero.titlePart1}{' '}
                <span className="text-[#70C66B]">{t.hero.titleHighlight}</span>{' '}
                {t.hero.titlePart2}
              </h1>

              <p className="text-sm sm:text-base text-[#A8BFB0] max-w-xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* BIG HERO UPLOAD CROP IMAGE LAUNCHPAD */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setHeroDragging(true);
                }}
                onDragLeave={() => setHeroDragging(false)}
                onDrop={handleHeroFileDrop}
                className={`rounded-3xl p-5 sm:p-6 transition-all border-2 border-dashed ${
                  heroDragging
                    ? 'border-[#70C66B] bg-[#123D2A]/90 scale-[1.01] shadow-[0_0_40px_rgba(112,198,107,0.35)]'
                    : 'border-[#70C66B]/55 bg-gradient-to-br from-[#123D2A]/85 via-[#091D11]/90 to-[#07140C]/95 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]'
                }`}
              >
                <input
                  ref={quickFileRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file && onQuickUploadFile) {
                      onQuickUploadFile(file);
                    }
                  }}
                />
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#70C66B] text-[#050E08] flex items-center justify-center shrink-0 shadow-[0_0_25px_rgba(112,198,107,0.45)]">
                    <UploadCloud className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                      {t.hero.uploadBigTitle}
                    </h2>
                    <p className="text-xs text-[#B7E4A8]/85 mt-0.5">
                      {t.hero.uploadBigSub}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => quickFileRef.current?.click()}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm sm:text-base hover:bg-[#86d681] shadow-[0_0_30px_rgba(112,198,107,0.4)] transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Camera className="w-5 h-5" />
                    {t.hero.uploadBigCta}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('detection')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white text-xs sm:text-sm font-semibold hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <ScanLine className="w-4 h-4 text-[#70C66B]" />
                    {t.hero.sampleDemoBtn}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    isAuthenticated
                      ? onNavigate('dashboard')
                      : onNavigate('landing', 'features')
                  }
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-pill text-white text-xs sm:text-sm font-medium hover:bg-white/10 transition-all cursor-pointer"
                >
                  <span>
                    {isAuthenticated ? t.hero.farmerDashboard : t.hero.explorePlatform}
                  </span>
                  <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 fill-white text-white ml-0.5" />
                  </span>
                </button>
              </div>

              <div className="pt-5 grid grid-cols-3 gap-6 max-w-lg border-t border-white/10">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    96.4%
                  </div>
                  <div className="text-[11px] text-[#9AB3A1] mt-1 leading-snug">
                    {t.hero.statAccuracy}
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {cropsCount.toLocaleString()}+
                  </div>
                  <div className="text-[11px] text-[#9AB3A1] mt-1 leading-snug">
                    {t.hero.statCrops}
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {farmersCount.toLocaleString()}+
                  </div>
                  <div className="text-[11px] text-[#9AB3A1] mt-1 leading-snug">
                    {t.hero.statFarmers}
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Floating HUD */}
            <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[450px] flex flex-col justify-between py-4">
              <div className="animate-float-slow self-start sm:ml-6 glass-card rounded-2xl px-4 py-2.5 flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="w-7 h-7 rounded-full bg-[#1B5E3B] border border-white/40 text-[10px] font-bold flex items-center justify-center">
                    EV
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#2E7D4F] border border-white/40 text-[10px] font-bold flex items-center justify-center">
                    MC
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#70C66B] text-[#050E08] border border-white/60 flex items-center justify-center">
                    <Plus className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">1,840+</div>
                  <div className="text-[10px] text-[#9AB3A1]">{t.hero.hudGrowersActive}</div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 self-start ml-2 my-4">
                <div className="max-w-[205px]">
                  <p className="text-xs font-semibold text-white flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#70C66B]" />
                    {t.hero.hudLeafLabel}
                  </p>
                  <p className="text-[11px] text-[#9AB3A1] mt-1 leading-relaxed">
                    {t.hero.hudLeafDesc}
                  </p>
                </div>
                <div className="w-16 h-px bg-gradient-to-r from-white/55 to-[#70C66B]" />
                <div className="w-3 h-3 rounded-full bg-white shadow-[0_0_16px_#70C66B] ring-4 ring-[#70C66B]/30" />
              </div>

              <div className="hidden md:flex flex-col gap-2 absolute right-0 top-1/2 -translate-y-1/2 glass-card rounded-full p-1.5">
                {[
                  { icon: ScanLine, label: t.nav.detection, route: 'detection' as PageRoute },
                  { icon: FlaskConical, label: t.dashboard.soilTitle, route: 'irrigation-soil' as PageRoute },
                  { icon: CloudSun, label: t.dashboard.weatherTitle, route: 'weather' as PageRoute },
                  { icon: Radar, label: t.nav.heatmap, route: 'surveillance' as PageRoute },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      title={item.label}
                      onClick={() => onNavigate(item.route)}
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white/75 hover:bg-[#70C66B] hover:text-[#050E08] transition-colors cursor-pointer"
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>

              <div className="self-end sm:mr-10 glass-card rounded-2xl p-4 sm:p-5 w-full max-w-[300px]">
                <div className="flex items-center justify-between text-xs text-[#9AB3A1] mb-2">
                  <span className="font-medium text-white/85">{t.hero.hudInsightTitle}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#70C66B]/20 text-[#B7E4A8]">
                    {t.hero.hudDemoIndex}
                  </span>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] text-[#9AB3A1]">{t.hero.hudVitality}</p>
                    <p className="font-display text-3xl font-bold text-white leading-none mt-1">
                      89%
                    </p>
                    <p className="text-[10px] text-[#9AB3A1] mt-2 leading-snug max-w-[125px]">
                      {t.hero.hudInsightNote}
                    </p>
                  </div>
                  <div className="flex items-end gap-2 h-20">
                    <div className="w-6 h-13 rounded-t-md bg-white/95" />
                    <div className="w-6 h-9 rounded-t-md bg-white/85" />
                    <div className="w-6 h-19 rounded-t-md bg-[#70C66B] shadow-[0_0_20px_rgba(112,198,107,0.45)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. UPFRONT LIVE PREDICTIONS, FARMING ADVICE & COMPLETE FEATURE HUB */}
      <section className="py-12 bg-[#07140C] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold">
                  {t.commandDeck.liveBadge}
                </span>
                <span className="text-xs text-[#B7E4A8] font-medium">
                  {t.commandDeck.signatureText}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="text-xs font-bold text-[#70C66B] hover:text-white inline-flex items-center gap-1 cursor-pointer"
              >
                {t.commandDeck.openFullDash} <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {t.commandDeck.cards.map((card, idx) => (
                <button
                  key={card.tag}
                  type="button"
                  onClick={() => onNavigate(COMMAND_ROUTES[idx] ?? 'predictions')}
                  className={`text-left rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    idx === 0
                      ? 'bg-gradient-to-br from-[#123D2A]/95 to-[#091D11] border-[#70C66B]/60 shadow-[0_0_28px_rgba(112,198,107,0.18)]'
                      : 'glass-card border-white/10 hover:border-[#70C66B]/55'
                  }`}
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#70C66B]">
                      {card.tag}
                    </span>
                    <p className="font-display text-xl font-bold text-white mt-1">
                      {card.headline}
                    </p>
                    <p className="text-xs text-[#9AB3A1] mt-1.5 leading-relaxed">
                      {card.advice}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B7E4A8]">
                    {card.cta} <ArrowRight className="w-3.5 h-3.5 text-[#70C66B]" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                {t.commandDeck.allCapsTitle}
              </h2>
              <span className="text-xs text-[#9AB3A1]">{t.commandDeck.allCapsSub}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {t.commandDeck.modules.map((mod, idx) => (
                <button
                  key={mod.title}
                  type="button"
                  onClick={() => onNavigate(MODULE_ROUTES[idx] ?? 'dashboard')}
                  className="glass-card rounded-2xl p-4 text-left hover:border-[#70C66B] transition-all cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-sm text-white">
                        {mod.title}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#70C66B] shrink-0" />
                    </div>
                    <p className="text-xs text-[#9AB3A1] mt-1 leading-relaxed">
                      {mod.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US + 3-CARD BENTO SHOWCASE */}
      <section id="about" className="py-20 bg-[#050E08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-4">
                <span className="px-3.5 py-1 rounded-full glass-pill text-xs font-medium text-[#B7E4A8]">
                  {t.landing.aboutTag}
                </span>
                <div className="flex-1 h-px bg-white/10" />
              </div>
              <p className="text-xs text-[#9AB3A1] max-w-xs leading-relaxed">
                {t.landing.aboutSideNote}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-snug text-white">
                {t.landing.aboutHeadingWhite}{' '}
                <span className="text-[#789280]">{t.landing.aboutHeadingMuted}</span>
              </h2>
              <div className="flex items-center justify-end gap-3 text-[11px] tracking-widest uppercase text-[#9AB3A1]">
                <span className="w-12 h-px bg-white/20" />
                <span>{t.landing.aboutBannerTag}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between min-h-[290px]">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-full bg-white text-[#050E08] flex items-center justify-center">
                  <Sprout className="w-4 h-4" />
                </div>
                <div className="flex -space-x-2">
                  <span className="w-7 h-7 rounded-full bg-[#1B5E3B] border border-white/30 text-[10px] font-bold flex items-center justify-center">
                    EV
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#2E7D4F] border border-white/30 text-[10px] font-bold flex items-center justify-center">
                    PN
                  </span>
                  <span className="w-7 h-7 rounded-full bg-[#70C66B] text-[#050E08] border border-white/40 text-[10px] font-bold flex items-center justify-center">
                    +
                  </span>
                </div>
              </div>

              <div className="my-6">
                <h3 className="font-display text-xl font-semibold leading-snug text-white">
                  {t.landing.bento1TitleWhite}{' '}
                  <span className="text-[#9AB3A1]">{t.landing.bento1TitleMuted}</span>
                </h3>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSafeModeOn((v) => !v)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    safeModeOn ? 'bg-[#70C66B]' : 'bg-white/20'
                  }`}
                  aria-label="Toggle organic priority"
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white transition-transform ${
                      safeModeOn ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
                <span className="text-xs font-medium text-[#B7E4A8]">
                  {safeModeOn ? t.landing.bento1On : t.landing.bento1Off}
                </span>
              </div>
            </div>

            <div
              className="relative rounded-3xl overflow-hidden border border-white/15 min-h-[290px] p-5 flex flex-col justify-between group cursor-pointer"
              onClick={() => onNavigate('dashboard')}
            >
              <img
                src="/images/hero-farm.jpg"
                alt="Precision emerald farm canopy"
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050E08] via-[#050E08]/35 to-transparent" />

              <div className="relative flex justify-end">
                <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-[#70C66B] group-hover:text-[#050E08] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="relative space-y-2">
                <p className="text-xs font-semibold text-[#B7E4A8]">
                  {t.landing.bento2Title}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.landing.bento2Tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#050E08]/75 backdrop-blur-md border border-white/15 text-[11px] text-white/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between min-h-[290px]">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-display text-4xl font-bold text-white">92%</div>
                  <div className="text-xs text-[#9AB3A1] mt-1">{t.landing.bento3Label}</div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] text-[#B7E4A8]">
                  <Activity className="w-3 h-3 text-[#70C66B]" />
                  {t.landing.bento3Badge}
                </span>
              </div>

              <div className="pt-6 flex items-end justify-between gap-2 h-36">
                {DOT_COLUMNS.map((dots, colIdx) => (
                  <div key={colIdx} className="flex flex-col-reverse items-center gap-1.5 flex-1">
                    {Array.from({ length: dots }).map((_, dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`w-2.5 h-2.5 rounded-full transition-all ${
                          colIdx >= 6
                            ? 'bg-[#70C66B] shadow-[0_0_8px_rgba(112,198,107,0.7)]'
                            : 'bg-[#70C66B]/60'
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. KEY FEATURES SECTION */}
      <section
        id="features"
        className="relative py-24 overflow-hidden border-y border-white/5"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: "url('/images/dark-macro-leaves.jpg')" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#050E08] via-[#050E08]/55 to-[#050E08]"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full glass-pill text-xs font-semibold text-[#B7E4A8]">
              {t.landing.featuresTag}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {t.landing.featuresTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {[
              {
                title: t.landing.feat1Title,
                desc: t.landing.feat1Desc,
                icon: Microscope,
                route: 'detection' as PageRoute,
                cta: t.hero.uploadBigCta,
              },
              {
                title: t.landing.feat2Title,
                desc: t.landing.feat2Desc,
                icon: FlaskConical,
                route: 'irrigation-soil' as PageRoute,
                cta: t.dashboard.soilTitle,
              },
              {
                title: t.landing.feat3Title,
                desc: t.landing.feat3Desc,
                icon: CloudSun,
                route: 'weather' as PageRoute,
                cta: t.dashboard.weatherTitle,
              },
              {
                title: t.landing.feat4Title,
                desc: t.landing.feat4Desc,
                icon: BellRing,
                route: 'surveillance' as PageRoute,
                cta: t.nav.alerts,
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#70C66B]/15 border border-[#70C66B]/40 text-[#70C66B] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {feat.title}
                      </h3>
                    </div>
                    <span className="w-6 h-6 rounded-full bg-white text-[#050E08] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  </div>
                  <p className="text-sm text-[#A8BFB0] leading-relaxed">{feat.desc}</p>
                  <button
                    type="button"
                    onClick={() => onNavigate(feat.route)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#70C66B] hover:text-[#B7E4A8] transition-colors self-start cursor-pointer"
                  >
                    {feat.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-20 bg-[#050E08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full glass-pill text-xs font-medium text-[#B7E4A8]">
                {t.landing.howTag}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                {t.landing.howTitle1}{' '}
                <span className="text-[#70C66B]">{t.landing.howTitleHighlight}</span>
              </h2>
              <p className="text-sm text-[#9AB3A1] leading-relaxed max-w-md">
                {t.landing.howDesc}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('detection')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#70C66B] text-[#050E08] text-sm font-bold hover:bg-[#86d681] transition-colors cursor-pointer"
                >
                  {t.hero.uploadBigCta}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {[UploadCloud, ScanLine, FlaskConical, ShieldCheck].map((Icon, idx) => {
                const stepData = t.landing.steps[idx];
                const stepNum = `0${idx + 1}`;
                return (
                  <div
                    key={stepNum}
                    className="glass-card rounded-2xl p-5 flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#123D2A] border border-[#70C66B]/35 text-[#70C66B] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-white">
                          {stepData.title}
                        </h3>
                        <span className="text-xs font-bold text-[#70C66B]/70">{stepNum}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#9AB3A1] mt-1 leading-relaxed">
                        {stepData.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SOLUTIONS ACCORDION */}
      <section className="py-16 bg-[#050E08] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-4 space-y-1">
              <p className="text-xs font-semibold text-[#70C66B]">{t.landing.accEra}</p>
              <p className="text-xs text-[#9AB3A1]">{t.landing.accSubEra}</p>
            </div>
            <div className="lg:col-span-8 space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {t.landing.accHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#9AB3A1] max-w-2xl">
                {t.landing.accSub}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {ACCORDION_META.map((meta, idx) => {
              const item = t.landing.accordion[idx];
              const isOpen = expandedRow === meta.num;
              return (
                <div
                  key={meta.num}
                  onClick={() => setExpandedRow(meta.num)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setExpandedRow(meta.num);
                  }}
                  className={`rounded-2xl transition-all cursor-pointer border ${
                    isOpen
                      ? 'bg-gradient-to-r from-[#123D2A]/95 via-[#1B5E3B]/80 to-[#123D2A]/90 border-[#70C66B]/45 p-6 shadow-xl'
                      : 'bg-white/[0.03] border-white/10 px-6 py-4 hover:bg-white/[0.06]'
                  }`}
                >
                  {!isOpen ? (
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-8 sm:gap-16">
                        <span className="text-xs font-bold text-[#9AB3A1]">{meta.num}</span>
                        <div>
                          <p className="text-[11px] text-[#9AB3A1]">{item.category}</p>
                          <p className="font-display text-base font-bold text-white">
                            {item.title}
                          </p>
                        </div>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-white text-[#050E08] flex items-center justify-center shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-4 flex items-center gap-6">
                        <span className="text-xs font-bold text-[#B7E4A8]">{meta.num}</span>
                        <div className="rounded-2xl bg-[#050E08]/55 border border-white/15 p-4 flex-1">
                          <p className="text-[11px] text-[#9AB3A1]">{item.metricLabel}</p>
                          <p className="font-display text-2xl font-bold text-[#70C66B] mt-1">
                            {meta.metricValue}
                          </p>
                        </div>
                      </div>
                      <div className="lg:col-span-4">
                        <p className="text-xs text-[#B7E4A8]">{item.category}</p>
                        <h3 className="font-display text-xl font-bold text-white mt-0.5">
                          {item.title}
                        </h3>
                      </div>
                      <div className="lg:col-span-4 space-y-3">
                        <p className="text-xs text-white/85 leading-relaxed">{item.desc}</p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate(meta.route);
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] cursor-pointer"
                        >
                          {item.cta}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="py-16 bg-[#050E08] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full glass-pill text-xs font-medium text-[#B7E4A8]">
              {t.landing.faqTag}
            </span>
            <h2 className="font-display text-3xl font-bold text-white leading-tight">
              {t.landing.faqTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#9AB3A1] leading-relaxed">
              {t.landing.faqSub}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050E08] text-xs font-bold hover:bg-[#B7E4A8] transition-colors cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              {t.hero.farmerDashboard}
            </button>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {t.landing.faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="glass-card rounded-2xl p-4 sm:p-5 cursor-pointer"
                  onClick={() => setOpenFaq(idx)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-white">{faq.q}</h3>
                    <span className="w-6 h-6 rounded-full bg-white/10 text-[#70C66B] flex items-center justify-center text-sm font-bold shrink-0">
                      {open ? '−' : '+'}
                    </span>
                  </div>
                  {open && (
                    <p className="text-xs text-[#9AB3A1] mt-3 leading-relaxed border-t border-white/10 pt-3">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
