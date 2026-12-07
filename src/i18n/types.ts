export type LanguageCode = 'en' | 'hi' | 'ta' | 'te' | 'mr' | 'es' | 'fr';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', nativeLabel: 'English' },
  { code: 'hi', name: 'Hindi', nativeLabel: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeLabel: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeLabel: 'తెలుగు' },
  { code: 'mr', name: 'Marathi', nativeLabel: 'मराठी' },
  { code: 'es', name: 'Spanish', nativeLabel: 'Español' },
  { code: 'fr', name: 'French', nativeLabel: 'Français' },
];

export interface TranslationDict {
  nav: {
    home: string;
    about: string;
    features: string;
    detection: string;
    predictions: string;
    assistant: string;
    heatmap: string;
    markets: string;
    alerts: string;
    research: string;
    expert: string;
    integratedFarming: string;
    login: string;
    getStarted: string;
    dashboard: string;
    signOut: string;
    language: string;
    floatingAssistant: string;
  };
  hero: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
    subtitle: string;
    uploadBigTitle: string;
    uploadBigSub: string;
    uploadBigCta: string;
    sampleDemoBtn: string;
    explorePlatform: string;
    farmerDashboard: string;
    statAccuracy: string;
    statCrops: string;
    statFarmers: string;
    hudGrowersActive: string;
    hudLeafLabel: string;
    hudLeafDesc: string;
    hudInsightTitle: string;
    hudDemoIndex: string;
    hudVitality: string;
    hudInsightNote: string;
  };
  commandDeck: {
    liveBadge: string;
    signatureText: string;
    openFullDash: string;
    cards: Array<{
      tag: string;
      headline: string;
      advice: string;
      cta: string;
    }>;
    allCapsTitle: string;
    allCapsSub: string;
    modules: Array<{
      title: string;
      desc: string;
    }>;
  };
  landing: {
    aboutTag: string;
    aboutSideNote: string;
    aboutHeadingWhite: string;
    aboutHeadingMuted: string;
    aboutBannerTag: string;
    bento1TitleWhite: string;
    bento1TitleMuted: string;
    bento1On: string;
    bento1Off: string;
    bento2Title: string;
    bento2Tags: string[];
    bento3Label: string;
    bento3Badge: string;
    featuresTag: string;
    featuresTitle: string;
    feat1Title: string;
    feat1Desc: string;
    feat2Title: string;
    feat2Desc: string;
    feat3Title: string;
    feat3Desc: string;
    feat4Title: string;
    feat4Desc: string;
    howTag: string;
    howTitle1: string;
    howTitleHighlight: string;
    howDesc: string;
    steps: Array<{ title: string; desc: string }>;
    accEra: string;
    accSubEra: string;
    accHeading: string;
    accSub: string;
    accordion: Array<{
      category: string;
      title: string;
      metricLabel: string;
      desc: string;
      cta: string;
    }>;
    faqTag: string;
    faqTitle: string;
    faqSub: string;
    faqs: Array<{ q: string; a: string }>;
  };
  footer: {
    tagline: string;
    badge: string;
    platformHeading: string;
    networkHeading: string;
    networkRegion: string;
    copyright: string;
    demoNote: string;
  };
  dashboard: {
    workspaceLabel: string;
    overviewNav: string;
    activeCropsLabel: string;
    liveTelemetry: string;
    locationSub: string;
    managedAcreage: string;
    climateZone: string;
    acres: string;
    welcomeBack: string;
    syncSensors: string;
    syncing: string;
    newAiScan: string;
    alertsBtn: string;
    kpiTotal: string;
    kpiTotalSub: string;
    kpiHealthy: string;
    kpiInfected: string;
    kpiInfectedSub: string;
    kpiAlerts: string;
    kpiAlertsSub: string;
    cropHealthTitle: string;
    cropHealthSub: string;
    weeklyIndexLabel: string;
    weatherTitle: string;
    fungalRiskLabel: string;
    forecastTitle: string;
    humidityLabel: string;
    windLabel: string;
    rainRiskLabel: string;
    soilTitle: string;
    soilSub: string;
    soilMoistureLabel: string;
    organicMatterLabel: string;
    agronomyInsight: string;
    outbreakMapTitle: string;
    outbreakMapSub: string;
    fullAlertFeed: string;
    recentDetectionsTitle: string;
    recentDetectionsSub: string;
    uploadBtn: string;
    notificationsTitle: string;
    unreadLabel: string;
    markAllRead: string;
    sidebarItems: {
      detection: string;
      predictions: string;
      assistant: string;
      satellite: string;
      farms: string;
      irrigation: string;
      weather: string;
      surveillance: string;
      markets: string;
      research: string;
      expert: string;
      operations: string;
    };
  };
  detection: {
    studioBadge: string;
    studioTitle: string;
    studioSub: string;
    historyCompareBtn: string;
    step1Title: string;
    dropTitle: string;
    dropSub: string;
    browseBtn: string;
    addPhotoBtn: string;
    sampleHint: string;
    step2Title: string;
    farmPlotLabel: string;
    cropTypeLabel: string;
    farmLocLabel: string;
    growthStageLabel: string;
    soilTypeLabel: string;
    irrigationLabel: string;
    analyzeBtn: string;
    analyzingBtn: string;
    readyTitle: string;
    readySub: string;
    downloadPdf: string;
    forwardExpert: string;
    forwardedExpert: string;
    publishAlert: string;
    alertShared: string;
    savedBadge: string;
    tabs: {
      overview: string;
      disease: string;
      water: string;
      soil: string;
      prevention: string;
      plan7: string;
    };
    uploadNewBtn: string;
  };
  predictions: {
    signatureBadge: string;
    title: string;
    subtitle: string;
    probLabel: string;
    outbreakTitle: string;
    yieldTitle: string;
    rotationPrefix: string;
    treatmentTitle: string;
    compareBtn: string;
    sustainabilityTitle: string;
  };
  assistant: {
    title: string;
    badge: string;
    subtitle: string;
    welcomeMessage: string;
    placeholder: string;
    listenBtn: string;
    prompts: string[];
  };
  satellite: {
    weatherAlertTitle: string;
    weatherAlertBody: string;
    consultBtn: string;
    ndviTitle: string;
    ndviSub: string;
    droneTitle: string;
    droneUploadBtn: string;
    forumFormTitle: string;
    forumSubmitBtn: string;
    forumTitle: string;
    helpfulBtn: string;
  };
  markets: {
    badge: string;
    title: string;
    subtitle: string;
    mandiTitle: string;
    profitTitle: string;
    fertilizerTitle: string;
    schemesTitle: string;
  };
  alerts: {
    badge: string;
    title: string;
    subtitle: string;
    surveillanceTab: string;
    reportingTab: string;
    reportBtn: string;
    mapTitle: string;
    freqTitle: string;
    filterTitle: string;
    searchPlaceholder: string;
    radarRadius: string;
    yourFarm: string;
  };
  modules: {
    farmsTitle: string;
    farmsSub: string;
    addFarmBtn: string;
    irrigationTitle: string;
    irrigationSub: string;
    researchBadge: string;
    researchTitle: string;
    researchSub: string;
    expertBadge: string;
    expertTitle: string;
    expertSub: string;
    operationsTitle: string;
    operationsSub: string;
    authTitle: string;
    authSub: string;
    authDemoBtn: string;
  };
}
