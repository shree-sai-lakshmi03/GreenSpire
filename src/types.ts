export type PageRoute =
  | 'landing'
  | 'dashboard'
  | 'detection'
  | 'predictions'
  | 'assistant'
  | 'satellite-drone'
  | 'irrigation-soil'
  | 'weather'
  | 'surveillance'
  | 'community-forum'
  | 'market-finance'
  | 'farms'
  | 'research'
  | 'expert'
  | 'operations'
  | 'alerts'
  | 'integrated-farming'
  | 'auth';

export type SeverityLevel = 'healthy' | 'low' | 'moderate' | 'high';
export type GrowthStage =
  | 'Germination'
  | 'Vegetative'
  | 'Flowering'
  | 'Fruiting'
  | 'Harvesting';
export type SoilType = 'Loamy' | 'Clay Loam' | 'Sandy Loam' | 'Silt Loam';
export type IrrigationType = 'Drip' | 'Sprinkler' | 'Furrow' | 'Rainfed';

export interface FarmerProfile {
  name: string;
  farmName: string;
  location: string;
  regionCode: string;
  acreage: number;
  memberSince: string;
  avatarInitials: string;
  primaryCrops: string[];
}

export interface FarmRecord {
  id: string;
  name: string;
  location: string;
  acreage: number;
  cropType: string;
  plantingDate: string;
  growthStage: GrowthStage;
  expectedHarvest: string;
  soilType: SoilType;
  irrigationType: IrrigationType;
  healthScore: number;
  status: 'Healthy' | 'Watch' | 'Infected';
  plantsCount: number;
  infectedCount: number;
  soilPh: number;
  moisture: number;
}

export type CropPlot = FarmRecord;

export interface AlternativeDiagnosis {
  name: string;
  confidence: number;
  note: string;
}

export interface SevenDayTask {
  day: string;
  activity: string;
  monitoring: string;
  irrigationReview: string;
}

export interface ComprehensiveReport {
  id: string;
  createdAt: string;
  farmName: string;
  location: string;
  cropIdentified: string;
  growthStage: GrowthStage;
  soilType: SoilType;
  irrigationType: IrrigationType;
  imageUrls: string[];
  overallHealthStatus: 'Healthy' | 'Needs Attention' | 'Critical';
  diseaseClassification: string;
  pathogen: string;
  pestDamage: string;
  nutrientDeficiency: string;
  environmentalStress: string;
  severity: SeverityLevel;
  confidence: number;
  detectedSymptoms: string[];
  // Disease analysis
  scientificExplanation: string;
  visualEvidence: string[];
  potentialCauses: string[];
  environmentalConditions: string;
  alternativeDiagnoses: AlternativeDiagnosis[];
  // Water & irrigation
  estimatedWaterMmDay: number;
  recommendedIrrigationTiming: string;
  growthStageWaterGuidance: string;
  rainfallAdjustment: string;
  soilMoistureNote: string;
  waterConservationTips: string[];
  // Soil & nutrient
  soilPhConsiderations: string;
  nutrientManagement: string[];
  recommendedSoilTests: string[];
  // Prevention & management
  immediateActions: string[];
  preventiveMeasures: string[];
  managementApproaches: string[];
  monitoringRecommendations: string;
  expertInterventions: string;
  // 7-day plan
  sevenDayPlan: SevenDayTask[];
  saved: boolean;
  forwardedToExpert: boolean;
}

export interface DiseaseDetectionRecord {
  id: string;
  crop: string;
  plotName: string;
  diseaseName: string;
  pathogen: string;
  confidence: number;
  severity: SeverityLevel;
  detectedAt: string;
  imageUrl: string;
  status: 'Treated' | 'Action Needed' | 'Cleared';
  summary: string;
}

export interface CommunityAlert {
  id: string;
  title: string;
  disease: string;
  crop: string;
  region: string;
  distanceKm: number;
  severity: Exclude<SeverityLevel, 'healthy'>;
  reportedBy: string;
  reportedAt: string;
  affectedAcres: number;
  advice: string;
  coordinates: { x: number; y: number };
  verified: boolean;
}

export interface FarmerReportSubmission {
  id: string;
  farmName: string;
  location: string;
  cropType: string;
  symptoms: string[];
  observations: string;
  imageUrl: string;
  aiPrediction: string;
  aiConfidence: number;
  environmentalSummary: string;
  submittedAt: string;
  status: 'Pending Verification' | 'Verified by Expert' | 'Diagnosis Corrected';
  expertName?: string;
  expertNotes?: string;
  correctedDiagnosis?: string;
  expertRecommendations?: string;
  verifiedAt?: string;
}

export interface WeatherSnapshot {
  temperatureC: number;
  humidityPct: number;
  windKmh: number;
  rainChancePct: number;
  rainfallMm24h: number;
  uvIndex: number;
  condition: string;
  fungalRiskLevel: 'Low' | 'Moderate' | 'Elevated';
  forecast: Array<{
    day: string;
    tempHigh: number;
    tempLow: number;
    humidity: number;
    rainMm: number;
    condition: 'Sunny' | 'Partly Cloudy' | 'Light Rain';
  }>;
  historical14d: Array<{
    label: string;
    avgTemp: number;
    avgHumidity: number;
    rainMm: number;
  }>;
}

export interface SoilMetrics {
  ph: number;
  moisturePct: number;
  nitrogenPct: number;
  phosphorusPct: number;
  potassiumPct: number;
  organicCarbonPct: number;
  organicMatterPct: number;
  ecDsM: number;
  suitabilityNotes: Array<{ crop: string; suitability: 'Optimal' | 'Good' | 'Amend First'; reason: string }>;
  recommendation: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  farmName?: string;
  type: 'alert' | 'weather' | 'soil' | 'ai' | 'irrigation' | 'stage' | 'sensor' | 'expert';
  read: boolean;
}

export type ResearchCategory =
  | 'Plant Diseases'
  | 'Pest Management'
  | 'Soil Science'
  | 'Irrigation Science'
  | 'Crop Nutrition'
  | 'Sustainable Agriculture'
  | 'Climate & Agriculture'
  | 'Crop Growth & Development'
  | 'Agricultural Technology';

export interface ResearchMonograph {
  id: string;
  title: string;
  category: ResearchCategory;
  readMinutes: number;
  updatedYear: string;
  abstract: string;
  scientificExplanation: string;
  causesAndFactors: string[];
  symptomsAndIdentification: string[];
  affectedCrops: string[];
  environmentalConditions: string;
  preventionMethods: string[];
  managementStrategies: string[];
  practicalFieldApplications: string;
  researchFindings: string;
  citations: string[];
  relatedIds: string[];
}

export interface ActivityLogEntry {
  id: string;
  farmName: string;
  date: string;
  category: 'Planting' | 'Irrigation' | 'Fertilizer' | 'Pesticide' | 'Treatment' | 'Harvest' | 'Disease Incident';
  description: string;
  quantity: string;
  expenseUsd: number;
  yieldKg?: number;
}

export interface IoTSensorNode {
  id: string;
  name: string;
  farmName: string;
  hardware: 'ESP32-S3 LoRa' | 'ESP32-WROOM Soil Node' | 'Weather Station API';
  status: 'Online' | 'Abnormal Reading' | 'Offline';
  soilMoisturePct: number;
  tempC: number;
  humidityPct: number;
  batteryPct: number;
  lastSync: string;
  history: Array<{ time: string; moisture: number; temp: number; humidity: number }>;
}

export interface DiagnosisResult {
  id: string;
  crop: string;
  diseaseName: string;
  pathogen: string;
  isHealthy: boolean;
  confidence: number;
  severity: SeverityLevel;
  affectedAreaPct: number;
  visualSymptoms: string[];
  environmentalCorrelation: string;
  soilImpactNote: string;
  organicTreatments: string[];
  targetedTreatments: string[];
  preventiveMeasures: string[];
  spreadRisk: 'None' | 'Low' | 'Moderate' | 'High';
}

// ============================================================================
// Phase 1: Integrated Farming Intelligence Types
// ============================================================================

export type EvidenceStatus =
  | 'established'
  | 'conditional'
  | 'expert_verification_required';

export type ActivityDomain =
  | 'crop_cultivation'
  | 'animal_and_aquatic'
  | 'specialized_agricultural';

export type WaterAvailability = 'Rainfed' | 'Seasonal' | 'Perennial';
export type PesticideIntensity = 'none' | 'low' | 'moderate' | 'high';

export interface EvidenceMetadata {
  status: EvidenceStatus;
  sources: string[];
  reviewer: string;
  lastReviewedAt: string;
  version: string;
  regionalApplicability: string[];
}

export interface AgriculturalActivity {
  id: string;
  name: string;
  domain: ActivityDomain;
  category: string;
  waterRequirement: WaterAvailability;
  typicalInputs: string[];
  typicalOutputs: string[];
  biosecurityTags: string[];
}

export interface ResourceExchangeSpec {
  fromActivity: string;
  toActivity: string;
  resource: string;
  exchangeConditions: string;
  processingRequired: string;
  benefit: string;
}

export interface SystemRequirementRule {
  id: string;
  description: string;
  species?: string;
  farmingMethod?: string;
  region?: string;
  requiredContextFields: Array<keyof IntegratedFarmingContext>;
  allowedWaterAvailability?: WaterAvailability[];
  allowedSoilTypes?: SoilType[];
  minAcreage?: number;
  maxPesticideIntensity?: PesticideIntensity;
  requiredInfrastructure?: string[];
  contraindicationReason: string;
}

export interface IntegratedSystemSpec {
  id: string;
  name: string;
  activitiesInvolved: string[];
  howItWorks: string;
  resourceExchanges: ResourceExchangeSpec[];
  environmentalConditions: string;
  seasonalConstraints: string;
  speciesCompatibility: string[];
  biosecurityRequirements: string[];
  risks: string[];
  contraindications: string[];
  requirements: SystemRequirementRule[];
  evidence: EvidenceMetadata;
}

export interface IntegratedFarmingContext {
  waterAvailability?: WaterAvailability;
  pesticideIntensity?: PesticideIntensity;
  climateZone?: string;
  availableByproducts?: string[];
  existingInfrastructure?: string[];
  existingLivestockOrAquatic?: string[];
  objectives?: string[];
}

export type EvaluationStatus =
  | 'compatible'
  | 'incompatible'
  | 'needs_more_information';

export interface CompatibilityScoreBreakdown {
  totalScore: number; // 0-100 structural fit; NOT a probability of farming success
  resourceSynergy: number; // max 40
  environmentalFit: number; // max 30
  infrastructureFit: number; // max 20
  objectiveAlignment: number; // max 10
  explanations: string[];
  disclaimer: string;
}

export interface SystemEvaluationResult {
  systemId: string;
  systemName: string;
  evidenceStatus: EvidenceStatus;
  status: EvaluationStatus;
  missingInformation: string[];
  failedConstraints: string[];
  scoreBreakdown: CompatibilityScoreBreakdown | null;
}

export interface FarmerActivityItem {
  id: string;
  category: string;
  speciesOrCrop: string;
  scaleLabel: string;
  seasonOrCycle: string;
  infrastructure: string;
  byproducts: string;
}
