import { useState } from 'react';
import { Bot } from 'lucide-react';
import { AIFarmingAssistant } from './components/AIFarmingAssistant';
import { AuthPage } from './components/AuthPage';
import { DiseaseDetectionPage } from './components/DiseaseDetectionPage';
import { ExpertVerificationPage } from './components/ExpertVerificationPage';
import { FarmerDashboard } from './components/FarmerDashboard';
import { FarmsAndCalendar } from './components/FarmsAndCalendar';
import { Footer } from './components/Footer';
import { GlobalNatureBackground } from './components/GlobalNatureBackground';
import { IntegratedFarmingPage } from './components/IntegratedFarmingPage';
import { LandingPage } from './components/LandingPage';
import { MarketAndSchemesPage } from './components/MarketAndSchemesPage';
import { Navbar } from './components/Navbar';
import { OperationsIoTAnalytics } from './components/OperationsIoTAnalytics';
import { PredictionsAndTreatmentHub } from './components/PredictionsAndTreatmentHub';
import { ResearchCentrePage } from './components/ResearchCentrePage';
import { SatelliteDroneAndForum } from './components/SatelliteDroneAndForum';
import { SoilIrrigationWeather } from './components/SoilIrrigationWeather';
import { SurveillanceAndReporting } from './components/SurveillanceAndReporting';
import {
  DEFAULT_FARMER,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_ALERTS,
  INITIAL_DETECTIONS,
  INITIAL_EXPERT_SUBMISSIONS,
  INITIAL_FARMS,
  INITIAL_IOT_SENSORS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS_HISTORY,
  INITIAL_SOIL,
  INITIAL_WEATHER,
} from './data/mockData';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import {
  ActivityLogEntry,
  CommunityAlert,
  ComprehensiveReport,
  DiseaseDetectionRecord,
  FarmRecord,
  FarmerActivityItem,
  FarmerProfile,
  FarmerReportSubmission,
  GrowthStage,
  IoTSensorNode,
  NotificationItem,
  PageRoute,
  SystemEvaluationResult,
} from './types';

function GreenspireAppShell() {
  const { t } = useLanguage();
  const [route, setRoute] = useState<PageRoute>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [farmer, setFarmer] = useState<FarmerProfile>(DEFAULT_FARMER);
  const [farms, setFarms] = useState<FarmRecord[]>(INITIAL_FARMS);
  const [detections, setDetections] = useState<DiseaseDetectionRecord[]>(INITIAL_DETECTIONS);
  const [reportsHistory, setReportsHistory] =
    useState<ComprehensiveReport[]>(INITIAL_REPORTS_HISTORY);
  const [alerts, setAlerts] = useState<CommunityAlert[]>(INITIAL_ALERTS);
  const [submissions, setSubmissions] = useState<FarmerReportSubmission[]>(
    INITIAL_EXPERT_SUBMISSIONS
  );
  const [activityLogs, setActivityLogs] = useState<ActivityLogEntry[]>(INITIAL_ACTIVITY_LOGS);
  const [sensors, setSensors] = useState<IoTSensorNode[]>(INITIAL_IOT_SENSORS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [pendingUploadFile, setPendingUploadFile] = useState<File | null>(null);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [integratedActivities, setIntegratedActivities] = useState<FarmerActivityItem[]>(() =>
    INITIAL_FARMS.map((f) => ({
      id: `act-${f.id}`,
      category: 'Crop cultivation',
      speciesOrCrop: f.cropType,
      scaleLabel: `${f.acreage} acres`,
      seasonOrCycle: `${f.growthStage} (${f.irrigationType})`,
      infrastructure: f.irrigationType === 'Drip' ? 'drip_irrigation' : 'bunded_field',
      byproducts: `${f.cropType} residue`,
    }))
  );
  const [integratedEvaluations, setIntegratedEvaluations] =
    useState<SystemEvaluationResult[] | null>(null);

  const handleNavigate = (target: PageRoute, sectionId?: string) => {
    setRoute(target);

    if (target === 'landing' && sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleQuickUploadFromHero = (file: File) => {
    setPendingUploadFile(file);
    setRoute('detection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (profile: FarmerProfile) => {
    setFarmer(profile);
    setIsAuthenticated(true);
    setRoute('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setRoute('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogDetection = (record: DiseaseDetectionRecord) => {
    setDetections((prev) => [record, ...prev]);
    setNotifications((prev) => [
      {
        id: `not-${Date.now()}`,
        title: `AI Scan Logged · ${record.crop}`,
        message: `${record.diseaseName} (${record.confidence}% confidence) recorded for ${record.plotName}.`,
        time: 'Just now',
        farmName: record.plotName,
        type: 'ai',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleSaveReport = (report: ComprehensiveReport) => {
    setReportsHistory((prev) => [report, ...prev]);
  };

  const handleForwardToExpert = (report: ComprehensiveReport) => {
    setReportsHistory((prev) =>
      prev.map((r) => (r.id === report.id ? { ...r, forwardedToExpert: true } : r))
    );
    setSubmissions((prev) => [
      {
        id: `sub-${Date.now()}`,
        farmName: report.farmName,
        location: report.location,
        cropType: report.cropIdentified,
        symptoms: report.detectedSymptoms,
        observations: `Forwarded AI Assessment Report (${report.growthStage}, ${report.soilType} soil).`,
        imageUrl: report.imageUrls[0] ?? '/images/sample-tomato-blight.jpg',
        aiPrediction: `${report.diseaseClassification} (${report.pathogen})`,
        aiConfidence: report.confidence,
        environmentalSummary: report.environmentalConditions,
        submittedAt: 'Just now',
        status: 'Pending Verification',
      },
      ...prev,
    ]);
    setNotifications((prev) => [
      {
        id: `not-exp-${Date.now()}`,
        title: 'Report Forwarded to Expert Queue',
        message: `${report.cropIdentified} assessment queued for agronomist verification.`,
        time: 'Just now',
        farmName: report.farmName,
        type: 'expert',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleVerifySubmission = (
    id: string,
    payload: {
      status: 'Verified by Expert' | 'Diagnosis Corrected';
      expertName: string;
      expertNotes: string;
      correctedDiagnosis?: string;
      expertRecommendations: string;
    }
  ) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              status: payload.status,
              expertName: payload.expertName,
              expertNotes: payload.expertNotes,
              correctedDiagnosis: payload.correctedDiagnosis,
              expertRecommendations: payload.expertRecommendations,
              verifiedAt: 'Just now',
            }
          : s
      )
    );
    setNotifications((prev) => [
      {
        id: `not-ver-${Date.now()}`,
        title: `Expert Update · ${payload.status}`,
        message: `${payload.expertName} reviewed your crop report.`,
        time: 'Just now',
        type: 'expert',
        read: false,
      },
      ...prev,
    ]);
  };

  const handlePublishAlert = (newAlert: CommunityAlert) => {
    setAlerts((prev) => [newAlert, ...prev]);
    setNotifications((prev) => [
      {
        id: `not-alt-${Date.now()}`,
        title: 'Community Alert Broadcasted',
        message: `Shared ${newAlert.disease} advisory with growers within 20 km.`,
        time: 'Just now',
        type: 'alert',
        read: false,
      },
      ...prev,
    ]);
  };

  const handleAddFarm = (farm: FarmRecord) => {
    setFarms((prev) => [...prev, farm]);
  };

  const handleUpdateStage = (farmId: string, stage: GrowthStage) => {
    setFarms((prev) =>
      prev.map((f) => (f.id === farmId ? { ...f, growthStage: stage } : f))
    );
  };

  const handleAddActivity = (entry: ActivityLogEntry) => {
    setActivityLogs((prev) => [entry, ...prev]);
  };

  const handleSimulateSensorTick = () => {
    setSensors((prev) =>
      prev.map((node) => {
        const delta = Math.round((Math.random() - 0.45) * 4);
        const nextMoisture = Math.min(85, Math.max(26, node.soilMoisturePct + delta));
        return {
          ...node,
          soilMoisturePct: nextMoisture,
          status: nextMoisture < 35 ? 'Abnormal Reading' : 'Online',
          lastSync: 'Just now',
        };
      })
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative min-h-screen flex flex-col bg-[#111916] text-[#E8E5DA]">
      <GlobalNatureBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        isAuthenticated={isAuthenticated}
        farmer={farmer}
        unreadCount={unreadCount}
        onLogout={handleLogout}
      />

      <div className="flex-1">
        {route === 'landing' && (
          <LandingPage
            onNavigate={handleNavigate}
            isAuthenticated={isAuthenticated}
            onQuickUploadFile={handleQuickUploadFromHero}
          />
        )}

        {route === 'auth' && <AuthPage onLogin={handleLogin} />}

        {route === 'dashboard' && (
          <FarmerDashboard
            farmer={farmer}
            plots={farms}
            detections={detections}
            weather={INITIAL_WEATHER}
            soil={INITIAL_SOIL}
            alerts={alerts}
            notifications={notifications}
            onMarkAllRead={handleMarkAllRead}
            onNavigate={handleNavigate}
            integratedActivitiesCount={integratedActivities.length}
            integratedEvaluations={integratedEvaluations}
          />
        )}

        {route === 'detection' && (
          <DiseaseDetectionPage
            farmer={farmer}
            plots={farms}
            reportsHistory={reportsHistory}
            initialFile={pendingUploadFile}
            onClearInitialFile={() => setPendingUploadFile(null)}
            onLogDetection={handleLogDetection}
            onSaveReport={handleSaveReport}
            onForwardToExpert={handleForwardToExpert}
            onPublishAlert={handlePublishAlert}
            onNavigate={handleNavigate}
          />
        )}

        {route === 'predictions' && (
          <PredictionsAndTreatmentHub
            farms={farms}
            alerts={alerts}
            soil={INITIAL_SOIL}
            weather={INITIAL_WEATHER}
          />
        )}

        {route === 'assistant' && (
          <AIFarmingAssistant
            embedded
            farmer={farmer}
            farms={farms}
            evaluations={integratedEvaluations}
            onNavigate={handleNavigate}
          />
        )}

        {(route === 'satellite-drone' || route === 'community-forum') && (
          <SatelliteDroneAndForum farmer={farmer} onNavigate={handleNavigate} />
        )}

        {route === 'market-finance' && <MarketAndSchemesPage />}

        {route === 'farms' && (
          <FarmsAndCalendar
            farms={farms}
            activityLogs={activityLogs}
            onAddFarm={handleAddFarm}
            onUpdateStage={handleUpdateStage}
          />
        )}

        {(route === 'irrigation-soil' || route === 'weather') && (
          <SoilIrrigationWeather
            farms={farms}
            soil={INITIAL_SOIL}
            weather={INITIAL_WEATHER}
            defaultTab={route === 'weather' ? 'weather' : 'irrigation-soil'}
          />
        )}

        {(route === 'surveillance' || route === 'alerts') && (
          <SurveillanceAndReporting
            alerts={alerts}
            farms={farms}
            farmer={farmer}
            submissions={submissions}
            onAddAlert={handlePublishAlert}
            onSubmitReport={(sub) => setSubmissions((prev) => [sub, ...prev])}
          />
        )}

        {route === 'research' && <ResearchCentrePage />}
        {route === 'integrated-farming' && (
          <IntegratedFarmingPage
            farmer={farmer}
            farms={farms}
            activities={integratedActivities}
            onActivitiesChange={setIntegratedActivities}
            evaluationResults={integratedEvaluations}
            onEvaluationResultsChange={setIntegratedEvaluations}
          />
        )}

        {route === 'expert' && (
          <ExpertVerificationPage
            submissions={submissions}
            onVerifySubmission={handleVerifySubmission}
          />
        )}

        {route === 'operations' && (
          <OperationsIoTAnalytics
            farms={farms}
            activityLogs={activityLogs}
            sensors={sensors}
            reportsHistory={reportsHistory}
            onAddActivity={handleAddActivity}
            onSimulateSensorTick={handleSimulateSensorTick}
          />
        )}
      </div>

      {/* Global Floating AI Voice & Text Assistant Launcher */}
      {route !== 'assistant' && (
        <div className="fixed bottom-5 right-5 z-40">
          {assistantOpen ? (
            <AIFarmingAssistant
              embedded={false}
              onClose={() => setAssistantOpen(false)}
            />
          ) : (
            <button
              type="button"
              onClick={() => setAssistantOpen(true)}
              className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-xs sm:text-sm shadow-[0_0_30px_rgba(112,198,107,0.5)] hover:bg-[#86d681] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Bot className="w-5 h-5" />
              <span>{t.nav.floatingAssistant}</span>
            </button>
          )}
        </div>
      )}

      <Footer onNavigate={handleNavigate} />
      </div>
    </div>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <GreenspireAppShell />
    </LanguageProvider>
  );
}

export default App;
