import {
  ActivityLogEntry,
  CommunityAlert,
  ComprehensiveReport,
  DiagnosisResult,
  DiseaseDetectionRecord,
  FarmRecord,
  FarmerProfile,
  FarmerReportSubmission,
  GrowthStage,
  IoTSensorNode,
  IrrigationType,
  NotificationItem,
  SoilMetrics,
  SoilType,
  WeatherSnapshot,
} from '../types';

export const DEFAULT_FARMER: FarmerProfile = {
  name: 'Rajesh Deshmukh',
  farmName: 'Sahyadri Organic Farms',
  location: 'Nashik, Maharashtra',
  regionCode: 'Western Plateau Zone MH-04',
  acreage: 145,
  memberSince: 'March 2025',
  avatarInitials: 'RD',
  primaryCrops: ['Heirloom Tomatoes', 'Winter Wheat', 'Sweet Corn', 'Bell Peppers'],
};

export const INITIAL_FARMS: FarmRecord[] = [
  {
    id: 'plot-a1',
    name: 'North Ridge Plot A1',
    location: 'Niphad, Nashik, MH',
    acreage: 32,
    cropType: 'Heirloom Tomatoes',
    plantingDate: '2026-09-18',
    growthStage: 'Fruiting',
    expectedHarvest: '2026-12-28',
    soilType: 'Loamy',
    irrigationType: 'Drip',
    healthScore: 78,
    status: 'Infected',
    plantsCount: 4200,
    infectedCount: 185,
    soilPh: 6.3,
    moisture: 64,
  },
  {
    id: 'plot-b2',
    name: 'East Terrace Plot B2',
    location: 'Sinnar, Nashik, MH',
    acreage: 54,
    cropType: 'Winter Wheat',
    plantingDate: '2026-10-05',
    growthStage: 'Vegetative',
    expectedHarvest: '2027-04-15',
    soilType: 'Clay Loam',
    irrigationType: 'Sprinkler',
    healthScore: 86,
    status: 'Watch',
    plantsCount: 12400,
    infectedCount: 95,
    soilPh: 6.6,
    moisture: 52,
  },
  {
    id: 'plot-c3',
    name: 'Riverbend Plot C3',
    location: 'Godavari Basin, Nashik, MH',
    acreage: 38,
    cropType: 'Sweet Corn',
    plantingDate: '2026-09-29',
    growthStage: 'Flowering',
    expectedHarvest: '2026-12-20',
    soilType: 'Silt Loam',
    irrigationType: 'Drip',
    healthScore: 97,
    status: 'Healthy',
    plantsCount: 8600,
    infectedCount: 0,
    soilPh: 6.5,
    moisture: 58,
  },
  {
    id: 'plot-d4',
    name: 'South Greenhouse D4',
    location: 'Dindori, Nashik, MH',
    acreage: 21,
    cropType: 'Bell Peppers',
    plantingDate: '2026-10-14',
    growthStage: 'Flowering',
    expectedHarvest: '2027-01-12',
    soilType: 'Sandy Loam',
    irrigationType: 'Drip',
    healthScore: 95,
    status: 'Healthy',
    plantsCount: 3150,
    infectedCount: 12,
    soilPh: 6.4,
    moisture: 61,
  },
];

export const INITIAL_DETECTIONS: DiseaseDetectionRecord[] = [
  {
    id: 'det-101',
    crop: 'Tomato',
    plotName: 'North Ridge Plot A1',
    diseaseName: 'Early Blight',
    pathogen: 'Alternaria solani',
    confidence: 96.4,
    severity: 'moderate',
    detectedAt: 'Today, 07:45 AM',
    imageUrl: '/images/sample-tomato-blight.jpg',
    status: 'Action Needed',
    summary:
      'Concentric dark lesions detected on lower canopy foliage; high morning dew elevated spore risk.',
  },
  {
    id: 'det-102',
    crop: 'Winter Wheat',
    plotName: 'East Terrace Plot B2',
    diseaseName: 'Leaf Rust',
    pathogen: 'Puccinia triticina',
    confidence: 93.8,
    severity: 'low',
    detectedAt: 'Yesterday, 04:15 PM',
    imageUrl: '/images/sample-wheat-rust.jpg',
    status: 'Treated',
    summary:
      'Scattered orange-brown uredinial pustules spotted on flag leaves along the eastern windbreak.',
  },
  {
    id: 'det-103',
    crop: 'Sweet Corn',
    plotName: 'Riverbend Plot C3',
    diseaseName: 'Healthy Canopy',
    pathogen: 'No Pathogen Detected',
    confidence: 99.1,
    severity: 'healthy',
    detectedAt: '2 days ago',
    imageUrl: '/images/sample-healthy-corn.jpg',
    status: 'Cleared',
    summary:
      'Uniform chlorophyll density, strong turgor, and zero necrotic or fungal lesions observed.',
  },
];

export const INITIAL_WEATHER: WeatherSnapshot = {
  temperatureC: 23,
  humidityPct: 76,
  windKmh: 11,
  rainChancePct: 35,
  rainfallMm24h: 2.4,
  uvIndex: 6,
  condition: 'Morning Mist Clearing',
  fungalRiskLevel: 'Elevated',
  forecast: [
    { day: 'Mon', tempHigh: 24, tempLow: 14, humidity: 74, rainMm: 1.2, condition: 'Partly Cloudy' },
    { day: 'Tue', tempHigh: 26, tempLow: 15, humidity: 62, rainMm: 0.0, condition: 'Sunny' },
    { day: 'Wed', tempHigh: 22, tempLow: 13, humidity: 81, rainMm: 6.8, condition: 'Light Rain' },
    { day: 'Thu', tempHigh: 25, tempLow: 14, humidity: 65, rainMm: 0.4, condition: 'Sunny' },
    { day: 'Fri', tempHigh: 27, tempLow: 16, humidity: 58, rainMm: 0.0, condition: 'Sunny' },
  ],
  historical14d: [
    { label: 'D-12', avgTemp: 21, avgHumidity: 69, rainMm: 0 },
    { label: 'D-10', avgTemp: 22, avgHumidity: 72, rainMm: 3.1 },
    { label: 'D-8', avgTemp: 20, avgHumidity: 78, rainMm: 5.4 },
    { label: 'D-6', avgTemp: 23, avgHumidity: 71, rainMm: 0 },
    { label: 'D-4', avgTemp: 24, avgHumidity: 74, rainMm: 1.0 },
    { label: 'D-2', avgTemp: 22, avgHumidity: 79, rainMm: 4.2 },
    { label: 'Today', avgTemp: 23, avgHumidity: 76, rainMm: 2.4 },
  ],
};

export const INITIAL_SOIL: SoilMetrics = {
  ph: 6.4,
  moisturePct: 59,
  nitrogenPct: 72,
  phosphorusPct: 65,
  potassiumPct: 81,
  organicCarbonPct: 2.8,
  organicMatterPct: 4.8,
  ecDsM: 1.4,
  suitabilityNotes: [
    { crop: 'Heirloom Tomatoes', suitability: 'Optimal', reason: 'pH 6.4 & K 81% strongly support fruit swell' },
    { crop: 'Sweet Corn', suitability: 'Optimal', reason: 'Balanced N & organic carbon match vegetative demand' },
    { crop: 'Winter Wheat', suitability: 'Good', reason: 'Hold late N top-dressing until rust pustules clear' },
    { crop: 'Blueberries', suitability: 'Amend First', reason: 'Requires elemental sulfur to lower pH toward 5.0' },
  ],
  recommendation:
    'Soil pH (6.4), organic carbon (2.8%), and potassium are optimal. Switch North Ridge Plot A1 to early-morning drip irrigation to cut canopy humidity by ~18%.',
};

export const INITIAL_ALERTS: CommunityAlert[] = [
  {
    id: 'alt-1',
    title: 'Early Blight Spike in Solanaceae Plots',
    disease: 'Early Blight (Alternaria solani)',
    crop: 'Tomatoes & Potatoes',
    region: 'Niphad Block',
    distanceKm: 6.4,
    severity: 'high',
    reportedBy: 'Marcus Chen · Suncrest Farms',
    reportedAt: '42 mins ago',
    affectedAcres: 28,
    advice:
      'Prune lower leaves within 25 cm of soil, switch strictly to ground-level drip, and apply copper/bacillus biological spray before rain.',
    coordinates: { x: 68, y: 34 },
    verified: true,
  },
  {
    id: 'alt-2',
    title: 'Mild Wheat Leaf Rust Along River Corridor',
    disease: 'Wheat Leaf Rust (Puccinia triticina)',
    crop: 'Winter Wheat',
    region: 'Sinnar Valley',
    distanceKm: 11.8,
    severity: 'moderate',
    reportedBy: 'Priya Nair · Golden Meadow Co-op',
    reportedAt: '3 hours ago',
    affectedAcres: 64,
    advice:
      'Scout windward field borders daily and avoid excess late nitrogen top-dressing that promotes soft susceptible leaf tissue.',
    coordinates: { x: 28, y: 26 },
    verified: true,
  },
  {
    id: 'alt-3',
    title: 'Downy Mildew Watch After Morning Fog',
    disease: 'Downy Mildew (Pseudoperonospora)',
    crop: 'Cucurbits & Peppers',
    region: 'Dindori Plains',
    distanceKm: 14.2,
    severity: 'low',
    reportedBy: 'David Kowalski · Greenbrier Growers',
    reportedAt: 'Yesterday',
    affectedAcres: 12,
    advice:
      'Increase greenhouse venting between 6 AM and 9 AM to shorten leaf wetness duration below 4 hours.',
    coordinates: { x: 74, y: 74 },
    verified: true,
  },
  {
    id: 'alt-4',
    title: 'Northern Corn Leaf Blight Watch',
    disease: 'Northern Leaf Blight (Exserohilum)',
    crop: 'Sweet Corn',
    region: 'Calistoga Ridge',
    distanceKm: 18.5,
    severity: 'moderate',
    reportedBy: 'Hannah Morales · Ridgeway Acres',
    reportedAt: '2 days ago',
    affectedAcres: 40,
    advice:
      'Inspect lower leaves for cigar-shaped gray-green lesions; rotate residue cleanly post-harvest.',
    coordinates: { x: 22, y: 70 },
    verified: false,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'not-1',
    title: 'Regional Alert within 7 km',
    message: 'Early Blight reported at Niphad Block — matches humidity conditions in North Ridge Plot A1.',
    time: '42m ago',
    farmName: 'North Ridge Plot A1',
    type: 'alert',
    read: false,
  },
  {
    id: 'not-2',
    title: 'Elevated Fungal Risk Window',
    message: '76% relative humidity + 23°C forecast through tomorrow morning. Avoid overhead watering.',
    time: '2h ago',
    farmName: 'All Farms',
    type: 'weather',
    read: false,
  },
  {
    id: 'not-3',
    title: 'Irrigation Reminder · Plot A1',
    message: 'Scheduled 06:00 AM drip pulse (3.8 mm) adjusted down 20% due to Wednesday rain forecast.',
    time: '3h ago',
    farmName: 'North Ridge Plot A1',
    type: 'irrigation',
    read: false,
  },
  {
    id: 'not-4',
    title: 'IoT Node ESP32-B2 Moisture Dip',
    message: 'East Terrace Plot B2 dipped to 42% moisture along southern edge sensor.',
    time: '5h ago',
    farmName: 'East Terrace Plot B2',
    type: 'sensor',
    read: true,
  },
  {
    id: 'not-5',
    title: 'Growth Stage Milestone · Plot C3',
    message: 'Riverbend Sweet Corn entered Flowering stage — maintain uniform moisture for pollination.',
    time: '1d ago',
    farmName: 'Riverbend Plot C3',
    type: 'stage',
    read: true,
  },
];

export const INITIAL_REPORTS_HISTORY: ComprehensiveReport[] = [
  {
    id: 'rep-2026-101',
    createdAt: 'Today, 07:45 AM',
    farmName: 'North Ridge Plot A1',
    location: 'Niphad, Nashik, MH',
    cropIdentified: 'Heirloom Tomato',
    growthStage: 'Fruiting',
    soilType: 'Loamy',
    irrigationType: 'Drip',
    imageUrls: ['/images/sample-tomato-blight.jpg'],
    overallHealthStatus: 'Needs Attention',
    diseaseClassification: 'Tomato Early Blight',
    pathogen: 'Alternaria solani',
    pestDamage: 'Minor aphid stippling (< 3%), below economic threshold',
    nutrientDeficiency: 'Mild lower-leaf nitrogen mobilization (watch)',
    environmentalStress: 'Morning dew wetness > 6 hours',
    severity: 'moderate',
    confidence: 96.4,
    detectedSymptoms: [
      'Concentric dark brown target-board lesions',
      'Yellow chlorotic halo surrounding expanding spots',
      'Lower canopy concentration',
    ],
    scientificExplanation:
      'Alternaria solani secretes host-selective alternaric toxins ahead of fungal hyphae, creating necrotic rings delimited by leaf veins.',
    visualEvidence: [
      'Target-board rings visible on 24% of lower-tier leaflet surface',
      'No systemic stem canker observed',
    ],
    potentialCauses: [
      'Splash-back from damp soil surface onto lower foliage',
      '76% relative humidity extending leaf wetness after sunrise',
    ],
    environmentalConditions: '23°C ambient, 76% RH, 11 km/h breeze — moderate spore dispersal window.',
    alternativeDiagnoses: [
      { name: 'Septoria Leaf Spot', confidence: 14.2, note: 'Spots typically smaller with gray centers and black pycnidia' },
      { name: 'Magnesium Deficiency', confidence: 6.1, note: 'Interveinal chlorosis lacks necrotic concentric rings' },
    ],
    estimatedWaterMmDay: 4.1,
    recommendedIrrigationTiming: '06:00 AM – 08:00 AM (early morning drip only)',
    growthStageWaterGuidance: 'Fruiting tomatoes require steady root moisture to prevent blossom-end rot without wetting foliage.',
    rainfallAdjustment: 'Reduce Wednesday cycle by 60% due to 6.8 mm forecasted light rain.',
    soilMoistureNote: 'Current plot moisture (64%) sits slightly above target 55–60%; skip one afternoon pulse.',
    waterConservationTips: [
      'Apply 5 cm straw mulch to cut soil evaporation by ~25%',
      'Inspect drip emitters for pooling along row ends',
    ],
    soilPhConsiderations: 'Soil pH 6.3 is well suited for tomato calcium and phosphorus availability.',
    nutrientManagement: [
      'Maintain potassium supply (81%) to strengthen epidermal cell walls',
      'Avoid excessive soluble nitrogen top-dressing during active blight spread',
    ],
    recommendedSoilTests: ['Petiole nitrate quick-test', 'Root-zone EC check (target 1.4–1.8 dS/m)'],
    immediateActions: [
      'Prune and bag infected lower leaves within 25 cm of soil surface',
      'Apply Bacillus subtilis bio-fungicide spray at calm dusk',
    ],
    preventiveMeasures: [
      'Add straw mulch barrier to stop rain-splash conidia',
      'Increase lower-canopy airflow pruning across rows',
    ],
    managementApproaches: [
      'Biological: Bacillus subtilis QST 713 rotation every 7 days',
      'Targeted: OMRI copper octanoate only if lesion incidence exceeds 30%',
    ],
    monitoringRecommendations: 'Re-photograph tagged sentinel plants in 72 hours and log progression.',
    expertInterventions: 'Pre-screened by AI; eligible for Agronomist verification forward.',
    sevenDayPlan: [
      { day: 'Day 1', activity: 'Prune & bag infected lower leaves; lay straw mulch', monitoring: 'Tag 5 sentinel plants', irrigationReview: 'Switch to 06:00 AM drip only' },
      { day: 'Day 2', activity: 'Apply Bacillus subtilis bio-fungicide at dusk', monitoring: 'Check morning dew dry-off time', irrigationReview: 'Hold afternoon pulse (64% moisture)' },
      { day: 'Day 3', activity: 'Scout adjacent rows & inspect windward border', monitoring: 'Verify zero new upper-leaf spots', irrigationReview: 'Skip cycle due to Wed light rain' },
      { day: 'Day 4', activity: 'Sanitize pruning shears & inspect stakes/trellis', monitoring: 'Check sticky traps for vectors', irrigationReview: 'Resume 3.8 mm morning drip' },
      { day: 'Day 5', activity: 'Check soil pH & potassium reserve balance', monitoring: 'Compare leaf color vs Day 1', irrigationReview: 'Verify soil moisture near 57%' },
      { day: 'Day 6', activity: 'Remove any newly yellowed senescent leaves', monitoring: 'Check regional Oakville alert status', irrigationReview: 'Standard 4.1 mm morning drip' },
      { day: 'Day 7', activity: 'Upload follow-up photo to Greenspire AI Studio', monitoring: 'Run side-by-side report compare', irrigationReview: 'Weekly ETo schedule calibration' },
    ],
    saved: true,
    forwardedToExpert: true,
  },
  {
    id: 'rep-2026-098',
    createdAt: '5 days ago',
    farmName: 'North Ridge Plot A1',
    location: 'Niphad, Nashik, MH',
    cropIdentified: 'Heirloom Tomato',
    growthStage: 'Flowering',
    soilType: 'Loamy',
    irrigationType: 'Drip',
    imageUrls: ['/images/sample-tomato-blight.jpg'],
    overallHealthStatus: 'Healthy',
    diseaseClassification: 'Early Chlorosis Watch',
    pathogen: 'Mild Abiotic Moisture Stress',
    pestDamage: 'None detected',
    nutrientDeficiency: 'Minimal',
    environmentalStress: 'Mild morning fog accumulation',
    severity: 'low',
    confidence: 91.2,
    detectedSymptoms: ['Slight lower-leaf yellowing without concentric rings'],
    scientificExplanation: 'Early foliar stress prior to fungal colonization.',
    visualEvidence: ['Clean upper canopy; isolated lower-leaf yellowing'],
    potentialCauses: ['Cool night dew accumulation'],
    environmentalConditions: '21°C, 70% RH',
    alternativeDiagnoses: [{ name: 'Early Blight (pre-lesion)', confidence: 22.0, note: 'Monitor closely' }],
    estimatedWaterMmDay: 3.7,
    recommendedIrrigationTiming: '06:30 AM drip cycle',
    growthStageWaterGuidance: 'Flowering stage requires steady moderate moisture.',
    rainfallAdjustment: 'No rain expected.',
    soilMoistureNote: 'Moisture at 56% — optimal.',
    waterConservationTips: ['Maintain drip pressure regulation'],
    soilPhConsiderations: 'pH 6.4 optimal.',
    nutrientManagement: ['Balanced flowering potassium'],
    recommendedSoilTests: ['Routine bi-monthly NPK'],
    immediateActions: ['Increase row ventilation'],
    preventiveMeasures: ['Keep lower stems dry'],
    managementApproaches: ['Preventive cultural scouting'],
    monitoringRecommendations: 'Re-check in 5 days.',
    expertInterventions: 'No chemical input advised.',
    sevenDayPlan: [
      { day: 'Day 1', activity: 'Ventilate lower stems', monitoring: 'Visual check', irrigationReview: 'Standard 3.7 mm' },
      { day: 'Day 2', activity: 'Check soil moisture probe', monitoring: 'Log RH at 7 AM', irrigationReview: 'Steady' },
      { day: 'Day 3', activity: 'Inspect flower set', monitoring: 'No lesions', irrigationReview: 'Steady' },
      { day: 'Day 4', activity: 'Check stakes', monitoring: 'Canopy dry', irrigationReview: 'Steady' },
      { day: 'Day 5', activity: 'Follow-up scan', monitoring: 'Compare baseline', irrigationReview: 'Steady' },
      { day: 'Day 6', activity: 'Routine weeding', monitoring: 'Check borders', irrigationReview: 'Steady' },
      { day: 'Day 7', activity: 'Weekly summary log', monitoring: 'Update farm record', irrigationReview: 'Calibrate timer' },
    ],
    saved: true,
    forwardedToExpert: false,
  },
];

export const INITIAL_EXPERT_SUBMISSIONS: FarmerReportSubmission[] = [
  {
    id: 'sub-301',
    farmName: 'North Ridge Plot A1',
    location: 'Niphad, Nashik, MH',
    cropType: 'Heirloom Tomato',
    symptoms: ['Concentric dark leaf rings', 'Lower-leaf yellow halo'],
    observations: 'Spotted after two consecutive misty mornings near drip header line.',
    imageUrl: '/images/sample-tomato-blight.jpg',
    aiPrediction: 'Tomato Early Blight (Alternaria solani)',
    aiConfidence: 96.4,
    environmentalSummary: '23°C · 76% RH · Loamy Soil pH 6.3 · Drip',
    submittedAt: 'Today, 07:50 AM',
    status: 'Pending Verification',
  },
  {
    id: 'sub-302',
    farmName: 'East Terrace Plot B2',
    location: 'Sinnar, Nashik, MH',
    cropType: 'Winter Wheat',
    symptoms: ['Orange-brown uredinial pustules', 'Mild chlorotic flecking'],
    observations: 'Concentrated along eastern windbreak rows facing Sinnar Valley.',
    imageUrl: '/images/sample-wheat-rust.jpg',
    aiPrediction: 'Wheat Leaf Rust (Puccinia triticina)',
    aiConfidence: 93.8,
    environmentalSummary: '22°C · 71% RH · Clay Loam pH 6.6 · Sprinkler',
    submittedAt: 'Yesterday, 04:20 PM',
    status: 'Pending Verification',
  },
  {
    id: 'sub-303',
    farmName: 'Riverbend Plot C3',
    location: 'Godavari Basin, Nashik, MH',
    cropType: 'Sweet Corn',
    symptoms: ['No lesions — routine wellness check'],
    observations: 'Checking foliage before flowering top-dress.',
    imageUrl: '/images/sample-healthy-corn.jpg',
    aiPrediction: 'Healthy Crop Foliage',
    aiConfidence: 99.1,
    environmentalSummary: '24°C · 64% RH · Silt Loam pH 6.5 · Drip',
    submittedAt: '2 days ago',
    status: 'Verified by Expert',
    expertName: 'Dr. Aris Thorne, Plant Pathologist',
    expertNotes: 'Confirmed vigorous chlorophyll density and zero Exserohilum lesions.',
    expertRecommendations: 'Continue current drip cadence; scout borders after midweek rain.',
    verifiedAt: '2 days ago',
  },
];

export const INITIAL_ACTIVITY_LOGS: ActivityLogEntry[] = [
  {
    id: 'act-1',
    farmName: 'North Ridge Plot A1',
    date: '2026-12-06',
    category: 'Treatment',
    description: 'Bacillus subtilis organic bio-fungicide dusk foliar application',
    quantity: '18 L tank mix',
    expenseUsd: 145,
  },
  {
    id: 'act-2',
    farmName: 'Riverbend Plot C3',
    date: '2026-12-04',
    category: 'Irrigation',
    description: 'Automated early-morning drip pulse (FAO-56 ETo adjusted)',
    quantity: '14,200 L',
    expenseUsd: 38,
  },
  {
    id: 'act-3',
    farmName: 'East Terrace Plot B2',
    date: '2026-12-02',
    category: 'Disease Incident',
    description: 'Flagged mild Leaf Rust pustules along eastern windbreak',
    quantity: '95 plants',
    expenseUsd: 0,
  },
  {
    id: 'act-4',
    farmName: 'South Greenhouse D4',
    date: '2026-11-29',
    category: 'Fertilizer',
    description: 'Potassium sulfate + humic acid fertigation boost',
    quantity: '45 kg',
    expenseUsd: 210,
  },
  {
    id: 'act-5',
    farmName: 'Riverbend Plot C3',
    date: '2026-11-22',
    category: 'Harvest',
    description: 'Early batch sweet corn trial harvest (Grade A)',
    quantity: '1,420 kg',
    expenseUsd: 320,
    yieldKg: 1420,
  },
];

export const INITIAL_IOT_SENSORS: IoTSensorNode[] = [
  {
    id: 'esp32-a1',
    name: 'Node A1 · Tomato Root Zone',
    farmName: 'North Ridge Plot A1',
    hardware: 'ESP32-S3 LoRa',
    status: 'Online',
    soilMoisturePct: 64,
    tempC: 23.1,
    humidityPct: 76,
    batteryPct: 88,
    lastSync: '2 mins ago',
    history: [
      { time: '02:00', moisture: 61, temp: 16.4, humidity: 82 },
      { time: '04:00', moisture: 62, temp: 15.8, humidity: 85 },
      { time: '06:00', moisture: 66, temp: 17.5, humidity: 81 },
      { time: '08:00', moisture: 64, temp: 23.1, humidity: 76 },
    ],
  },
  {
    id: 'esp32-b2',
    name: 'Node B2 · Wheat Terrace Edge',
    farmName: 'East Terrace Plot B2',
    hardware: 'ESP32-WROOM Soil Node',
    status: 'Abnormal Reading',
    soilMoisturePct: 31,
    tempC: 24.8,
    humidityPct: 68,
    batteryPct: 64,
    lastSync: '4 mins ago',
    history: [
      { time: '02:00', moisture: 45, temp: 17.1, humidity: 75 },
      { time: '04:00', moisture: 43, temp: 16.5, humidity: 77 },
      { time: '06:00', moisture: 39, temp: 19.2, humidity: 72 },
      { time: '08:00', moisture: 31, temp: 24.8, humidity: 68 },
    ],
  },
  {
    id: 'ws-c3',
    name: 'Station C3 · Riverbend Climate',
    farmName: 'Riverbend Plot C3',
    hardware: 'Weather Station API',
    status: 'Online',
    soilMoisturePct: 58,
    tempC: 22.6,
    humidityPct: 65,
    batteryPct: 96,
    lastSync: '1 min ago',
    history: [
      { time: '02:00', moisture: 57, temp: 15.9, humidity: 73 },
      { time: '04:00', moisture: 57, temp: 15.2, humidity: 74 },
      { time: '06:00', moisture: 59, temp: 18.0, humidity: 69 },
      { time: '08:00', moisture: 58, temp: 22.6, humidity: 65 },
    ],
  },
];

export interface SampleCropPreset {
  id: string;
  label: string;
  crop: string;
  imageUrl: string;
  hint: string;
  diagnosis: DiagnosisResult;
}

export const SAMPLE_CROP_PRESETS: SampleCropPreset[] = [
  {
    id: 'tomato-blight',
    label: 'Tomato Leaf (Early Blight)',
    crop: 'Tomato',
    imageUrl: '/images/sample-tomato-blight.jpg',
    hint: 'Concentric dark lesions on lower foliage',
    diagnosis: {
      id: 'diag-tomato-blight',
      crop: 'Heirloom Tomato',
      diseaseName: 'Tomato Early Blight',
      pathogen: 'Alternaria solani',
      isHealthy: false,
      confidence: 96.4,
      severity: 'moderate',
      affectedAreaPct: 24,
      visualSymptoms: [
        'Dark brown circular lesions with concentric "target-board" rings',
        'Chlorotic yellow halo surrounding expanding leaf spots',
        'Primary progression starting on older, lower canopy foliage',
      ],
      environmentalCorrelation:
        'Current regional humidity (76%) combined with 23°C morning temperatures creates an ideal 6-hour spore germination window.',
      soilImpactNote:
        'Plot soil moisture (64%) is slightly elevated; splash-back from wet topsoil accelerates conidia transfer onto lower leaves.',
      organicTreatments: [
        'Prune and bag infected lower leaves immediately — do not compost on site.',
        'Apply Bacillus subtilis bio-fungicide or neem-copper soap spray at dusk.',
        'Add 5 cm straw mulch around base to block soil-to-leaf spore splash.',
      ],
      targetedTreatments: [
        'If spread exceeds 30% of canopy, apply OMRI-listed copper octanoate on a 7-day interval.',
        'Ensure full coverage of leaf undersides during calm wind (< 10 km/h).',
      ],
      preventiveMeasures: [
        'Shift irrigation to ground-level drip between 6:00 AM and 8:00 AM only.',
        'Increase plant spacing or stake pruning to improve cross-row airflow.',
        'Share outbreak status with neighbors within 20 km to slow regional spore drift.',
      ],
      spreadRisk: 'High',
    },
  },
  {
    id: 'wheat-rust',
    label: 'Wheat Blade (Leaf Rust)',
    crop: 'Winter Wheat',
    imageUrl: '/images/sample-wheat-rust.jpg',
    hint: 'Orange-brown pustules on upper blades',
    diagnosis: {
      id: 'diag-wheat-rust',
      crop: 'Winter Wheat',
      diseaseName: 'Wheat Leaf Rust',
      pathogen: 'Puccinia triticina',
      isHealthy: false,
      confidence: 93.8,
      severity: 'low',
      affectedAreaPct: 11,
      visualSymptoms: [
        'Small, oval orange-brown uredinial pustules scattered across upper leaf surface',
        'Mild chlorotic flecking around early pustule clusters',
        'Minimal necrotic collapse — detected at early colonization stage',
      ],
      environmentalCorrelation:
        'Moderate 11 km/h valley winds can carry airborne urediniospores across neighboring cereal plots within 48 hours.',
      soilImpactNote:
        'Nitrogen (72%) is well-balanced; avoid extra foliar nitrogen top-dressing until pustules stabilize.',
      organicTreatments: [
        'Apply sulfur-based wettable powder in early morning before temperatures exceed 26°C.',
        'Establish buffer scouting every 48 hours on windward field edges.',
      ],
      targetedTreatments: [
        'For high-value seed plots, consult local agronomist on triazole/strobilurin threshold if flag-leaf incidence tops 15%.',
      ],
      preventiveMeasures: [
        'Prioritize rust-resistant cultivar blends for next season’s winter rotation.',
        'Eliminate volunteer wheat patches near irrigation ditches.',
      ],
      spreadRisk: 'Moderate',
    },
  },
  {
    id: 'healthy-corn',
    label: 'Sweet Corn (Healthy Leaf)',
    crop: 'Sweet Corn',
    imageUrl: '/images/sample-healthy-corn.jpg',
    hint: 'Vibrant green leaf with morning dew',
    diagnosis: {
      id: 'diag-healthy-corn',
      crop: 'Sweet Corn',
      diseaseName: 'Healthy Crop Foliage',
      pathogen: 'No Pathogen Detected',
      isHealthy: true,
      confidence: 99.1,
      severity: 'healthy',
      affectedAreaPct: 0,
      visualSymptoms: [
        'Rich, uniform chlorophyll coloration across leaf blade and midrib',
        'Intact cellular turgor with clean morning dew dispersion',
        'No fungal lesions, rust pustules, or nutrient-deficiency striping',
      ],
      environmentalCorrelation:
        'Warm daytime highs (24–27°C) and steady airflow support vigorous photosynthetic growth in Riverbend Plot C3.',
      soilImpactNote:
        'Soil pH 6.5 and 58% moisture sit right inside the optimal sweet corn uptake band for nitrogen and potassium.',
      organicTreatments: [
        'No treatment required. Continue routine weekly visual and mobile leaf checks.',
      ],
      targetedTreatments: [
        'Maintain standard preventive scouting schedule; no chemical intervention advised.',
      ],
      preventiveMeasures: [
        'Keep current drip irrigation cadence (58% target soil moisture).',
        'Monitor regional alerts for Northern Leaf Blight during mid-week light rain.',
      ],
      spreadRisk: 'None',
    },
  },
];

export function generateDiagnosisForUpload(
  fileName: string,
  selectedCrop: string,
  soilPh: number,
  humidityPct: number
): DiagnosisResult {
  const lower = fileName.toLowerCase();

  if (lower.includes('rice') || selectedCrop === 'Rice') {
    return {
      id: `diag-${Date.now()}`,
      crop: 'Rice (Paddy)',
      diseaseName: 'Rice Leaf Blast + Nitrogen Mobilization',
      pathogen: 'Magnaporthe oryzae (with N-deficiency stress)',
      isHealthy: false,
      confidence: 94.6,
      severity: 'moderate',
      affectedAreaPct: 19,
      visualSymptoms: [
        'Spindle-shaped lesions with whitish-gray centers and brown margins',
        'Co-occurring lower-leaf V-yellowing indicating mild nitrogen depletion',
      ],
      environmentalCorrelation: `Humidity (${humidityPct}%) and cool dew periods accelerate blast sporulation across dense rice tillers.`,
      soilImpactNote: `At pH ${soilPh.toFixed(1)}, drain excess standing water for 24h and pair zinc sulfate with split neem-coated nitrogen.`,
      organicTreatments: [
        'Drain standing water intermittently and apply Pseudomonas fluorescens foliar spray.',
        'Avoid excessive single-dose urea top-dressing during active blast lesions.',
      ],
      targetedTreatments: [
        'Apply tricyclazole or azoxystrobin only if panicle neck blast threshold is reached.',
      ],
      preventiveMeasures: [
        'Maintain wide row spacing (20x20 cm) for tiller airflow.',
        'Broadcast paddy blast alert to neighboring canal-fed farms.',
      ],
      spreadRisk: 'High',
    };
  }

  if (lower.includes('cotton') || selectedCrop === 'Cotton') {
    return {
      id: `diag-${Date.now()}`,
      crop: 'Cotton',
      diseaseName: 'Alternaria Leaf Spot + Potassium Edge Burn',
      pathogen: 'Alternaria macrospora',
      isHealthy: false,
      confidence: 92.8,
      severity: 'moderate',
      affectedAreaPct: 16,
      visualSymptoms: [
        'Circular brown concentric spots on lower cotton leaves',
        'Marginal scorching indicating secondary potassium demand during boll fill',
      ],
      environmentalCorrelation: `Warm humid conditions (${humidityPct}% RH) promote foliar spot expansion after rain showers.`,
      soilImpactNote: `Soil pH ${soilPh.toFixed(1)}: supplement foliar potassium nitrate to strengthen boll-stage leaf resilience.`,
      organicTreatments: ['Spray Bacillus subtilis bio-fungicide + neem oil emulsion at dusk.'],
      targetedTreatments: ['Consult local agronomist for copper oxychloride rotation if defoliation > 15%.'],
      preventiveMeasures: ['Clear infected volunteer cotton stalks post-harvest.'],
      spreadRisk: 'Moderate',
    };
  }

  if (lower.includes('sugarcane') || selectedCrop === 'Sugarcane') {
    return {
      id: `diag-${Date.now()}`,
      crop: 'Sugarcane',
      diseaseName: 'Red Rot Watch + Mild Moisture Stress',
      pathogen: 'Colletotrichum falcatum',
      isHealthy: false,
      confidence: 91.5,
      severity: 'moderate',
      affectedAreaPct: 14,
      visualSymptoms: [
        'Reddish discoloration along midrib and upper leaf yellowing',
        'Slight leaf margin curling during midday heat',
      ],
      environmentalCorrelation: `Humidity (${humidityPct}%) with damp furrow pockets elevates stalk rot transmission.`,
      soilImpactNote: `Soil pH ${soilPh.toFixed(1)}: improve furrow drainage and inspect basal internodes.`,
      organicTreatments: ['Apply Trichoderma viride bio-agent along root zone and rogue infected clumps.'],
      targetedTreatments: ['Use disease-free hot-water-treated setts for next ratoon/planting.'],
      preventiveMeasures: ['Prevent irrigation runoff moving from infected to healthy rows.'],
      spreadRisk: 'Moderate',
    };
  }

  if (lower.includes('banana') || selectedCrop === 'Banana') {
    return {
      id: `diag-${Date.now()}`,
      crop: 'Banana',
      diseaseName: 'Yellow Sigatoka + Magnesium Striping',
      pathogen: 'Pseudocercospora musae',
      isHealthy: false,
      confidence: 93.4,
      severity: 'moderate',
      affectedAreaPct: 21,
      visualSymptoms: [
        'Pale yellow streaks parallel to leaf veins turning rusty brown',
        'Secondary interveinal chlorosis on older leaves',
      ],
      environmentalCorrelation: `High humidity (${humidityPct}%) sustains ascospore infection on newly unfurled leaves.`,
      soilImpactNote: `Soil pH ${soilPh.toFixed(1)}: incorporate magnesium sulfate + organic compost around mat.`,
      organicTreatments: ['De-leaf heavily infected tips cleanly and mist horticultural mineral oil + Bacillus spray.'],
      targetedTreatments: ['Rotate systemic protectant sprays before monsoon peak.'],
      preventiveMeasures: ['Maintain clean drainage channels and remove sucker overcrowding.'],
      spreadRisk: 'High',
    };
  }

  if (lower.includes('healthy') || lower.includes('corn') || selectedCrop === 'Sweet Corn') {
    const base = SAMPLE_CROP_PRESETS[2].diagnosis;
    return {
      ...base,
      id: `diag-${Date.now()}`,
      crop: selectedCrop === 'Auto-detect' ? 'Sweet Corn' : selectedCrop,
      environmentalCorrelation: `Local humidity (${humidityPct}%) and current canopy airflow show low stress risk for ${selectedCrop === 'Auto-detect' ? 'this crop' : selectedCrop}.`,
      soilImpactNote: `Measured soil pH (${soilPh.toFixed(1)}) aligns well with healthy nutrient uptake.`,
    };
  }

  if (lower.includes('wheat') || lower.includes('rust') || selectedCrop === 'Winter Wheat') {
    const base = SAMPLE_CROP_PRESETS[1].diagnosis;
    return {
      ...base,
      id: `diag-${Date.now()}`,
      crop: selectedCrop === 'Auto-detect' ? 'Winter Wheat' : selectedCrop,
      environmentalCorrelation: `Current humidity (${humidityPct}%) and morning breeze favor urediniospore germination on exposed upper blades.`,
      soilImpactNote: `Soil pH (${soilPh.toFixed(1)}) is stable; hold off on supplemental nitrogen until pustule spread slows.`,
    };
  }

  const cropLabel =
    selectedCrop === 'Auto-detect'
      ? lower.includes('potato')
        ? 'Potato'
        : lower.includes('pepper')
          ? 'Bell Pepper'
          : 'Tomato'
      : selectedCrop;

  return {
    ...SAMPLE_CROP_PRESETS[0].diagnosis,
    id: `diag-${Date.now()}`,
    crop: cropLabel,
    diseaseName: `${cropLabel} Early Blight`,
    environmentalCorrelation: `Relative humidity (${humidityPct}%) combined with mild daytime warmth sustains fungal lesion expansion across damp lower foliage.`,
    soilImpactNote: `At soil pH ${soilPh.toFixed(1)}, calcium and potassium availability remain steady — focus on reducing surface splash with organic mulch.`,
  };
}

export function buildComprehensiveReport(params: {
  diagnosis: DiagnosisResult;
  imageUrls: string[];
  farmName: string;
  location: string;
  growthStage: GrowthStage;
  soilType: SoilType;
  irrigationType: IrrigationType;
  soilPh: number;
  humidityPct: number;
}): ComprehensiveReport {
  const {
    diagnosis,
    imageUrls,
    farmName,
    location,
    growthStage,
    soilType,
    irrigationType,
    soilPh,
    humidityPct,
  } = params;

  const isHealthy = diagnosis.isHealthy;
  const stageWaterMap: Record<GrowthStage, number> = {
    Germination: 2.2,
    Vegetative: 3.4,
    Flowering: 4.5,
    Fruiting: 4.8,
    Harvesting: 2.6,
  };
  const soilAdj = soilType === 'Sandy Loam' ? 0.6 : soilType === 'Clay Loam' ? -0.4 : 0;
  const estimatedMm = Math.max(1.5, Math.round((stageWaterMap[growthStage] + soilAdj) * 10) / 10);

  return {
    id: `rep-${Date.now()}`,
    createdAt: 'Just now',
    farmName,
    location,
    cropIdentified: diagnosis.crop,
    growthStage,
    soilType,
    irrigationType,
    imageUrls,
    overallHealthStatus: isHealthy
      ? 'Healthy'
      : diagnosis.severity === 'high'
        ? 'Critical'
        : 'Needs Attention',
    diseaseClassification: diagnosis.diseaseName,
    pathogen: diagnosis.pathogen,
    pestDamage: isHealthy
      ? 'No significant chewing or piercing-sucking damage detected'
      : 'Minor vector stippling (< 4%) — monitor yellow sticky traps',
    nutrientDeficiency: isHealthy
      ? 'Balanced chlorophyll & macronutrient expression'
      : 'Possible mild lower-canopy N/K mobilization around stressed lesions',
    environmentalStress:
      humidityPct >= 74
        ? `High canopy humidity (${humidityPct}%) extending leaf wetness duration`
        : `Moderate ambient stress (${humidityPct}% RH)`,
    severity: diagnosis.severity,
    confidence: diagnosis.confidence,
    detectedSymptoms: diagnosis.visualSymptoms,
    scientificExplanation: isHealthy
      ? 'Intact palisade mesophyll and uniform chlorophyll density indicate active photosynthesis with zero necrotrophic or biotrophic colonization.'
      : `${diagnosis.pathogen} colonizes leaf epidermis during prolonged moisture films, releasing localized enzymes and toxins that produce the observed lesion geometry.`,
    visualEvidence: diagnosis.visualSymptoms,
    potentialCauses: isHealthy
      ? ['Balanced drip irrigation & favorable daytime airflow']
      : [
          `Sustained relative humidity (${humidityPct}%) on lower/exposed foliage`,
          `${irrigationType} irrigation splash or morning dew persistence in ${soilType} bed`,
        ],
    environmentalConditions: diagnosis.environmentalCorrelation,
    alternativeDiagnoses: isHealthy
      ? [{ name: 'Mild Transient Heat Stress', confidence: 4.5, note: 'Watch midday leaf turgor' }]
      : [
          { name: 'Septoria / Secondary Foliar Spot', confidence: 13.8, note: 'Smaller circular lesions without target rings' },
          { name: 'Potassium / Magnesium Imbalance', confidence: 7.4, note: 'Lacks expanding fungal borders' },
        ],
    estimatedWaterMmDay: estimatedMm,
    recommendedIrrigationTiming:
      irrigationType === 'Drip'
        ? '06:00 AM – 08:00 AM pulsed sub-canopy drip'
        : '05:30 AM – 07:30 AM (transition toward drip to keep foliage dry)',
    growthStageWaterGuidance: `At ${growthStage} stage in ${soilType} soil, maintain even root-zone moisture without waterlogging.`,
    rainfallAdjustment: 'Subtract 85% of effective rainfall (> 5 mm) from the next scheduled cycle.',
    soilMoistureNote: diagnosis.soilImpactNote,
    waterConservationTips: [
      'Mulch bed rows with 5 cm organic straw to curb evaporation by ~25%',
      `Regulate ${irrigationType} delivery pressure to prevent end-of-row runoff`,
    ],
    soilPhConsiderations: `Current soil pH (${soilPh.toFixed(1)}) in ${soilType} supports steady phosphorus and micronutrient uptake.`,
    nutrientManagement: isHealthy
      ? ['Maintain balanced stage-specific NPK fertigation schedule']
      : [
          'Avoid excessive soluble nitrogen flush while lesions are active',
          'Support cell wall integrity with adequate potassium & calcium',
        ],
    recommendedSoilTests: ['Root-zone EC (target 1.2–1.8 dS/m)', 'Mid-season N-P-K tissue/soil check'],
    immediateActions: diagnosis.organicTreatments,
    preventiveMeasures: diagnosis.preventiveMeasures,
    managementApproaches: [
      ...diagnosis.organicTreatments.slice(0, 1),
      ...diagnosis.targetedTreatments,
    ],
    monitoringRecommendations: 'Re-photograph tagged sentinel leaves in 72 hours and run a comparison assessment.',
    expertInterventions: isHealthy
      ? 'Routine scouting only; optional expert sign-off available.'
      : 'Forward report to Agronomist Verification Queue for confirmation before chemical intervention.',
    sevenDayPlan: [
      {
        day: 'Day 1',
        activity: diagnosis.organicTreatments[0] ?? 'Inspect lower canopy & tag sentinel plants',
        monitoring: 'Log lesion count & leaf wetness hours',
        irrigationReview: `Run ${estimatedMm} mm at 06:00 AM`,
      },
      {
        day: 'Day 2',
        activity: diagnosis.organicTreatments[1] ?? 'Apply preventive biological foliar mist at dusk',
        monitoring: 'Check windward field border',
        irrigationReview: 'Verify soil probe stays 52–60%',
      },
      {
        day: 'Day 3',
        activity: 'Mulch exposed soil & sanitize pruning tools',
        monitoring: 'Review 20 km regional alerts',
        irrigationReview: 'Adjust for midweek rain forecast',
      },
      {
        day: 'Day 4',
        activity: 'Check sticky traps & beneficial insect activity',
        monitoring: 'Verify zero upper-canopy spread',
        irrigationReview: 'Pulse drip only if moisture < 50%',
      },
      {
        day: 'Day 5',
        activity: 'Review soil pH & potassium reserve notes',
        monitoring: 'Compare leaf turgor at midday',
        irrigationReview: `Standard ${estimatedMm} mm morning cycle`,
      },
      {
        day: 'Day 6',
        activity: 'Remove senescent bottom leaves for airflow',
        monitoring: 'Inspect greenhouse/row vents',
        irrigationReview: 'Check emitter uniformity',
      },
      {
        day: 'Day 7',
        activity: 'Capture follow-up photo & compare assessments',
        monitoring: 'Close alert or escalate to Expert',
        irrigationReview: 'Calibrate next week ETo budget',
      },
    ],
    saved: true,
    forwardedToExpert: false,
  };
}
