import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  BellRing,
  BookmarkCheck,
  CalendarDays,
  Camera,
  Download,
  FlaskConical,
  History,
  Leaf,
  Loader2,
  Microscope,
  Plus,
  RefreshCw,
  ScanLine,
  Send,
  Sparkles,
  Sprout,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  SAMPLE_CROP_PRESETS,
  SampleCropPreset,
  buildComprehensiveReport,
  generateDiagnosisForUpload,
} from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import {
  CommunityAlert,
  ComprehensiveReport,
  DiseaseDetectionRecord,
  FarmRecord,
  FarmerProfile,
  GrowthStage,
  IrrigationType,
  PageRoute,
  SoilType,
} from '../types';

interface DiseaseDetectionPageProps {
  farmer: FarmerProfile;
  plots: FarmRecord[];
  reportsHistory: ComprehensiveReport[];
  initialFile?: File | null;
  onClearInitialFile?: () => void;
  onLogDetection: (record: DiseaseDetectionRecord) => void;
  onSaveReport: (report: ComprehensiveReport) => void;
  onForwardToExpert: (report: ComprehensiveReport) => void;
  onPublishAlert: (alert: CommunityAlert) => void;
  onNavigate: (route: PageRoute) => void;
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

interface UploadedPhoto {
  id: string;
  url: string;
  name: string;
  sizeLabel: string;
}

export const DiseaseDetectionPage: React.FC<DiseaseDetectionPageProps> = ({
  farmer,
  plots,
  reportsHistory,
  initialFile,
  onClearInitialFile,
  onLogDetection,
  onSaveReport,
  onForwardToExpert,
  onPublishAlert,
  onNavigate,
}) => {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceIdxRef = useRef<number | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [activePreset, setActivePreset] = useState<SampleCropPreset | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedCrop, setSelectedCrop] = useState<string>('Auto-detect');
  const [selectedFarmId, setSelectedFarmId] = useState<string>(plots[0]?.id ?? '');
  const [farmLocation, setFarmLocation] = useState<string>(
    plots[0]?.location ?? farmer.location
  );
  const [growthStage, setGrowthStage] = useState<GrowthStage>(
    plots[0]?.growthStage ?? 'Fruiting'
  );
  const [soilType, setSoilType] = useState<SoilType>(plots[0]?.soilType ?? 'Loamy');
  const [irrigationType, setIrrigationType] = useState<IrrigationType>(
    plots[0]?.irrigationType ?? 'Drip'
  );
  const [humidityPct, setHumidityPct] = useState<number>(76);
  const [soilPh, setSoilPh] = useState<number>(6.4);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [activeReport, setActiveReport] = useState<ComprehensiveReport | null>(
    reportsHistory[0] ?? null
  );
  const [compareReportId, setCompareReportId] = useState<string>(
    reportsHistory[1]?.id ?? ''
  );
  const [showHistoryCompare, setShowHistoryCompare] = useState(false);
  const [reportTab, setReportTab] = useState<
    'overview' | 'disease' | 'water' | 'soil' | 'prevention' | 'plan7'
  >('overview');
  const [alertPublished, setAlertPublished] = useState(false);

  const selectedFarm = plots.find((p) => p.id === selectedFarmId) ?? plots[0];

  const handleFarmChange = (farmId: string) => {
    setSelectedFarmId(farmId);
    const found = plots.find((p) => p.id === farmId);
    if (found) {
      setFarmLocation(found.location);
      setGrowthStage(found.growthStage);
      setSoilType(found.soilType);
      setIrrigationType(found.irrigationType);
      setSoilPh(found.soilPh);
    }
  };

  const loadFiles = useCallback((fileList: FileList | File[]) => {
    setErrorMsg(null);
    setAlertPublished(false);

    const files = Array.from(fileList);
    files.forEach((file) => {
      const extOk = /\.(jpe?g|png|webp)$/i.test(file.name);
      if (!ACCEPTED_TYPES.includes(file.type) && !extOk) {
        setErrorMsg('Unsupported file format. Please upload JPG, PNG, or WEBP images.');
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        setErrorMsg('Image exceeds 12 MB limit.');
        return;
      }

      const sizeLabel =
        file.size >= 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
          : `${Math.max(1, Math.round(file.size / 1024))} KB`;

      const reader = new FileReader();
      reader.onload = () => {
        const entry: UploadedPhoto = {
          id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: reader.result as string,
          name: file.name,
          sizeLabel,
        };
        setActivePreset(null);
        setPhotos((prev) => {
          if (replaceIdxRef.current !== null && prev[replaceIdxRef.current]) {
            const next = [...prev];
            next[replaceIdxRef.current] = entry;
            replaceIdxRef.current = null;
            return next;
          }
          return [...prev, entry].slice(0, 4);
        });
      };
      reader.readAsDataURL(file);
    });
  }, []);

  useEffect(() => {
    if (initialFile) {
      loadFiles([initialFile]);
      onClearInitialFile?.();
    }
  }, [initialFile, loadFiles, onClearInitialFile]);

  const handleSelectPreset = (preset: SampleCropPreset) => {
    setErrorMsg(null);
    setAlertPublished(false);
    setActivePreset(preset);
    setSelectedCrop(preset.crop);
    setPhotos([
      {
        id: `preset-${preset.id}`,
        url: preset.imageUrl,
        name: `${preset.id}.jpg (Sample)`,
        sizeLabel: '840 KB',
      },
    ]);
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    if (photos.length <= 1) setActivePreset(null);
  };

  const handleRunAnalysis = () => {
    if (photos.length === 0) return;
    setIsAnalyzing(true);
    setAlertPublished(false);

    setAnalysisStep('Identifying crop species, pest damage & foliar lesions...');
    window.setTimeout(() => {
      setAnalysisStep('Evaluating nutrient stress, soil pH & microclimate risk...');
    }, 650);
    window.setTimeout(() => {
      setAnalysisStep('Compiling 6-section Assessment Report & 7-Day Action Plan...');
    }, 1250);

    window.setTimeout(() => {
      const baseDiagnosis = activePreset
        ? activePreset.diagnosis
        : generateDiagnosisForUpload(
            photos[0].name,
            selectedCrop,
            soilPh,
            humidityPct
          );

      const report = buildComprehensiveReport({
        diagnosis: baseDiagnosis,
        imageUrls: photos.map((p) => p.url),
        farmName: selectedFarm?.name ?? farmer.farmName,
        location: farmLocation,
        growthStage,
        soilType,
        irrigationType,
        soilPh,
        humidityPct,
      });

      setActiveReport(report);
      setReportTab('overview');
      setIsAnalyzing(false);

      onSaveReport(report);
      onLogDetection({
        id: `det-${Date.now()}`,
        crop: report.cropIdentified,
        plotName: report.farmName,
        diseaseName: report.diseaseClassification,
        pathogen: report.pathogen,
        confidence: report.confidence,
        severity: report.severity,
        detectedAt: 'Just now',
        imageUrl: photos[0].url,
        status: baseDiagnosis.isHealthy ? 'Cleared' : 'Action Needed',
        summary: report.detectedSymptoms[0] ?? 'AI crop assessment completed.',
      });
    }, 1850);
  };

  const handleDownloadPdfReport = () => {
    if (!activeReport) return;
    const printWin = window.open('', '_blank', 'width=900,height=750');
    if (!printWin) {
      window.print();
      return;
    }
    printWin.document.write(`
      <html>
        <head>
          <title>Greenspire Assessment Report - ${activeReport.cropIdentified}</title>
          <style>
            body { font-family: Inter, Arial, sans-serif; color: #123D2A; padding: 32px; line-height: 1.5; }
            h1 { margin-bottom: 4px; color: #123D2A; }
            h2 { border-bottom: 2px solid #70C66B; padding-bottom: 4px; margin-top: 22px; font-size: 16px; }
            .meta { color: #1B5E3B; font-size: 13px; margin-bottom: 18px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
            .box { background: #F1F8F0; padding: 12px; border-radius: 8px; border: 1px solid #B7E4A8; }
            table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
            th, td { border: 1px solid #B7E4A8; padding: 8px; text-align: left; }
            th { background: #123D2A; color: #FFFFFF; }
          </style>
        </head>
        <body>
          <h1>Greenspire AI Crop Assessment Report</h1>
          <div class="meta">Farm: ${activeReport.farmName} (${activeReport.location}) · Stage: ${activeReport.growthStage} · Soil: ${activeReport.soilType} · Generated: ${activeReport.createdAt}</div>
          <div class="grid">
            <div class="box"><strong>Crop:</strong> ${activeReport.cropIdentified}<br/><strong>Status:</strong> ${activeReport.overallHealthStatus}<br/><strong>Classification:</strong> ${activeReport.diseaseClassification} (${activeReport.confidence}% confidence)</div>
            <div class="box"><strong>Pest Damage:</strong> ${activeReport.pestDamage}<br/><strong>Nutrient Signal:</strong> ${activeReport.nutrientDeficiency}<br/><strong>Environmental Stress:</strong> ${activeReport.environmentalStress}</div>
          </div>
          <h2>Disease Analysis &amp; Scientific Explanation</h2>
          <p>${activeReport.scientificExplanation}</p>
          <h2>Water &amp; Irrigation Management</h2>
          <p><strong>Target:</strong> ${activeReport.estimatedWaterMmDay} mm/day · <strong>Timing:</strong> ${activeReport.recommendedIrrigationTiming}</p>
          <p>${activeReport.growthStageWaterGuidance} ${activeReport.rainfallAdjustment}</p>
          <h2>Soil &amp; Nutrient Management</h2>
          <p>${activeReport.soilPhConsiderations}</p>
          <ul>${activeReport.nutrientManagement.map((n) => `<li>${n}</li>`).join('')}</ul>
          <h2>7-Day Farming Action Plan</h2>
          <table>
            <thead><tr><th>Day</th><th>Activity</th><th>Monitoring</th><th>Irrigation Review</th></tr></thead>
            <tbody>
              ${activeReport.sevenDayPlan.map((d) => `<tr><td>${d.day}</td><td>${d.activity}</td><td>${d.monitoring}</td><td>${d.irrigationReview}</td></tr>`).join('')}
            </tbody>
          </table>
          <script>window.onload = function() { window.print(); };</script>
        </body>
      </html>
    `);
    printWin.document.close();
  };

  const handleBroadcastAlert = () => {
    if (!activeReport || activeReport.severity === 'healthy' || alertPublished) return;

    onPublishAlert({
      id: `alt-${Date.now()}`,
      title: `${activeReport.diseaseClassification} Reported Near ${activeReport.location.split(',')[0]}`,
      disease: `${activeReport.diseaseClassification} (${activeReport.pathogen})`,
      crop: activeReport.cropIdentified,
      region: activeReport.farmName,
      distanceKm: 0.8,
      severity: activeReport.severity,
      reportedBy: `${farmer.name} · ${farmer.farmName}`,
      reportedAt: 'Just now',
      affectedAcres: selectedFarm?.acreage ?? 12,
      advice: activeReport.immediateActions[0] ?? 'Inspect adjacent rows and limit leaf wetness.',
      coordinates: { x: 54, y: 42 },
      verified: true,
    });
    setAlertPublished(true);
  };

  const compareReport =
    reportsHistory.find((r) => r.id === compareReportId) ?? reportsHistory[1] ?? null;

  const severityStyles = (severity: ComprehensiveReport['severity']) => {
    switch (severity) {
      case 'high':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/35';
      case 'moderate':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/35';
      case 'low':
        return 'bg-lime-500/20 text-lime-300 border-lime-500/35';
      default:
        return 'bg-[#70C66B]/20 text-[#B7E4A8] border-[#70C66B]/40';
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4.5rem)] bg-[#111916] text-[#E8E5DA] py-8 sm:py-10 overflow-hidden">
      {/* High-Clarity Disease Detection Background Image */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <img
          src="/images/detection-bg.jpg"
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
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-[#70C66B]/25">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-[#B7E4A8] text-xs font-bold">
              <Microscope className="w-4 h-4 text-[#70C66B]" />
              <span>{t.detection.studioBadge}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {t.detection.studioTitle}
            </h1>
            <p className="text-sm text-[#9AB3A1] leading-relaxed">
              {t.detection.studioSub}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setShowHistoryCompare((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-pill text-[#B7E4A8] text-xs sm:text-sm font-semibold hover:bg-white/10 cursor-pointer"
            >
              <History className="w-4 h-4 text-[#70C66B]" />
              {t.detection.historyCompareBtn} ({reportsHistory.length})
            </button>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="px-4 py-2.5 rounded-full glass-pill text-white text-xs sm:text-sm font-semibold hover:bg-white/10 cursor-pointer"
            >
              {t.nav.dashboard}
            </button>
          </div>
        </div>

        {/* Assessment History & Comparison Drawer */}
        {showHistoryCompare && (
          <div className="glass-card rounded-3xl p-6 space-y-5 border-[#70C66B]/30">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                <ArrowLeftRight className="w-5 h-5 text-[#70C66B]" />
                Assessment History &amp; Side-by-Side Comparison
              </h2>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#9AB3A1]">Compare active report against:</span>
                <select
                  value={compareReportId}
                  onChange={(e) => setCompareReportId(e.target.value)}
                  className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-white text-xs"
                >
                  {reportsHistory.map((r) => (
                    <option key={r.id} value={r.id} className="bg-[#07140C]">
                      {r.cropIdentified} · {r.diseaseClassification} ({r.createdAt})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {activeReport && compareReport ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Current Assessment', rep: activeReport },
                  { label: 'Previous / Baseline Assessment', rep: compareReport },
                ].map((col) => (
                  <div
                    key={col.label}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-[#70C66B]">
                        {col.label}
                      </span>
                      <span className="text-xs text-[#9AB3A1]">{col.rep.createdAt}</span>
                    </div>
                    <p className="font-display font-bold text-base text-white">
                      {col.rep.cropIdentified} · {col.rep.diseaseClassification}
                    </p>
                    <p className="text-xs text-[#B7E4A8]">
                      Status: {col.rep.overallHealthStatus} · Severity: {col.rep.severity} ·
                      Confidence: {col.rep.confidence}%
                    </p>
                    <p className="text-xs text-[#9AB3A1]">
                      Stage: {col.rep.growthStage} · Water: {col.rep.estimatedWaterMmDay} mm/day
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[#9AB3A1]">
                Run or select at least two assessments to compare progression over time.
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT COLUMN: Multi-Image Upload + Full Farm/Soil/Stage Context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-6 space-y-5 border-[#70C66B]/30">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  {t.detection.step1Title}
                </h2>
                <span className="text-xs font-semibold text-[#B7E4A8] bg-white/[0.06] px-2.5 py-1 rounded-full border border-white/10">
                  Multi-Image · JPG/PNG/WEBP
                </span>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-rose-500/15 border border-rose-500/35 p-3.5 flex items-start gap-2.5 text-xs text-rose-200">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files?.length) loadFiles(e.target.files);
                }}
              />

              {photos.length === 0 ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    if (e.dataTransfer.files?.length) loadFiles(e.dataTransfer.files);
                  }}
                  onClick={() => {
                    replaceIdxRef.current = null;
                    fileInputRef.current?.click();
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      replaceIdxRef.current = null;
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`rounded-3xl border-2 border-dashed p-9 min-h-[240px] flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                    isDragging
                      ? 'border-[#70C66B] bg-[#70C66B]/15 scale-[1.01]'
                      : 'border-[#70C66B]/45 bg-gradient-to-b from-[#123D2A]/45 to-white/[0.02] hover:border-[#70C66B]'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto rounded-3xl bg-[#70C66B] text-[#050E08] flex items-center justify-center shadow-[0_0_30px_rgba(112,198,107,0.45)] mb-4">
                    <UploadCloud className="w-8 h-8" />
                  </div>
                  <p className="font-display font-bold text-lg text-white">
                    {t.detection.dropTitle}
                  </p>
                  <p className="text-xs text-[#9AB3A1] mt-1 max-w-xs">
                    {t.detection.dropSub}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#70C66B] text-[#050E08] text-sm font-bold hover:bg-[#86d681] shadow-[0_0_24px_rgba(112,198,107,0.35)]">
                    <Camera className="w-4 h-4" />
                    {t.detection.browseBtn}
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative rounded-2xl overflow-hidden bg-[#050E08] border border-white/15">
                    <img
                      src={photos[0].url}
                      alt="Primary crop upload preview"
                      className="w-full h-56 object-cover"
                    />
                    {isAnalyzing && (
                      <div className="absolute inset-0 bg-[#050E08]/65 backdrop-blur-[1px]">
                        <div className="absolute inset-x-0 h-1 bg-[#70C66B] shadow-[0_0_16px_#70C66B] animate-scan-beam" />
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 text-center">
                          <Loader2 className="w-9 h-9 text-[#70C66B] animate-spin mb-2" />
                          <p className="font-display font-bold text-sm">{analysisStep}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Multi-Image Thumbnail Strip with Replace & Remove */}
                  <div className="grid grid-cols-4 gap-2">
                    {photos.map((photo, idx) => (
                      <div
                        key={photo.id}
                        className="relative rounded-xl overflow-hidden border border-white/15 group"
                      >
                        <img
                          src={photo.url}
                          alt={photo.name}
                          className="w-full h-16 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              replaceIdxRef.current = idx;
                              fileInputRef.current?.click();
                            }}
                            title="Replace photo"
                            className="p-1 rounded-full bg-white/20 text-white hover:bg-[#70C66B] hover:text-[#050E08] cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemovePhoto(photo.id)}
                            title="Remove photo"
                            className="p-1 rounded-full bg-rose-500/80 text-white hover:bg-rose-500 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {photos.length < 4 && (
                      <button
                        type="button"
                        onClick={() => {
                          replaceIdxRef.current = null;
                          fileInputRef.current?.click();
                        }}
                        className="h-16 rounded-xl border border-dashed border-[#70C66B]/45 flex flex-col items-center justify-center text-[10px] font-semibold text-[#B7E4A8] hover:bg-white/[0.04] cursor-pointer"
                      >
                        <Plus className="w-4 h-4 text-[#70C66B]" />
                        {t.detection.addPhotoBtn}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Quick Sample Presets */}
              <div className="pt-2 border-t border-white/10 space-y-2.5">
                <p className="text-xs font-bold text-[#B7E4A8] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#70C66B]" />
                  {t.detection.sampleHint}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {SAMPLE_CROP_PRESETS.map((preset) => {
                    const selected = activePreset?.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className={`rounded-xl p-1.5 border text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-[#70C66B] bg-[#70C66B]/15 ring-2 ring-[#70C66B]/40'
                            : 'border-white/10 bg-white/[0.03] hover:border-[#70C66B]/50'
                        }`}
                      >
                        <img
                          src={preset.imageUrl}
                          alt={preset.label}
                          className="w-full h-14 object-cover rounded-lg"
                        />
                        <p className="text-[11px] font-bold text-white mt-1.5 leading-tight line-clamp-2">
                          {preset.crop}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Full Context Form */}
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-white">
                {t.detection.step2Title}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                    {t.detection.farmPlotLabel}
                  </label>
                  <select
                    value={selectedFarmId}
                    onChange={(e) => handleFarmChange(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  >
                    {plots.map((p) => (
                      <option key={p.id} value={p.id} className="bg-[#07140C]">
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                    {t.detection.cropTypeLabel}
                  </label>
                  <select
                    value={selectedCrop}
                    onChange={(e) => setSelectedCrop(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                  >
                    <option value="Auto-detect" className="bg-[#07140C]">Auto-detect (AI)</option>
                    <option value="Rice" className="bg-[#07140C]">Rice (Paddy)</option>
                    <option value="Tomato" className="bg-[#07140C]">Tomato</option>
                    <option value="Cotton" className="bg-[#07140C]">Cotton</option>
                    <option value="Sugarcane" className="bg-[#07140C]">Sugarcane</option>
                    <option value="Winter Wheat" className="bg-[#07140C]">Wheat</option>
                    <option value="Banana" className="bg-[#07140C]">Banana</option>
                    <option value="Sweet Corn" className="bg-[#07140C]">Sweet Corn</option>
                    <option value="Bell Pepper" className="bg-[#07140C]">Bell Pepper</option>
                    <option value="Potato" className="bg-[#07140C]">Potato</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                  {t.detection.farmLocLabel}
                </label>
                <input
                  type="text"
                  value={farmLocation}
                  onChange={(e) => setFarmLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-[11px] font-semibold text-[#B7E4A8] mb-1">
                    {t.detection.growthStageLabel}
                  </label>
                  <select
                    value={growthStage}
                    onChange={(e) => setGrowthStage(e.target.value as GrowthStage)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                  >
                    {(['Germination', 'Vegetative', 'Flowering', 'Fruiting', 'Harvesting'] as const).map(
                      (s) => (
                        <option key={s} value={s} className="bg-[#07140C]">
                          {s}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#B7E4A8] mb-1">
                    {t.detection.soilTypeLabel}
                  </label>
                  <select
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value as SoilType)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                  >
                    {(['Loamy', 'Clay Loam', 'Sandy Loam', 'Silt Loam'] as const).map((s) => (
                      <option key={s} value={s} className="bg-[#07140C]">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#B7E4A8] mb-1">
                    {t.detection.irrigationLabel}
                  </label>
                  <select
                    value={irrigationType}
                    onChange={(e) => setIrrigationType(e.target.value as IrrigationType)}
                    className="w-full px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
                  >
                    {(['Drip', 'Sprinkler', 'Furrow', 'Rainfed'] as const).map((s) => (
                      <option key={s} value={s} className="bg-[#07140C]">
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-white mb-1">
                    <span>Humidity</span>
                    <span className="text-[#70C66B]">{humidityPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={95}
                    value={humidityPct}
                    onChange={(e) => setHumidityPct(Number(e.target.value))}
                    className="w-full accent-[#70C66B]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-white mb-1">
                    <span>Soil pH</span>
                    <span className="text-[#70C66B]">{soilPh.toFixed(1)}</span>
                  </div>
                  <input
                    type="range"
                    min={4.5}
                    max={8.0}
                    step={0.1}
                    value={soilPh}
                    onChange={(e) => setSoilPh(Number(e.target.value))}
                    className="w-full accent-[#70C66B]"
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={photos.length === 0 || isAnalyzing}
                onClick={handleRunAnalysis}
                className={`w-full py-4 px-5 rounded-full font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  photos.length === 0 || isAnalyzing
                    ? 'bg-white/10 text-white/40 cursor-not-allowed'
                    : 'bg-[#70C66B] text-[#050E08] hover:bg-[#86d681] shadow-[0_0_28px_rgba(112,198,107,0.35)]'
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {t.detection.analyzingBtn}
                  </>
                ) : (
                  <>
                    <ScanLine className="w-5 h-5" />
                    {t.detection.analyzeBtn}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Comprehensive 6-Section AI Crop Assessment Report */}
          <div className="lg:col-span-7">
            {isAnalyzing ? (
              <div className="glass-card rounded-3xl p-10 sm:p-14 text-center space-y-5">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#70C66B] text-[#050E08] flex items-center justify-center shadow-[0_0_30px_rgba(112,198,107,0.45)]">
                  <Loader2 className="w-8 h-8 animate-spin" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold text-white">
                    Generating Comprehensive Assessment Report
                  </h2>
                  <p className="text-sm font-medium text-[#70C66B]">{analysisStep}</p>
                </div>
                <div className="max-w-md mx-auto h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-2/3 bg-leaf-gradient rounded-full animate-pulse" />
                </div>
              </div>
            ) : activeReport ? (
              <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
                {/* Report Header & Management Actions */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/10">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border capitalize ${severityStyles(
                          activeReport.severity
                        )}`}
                      >
                        {activeReport.overallHealthStatus} · {activeReport.severity}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/[0.06] text-[#B7E4A8] border border-white/15">
                        {activeReport.cropIdentified} · {activeReport.growthStage}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {activeReport.diseaseClassification}
                    </h2>
                    <p className="text-xs text-[#9AB3A1]">
                      {activeReport.farmName} ({activeReport.location}) · Soil: {activeReport.soilType} ·{' '}
                      {activeReport.irrigationType}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.05] border border-[#70C66B]/30 px-4 py-3 text-center shrink-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#B7E4A8]">
                      AI Confidence
                    </p>
                    <p className="font-display text-2xl font-bold text-[#70C66B]">
                      {activeReport.confidence}%
                    </p>
                  </div>
                </div>

                {/* Report Management Toolbar */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPdfReport}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    {t.detection.downloadPdf}
                  </button>
                  <button
                    type="button"
                    onClick={() => onForwardToExpert(activeReport)}
                    disabled={activeReport.forwardedToExpert}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                      activeReport.forwardedToExpert
                        ? 'bg-[#70C66B]/20 text-[#B7E4A8] border border-[#70C66B]/40'
                        : 'glass-pill text-white hover:bg-white/10'
                    }`}
                  >
                    <Send className="w-3.5 h-3.5 text-[#70C66B]" />
                    {activeReport.forwardedToExpert
                      ? t.detection.forwardedExpert
                      : t.detection.forwardExpert}
                  </button>
                  {activeReport.severity !== 'healthy' && (
                    <button
                      type="button"
                      onClick={handleBroadcastAlert}
                      disabled={alertPublished}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-pill text-[#B7E4A8] text-xs font-bold hover:bg-white/10 cursor-pointer"
                    >
                      <BellRing className="w-3.5 h-3.5 text-[#70C66B]" />
                      {alertPublished ? t.detection.alertShared : t.detection.publishAlert}
                    </button>
                  )}
                  <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-[#70C66B] font-semibold">
                    <BookmarkCheck className="w-3.5 h-3.5" />
                    {t.detection.savedBadge}
                  </span>
                </div>

                {/* 6-Section Navigation Tabs */}
                <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
                  {[
                    { id: 'overview' as const, label: t.detection.tabs.overview },
                    { id: 'disease' as const, label: t.detection.tabs.disease },
                    { id: 'water' as const, label: t.detection.tabs.water },
                    { id: 'soil' as const, label: t.detection.tabs.soil },
                    { id: 'prevention' as const, label: t.detection.tabs.prevention },
                    { id: 'plan7' as const, label: t.detection.tabs.plan7 },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setReportTab(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        reportTab === tab.id
                          ? 'bg-[#70C66B] text-[#050E08]'
                          : 'bg-white/[0.04] text-white/75 hover:bg-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* SECTION 1: Health Overview */}
                {reportTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                        <p className="text-[11px] text-[#9AB3A1]">Pest Damage Detection</p>
                        <p className="text-xs font-semibold text-white mt-1">
                          {activeReport.pestDamage}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                        <p className="text-[11px] text-[#9AB3A1]">Nutrient Deficiency Signal</p>
                        <p className="text-xs font-semibold text-white mt-1">
                          {activeReport.nutrientDeficiency}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                        <p className="text-[11px] text-[#9AB3A1]">Environmental Stress</p>
                        <p className="text-xs font-semibold text-white mt-1">
                          {activeReport.environmentalStress}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#70C66B]">
                        Detected Visual Symptoms
                      </h3>
                      <ul className="space-y-2">
                        {activeReport.detectedSymptoms.map((s) => (
                          <li key={s} className="flex items-start gap-2 text-sm text-white/90">
                            <Sprout className="w-4 h-4 text-[#70C66B] shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* SECTION 2: Disease Analysis */}
                {reportTab === 'disease' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                      <h3 className="text-xs font-bold uppercase text-[#70C66B]">
                        Scientific Explanation ({activeReport.pathogen})
                      </h3>
                      <p className="text-sm text-white/90 leading-relaxed">
                        {activeReport.scientificExplanation}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                        <h4 className="text-xs font-bold text-[#B7E4A8]">Potential Causes</h4>
                        <ul className="space-y-1.5 text-xs text-[#9AB3A1]">
                          {activeReport.potentialCauses.map((c) => (
                            <li key={c}>• {c}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                        <h4 className="text-xs font-bold text-[#B7E4A8]">
                          Alternative Diagnoses
                        </h4>
                        <div className="space-y-2">
                          {activeReport.alternativeDiagnoses.map((alt) => (
                            <div key={alt.name} className="text-xs">
                              <span className="font-bold text-white">{alt.name}</span>{' '}
                              <span className="text-[#70C66B]">({alt.confidence}%)</span>
                              <p className="text-[#9AB3A1]">{alt.note}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 text-xs text-[#9AB3A1]">
                      <span className="font-bold text-white">Environmental Conditions: </span>
                      {activeReport.environmentalConditions}
                    </div>
                  </div>
                )}

                {/* SECTION 3: Water & Irrigation Management */}
                {reportTab === 'water' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-[#123D2A]/60 border border-[#70C66B]/30 p-4">
                        <p className="text-xs text-[#B7E4A8]">Estimated Water Requirement</p>
                        <p className="font-display text-3xl font-bold text-white mt-1">
                          {activeReport.estimatedWaterMmDay} mm/day
                        </p>
                        <p className="text-xs text-[#70C66B] mt-1">
                          {activeReport.recommendedIrrigationTiming}
                        </p>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5 text-xs">
                        <p className="font-bold text-[#B7E4A8]">Growth-Stage Guidance</p>
                        <p className="text-[#9AB3A1]">{activeReport.growthStageWaterGuidance}</p>
                        <p className="text-[#70C66B] pt-1">{activeReport.rainfallAdjustment}</p>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 text-xs">
                      <p className="font-bold text-white">
                        Soil Moisture &amp; Conservation Recommendations
                      </p>
                      <p className="text-[#9AB3A1]">{activeReport.soilMoistureNote}</p>
                      <ul className="space-y-1 text-[#B7E4A8] pt-1">
                        {activeReport.waterConservationTips.map((tip) => (
                          <li key={tip}>• {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* SECTION 4: Soil & Nutrient Management */}
                {reportTab === 'soil' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                      <h3 className="text-xs font-bold text-[#70C66B] flex items-center gap-1.5">
                        <FlaskConical className="w-4 h-4" />
                        Soil pH &amp; Texture Considerations
                      </h3>
                      <p className="text-sm text-white/90">{activeReport.soilPhConsiderations}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                        <h4 className="text-xs font-bold text-[#B7E4A8]">
                          Nutrient Management Plan
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#9AB3A1]">
                          {activeReport.nutrientManagement.map((n) => (
                            <li key={n}>• {n}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                        <h4 className="text-xs font-bold text-[#B7E4A8]">
                          Recommended Soil Tests
                        </h4>
                        <ul className="space-y-1.5 text-xs text-[#9AB3A1]">
                          {activeReport.recommendedSoilTests.map((test) => (
                            <li key={test}>• {test}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* SECTION 5: Disease Prevention & Management */}
                {reportTab === 'prevention' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                        <h4 className="text-xs font-bold text-[#70C66B]">Immediate Actions</h4>
                        <ul className="space-y-1.5 text-xs text-white/90">
                          {activeReport.immediateActions.map((a) => (
                            <li key={a}>• {a}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                        <h4 className="text-xs font-bold text-[#B7E4A8]">Preventive Measures</h4>
                        <ul className="space-y-1.5 text-xs text-[#9AB3A1]">
                          {activeReport.preventiveMeasures.map((m) => (
                            <li key={m}>• {m}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2 text-xs">
                      <p className="font-bold text-white">Management Approaches &amp; Expert Guidance</p>
                      <ul className="space-y-1 text-[#9AB3A1]">
                        {activeReport.managementApproaches.map((m) => (
                          <li key={m}>• {m}</li>
                        ))}
                      </ul>
                      <p className="text-[#B7E4A8] pt-1">
                        <strong>Monitoring:</strong> {activeReport.monitoringRecommendations}
                      </p>
                      <p className="text-[#70C66B]">
                        <strong>Expert Intervention:</strong> {activeReport.expertInterventions}
                      </p>
                    </div>
                  </div>
                )}

                {/* SECTION 6: Seven-Day Farming Action Plan */}
                {reportTab === 'plan7' && (
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#70C66B]">
                      <CalendarDays className="w-4 h-4" />
                      <span>7-Day Daily Farming Schedule &amp; Follow-up</span>
                    </div>
                    <div className="space-y-2">
                      {activeReport.sevenDayPlan.map((item) => (
                        <div
                          key={item.day}
                          className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-center text-xs"
                        >
                          <span className="sm:col-span-2 font-display font-bold text-[#70C66B]">
                            {item.day}
                          </span>
                          <span className="sm:col-span-5 text-white font-medium">
                            {item.activity}
                          </span>
                          <span className="sm:col-span-3 text-[#9AB3A1]">{item.monitoring}</span>
                          <span className="sm:col-span-2 text-[#B7E4A8] sm:text-right">
                            {item.irrigationReview}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="glass-card rounded-3xl p-10 text-center space-y-4">
                <Leaf className="w-10 h-10 text-[#70C66B] mx-auto" />
                <h2 className="font-display text-xl font-bold text-white">
                  {t.detection.readyTitle}
                </h2>
                <p className="text-sm text-[#9AB3A1]">
                  Upload crop photos on the left to generate a comprehensive assessment report.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
