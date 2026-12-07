import {
  CompatibilityScoreBreakdown,
  FarmRecord,
  FarmerProfile,
  IntegratedFarmingContext,
  IntegratedSystemSpec,
  PesticideIntensity,
  SystemEvaluationResult,
} from '../types';
import { INTEGRATED_SYSTEMS } from './integratedFarmingData';

const PESTICIDE_RANK: Record<PesticideIntensity, number> = {
  none: 0,
  low: 1,
  moderate: 2,
  high: 3,
};

export function evaluateIntegratedSystem(
  system: IntegratedSystemSpec,
  _farmer: FarmerProfile,
  farms: FarmRecord[],
  context: IntegratedFarmingContext
): SystemEvaluationResult {
  const missingInfo = new Set<string>();
  const failedConstraints: string[] = [];

  const totalAcreage = farms.reduce((sum, f) => sum + f.acreage, 0);

  // Stage 1: Hard-Constraint & Missing-Data Evaluation
  for (const rule of system.requirements) {
    for (const field of rule.requiredContextFields) {
      const val = context[field];
      if (val === undefined || val === null || val === '') {
        missingInfo.add(String(field));
      }
    }

    if (missingInfo.size > 0) {
      continue;
    }

    if (
      rule.allowedWaterAvailability &&
      context.waterAvailability &&
      !rule.allowedWaterAvailability.includes(context.waterAvailability)
    ) {
      failedConstraints.push(
        `${rule.contraindicationReason} (Water: ${context.waterAvailability})`
      );
    }

    if (
      rule.maxPesticideIntensity &&
      context.pesticideIntensity &&
      PESTICIDE_RANK[context.pesticideIntensity] >
        PESTICIDE_RANK[rule.maxPesticideIntensity]
    ) {
      failedConstraints.push(
        `${rule.contraindicationReason} (Pesticide intensity: ${context.pesticideIntensity})`
      );
    }

    if (rule.minAcreage !== undefined && totalAcreage < rule.minAcreage) {
      failedConstraints.push(
        `${rule.contraindicationReason} (Available: ${totalAcreage} acres, Required: ${rule.minAcreage} acres)`
      );
    }

    if (rule.requiredInfrastructure && rule.requiredInfrastructure.length > 0) {
      const owned = context.existingInfrastructure ?? [];
      const missingInfra = rule.requiredInfrastructure.filter(
        (req) => !owned.includes(req)
      );
      if (missingInfra.length > 0) {
        failedConstraints.push(
          `${rule.contraindicationReason} (Missing infrastructure: ${missingInfra.join(', ')})`
        );
      }
    }
  }

  if (missingInfo.size > 0) {
    return {
      systemId: system.id,
      systemName: system.name,
      evidenceStatus: system.evidence.status,
      status: 'needs_more_information',
      missingInformation: Array.from(missingInfo),
      failedConstraints: [],
      scoreBreakdown: null,
    };
  }

  if (failedConstraints.length > 0) {
    return {
      systemId: system.id,
      systemName: system.name,
      evidenceStatus: system.evidence.status,
      status: 'incompatible',
      missingInformation: [],
      failedConstraints,
      scoreBreakdown: null,
    };
  }

  // Stage 2: Transparent Structural Compatibility Scoring (0-100)
  const scoreBreakdown = computeCompatibilityScore(system, farms, context);

  return {
    systemId: system.id,
    systemName: system.name,
    evidenceStatus: system.evidence.status,
    status: 'compatible',
    missingInformation: [],
    failedConstraints: [],
    scoreBreakdown,
  };
}

function computeCompatibilityScore(
  system: IntegratedSystemSpec,
  farms: FarmRecord[],
  context: IntegratedFarmingContext
): CompatibilityScoreBreakdown {
  const explanations: string[] = [];

  // 1. Resource Synergy (max 40)
  const byproducts = (context.availableByproducts ?? []).map((b) =>
    b.toLowerCase()
  );
  const crops = farms.map((f) => f.cropType.toLowerCase());
  let resourceSynergy = 15;
  if (
    system.resourceExchanges.some((ex) =>
      byproducts.some((b) => ex.resource.toLowerCase().includes(b))
    )
  ) {
    resourceSynergy = 40;
    explanations.push('Resource Synergy (40/40): Existing farm byproducts directly supply this system.');
  } else if (
    crops.some((c) => system.activitiesInvolved.some((act) => c.includes(act)))
  ) {
    resourceSynergy = 30;
    explanations.push('Resource Synergy (30/40): Current crop aligns with primary system activity.');
  } else {
    explanations.push('Resource Synergy (15/40): Base compatibility; requires sourcing primary inputs.');
  }

  // 2. Environmental Fit (max 30)
  let environmentalFit = 20;
  if (context.waterAvailability === 'Perennial') {
    environmentalFit = 30;
    explanations.push('Environmental Fit (30/30): Perennial water supports year-round integration.');
  } else if (context.waterAvailability === 'Seasonal') {
    environmentalFit = 25;
    explanations.push('Environmental Fit (25/30): Seasonal water matches seasonal cycle.');
  } else {
    explanations.push('Environmental Fit (20/30): Rainfed conditions require drought-resilient management.');
  }

  // 3. Infrastructure Fit (max 20)
  const infraCount = (context.existingInfrastructure ?? []).length;
  const infrastructureFit = infraCount > 0 ? 20 : 10;
  explanations.push(
    `Infrastructure Fit (${infrastructureFit}/20): ${
      infraCount > 0
        ? 'Existing farm infrastructure supports setup.'
        : 'Basic setup; additional infrastructure may be needed.'
    }`
  );

  // 4. Objective Alignment (max 10)
  const objectiveAlignment =
    (context.objectives ?? []).length > 0 ? 10 : 5;
  explanations.push(
    `Objective Alignment (${objectiveAlignment}/10): Aligns with stated farm goals.`
  );

  const totalScore =
    resourceSynergy + environmentalFit + infrastructureFit + objectiveAlignment;

  return {
    totalScore,
    resourceSynergy,
    environmentalFit,
    infrastructureFit,
    objectiveAlignment,
    explanations,
    disclaimer:
      'Structural compatibility score (0-100) reflects resource, environmental, and infrastructure fit. It is NOT a probability of farming or financial success.',
  };
}

export function evaluateAllSystems(
  farmer: FarmerProfile,
  farms: FarmRecord[],
  context: IntegratedFarmingContext
): SystemEvaluationResult[] {
  return INTEGRATED_SYSTEMS.map((sys) =>
    evaluateIntegratedSystem(sys, farmer, farms, context)
  );
}

// ============================================================================
// Three Example Farmer Profiles
// ============================================================================

export const EXAMPLE_PROFILES: Array<{
  label: string;
  farmer: FarmerProfile;
  farms: FarmRecord[];
  context: IntegratedFarmingContext;
}> = [
  {
    label: '1. Compatible Irrigated Paddy Farmer',
    farmer: {
      name: 'Ramesh Patil',
      farmName: 'Kaveri Delta Plot',
      location: 'Thanjavur, Tamil Nadu',
      regionCode: 'IN-TN',
      acreage: 3.5,
      memberSince: '2024',
      avatarInitials: 'RP',
      primaryCrops: ['Paddy'],
    },
    farms: [
      {
        id: 'f-1',
        name: 'East Paddy Bund',
        location: 'Thanjavur',
        acreage: 3.5,
        cropType: 'Paddy',
        plantingDate: '2026-06-15',
        growthStage: 'Vegetative',
        expectedHarvest: '2026-10-20',
        soilType: 'Clay Loam',
        irrigationType: 'Furrow',
        healthScore: 88,
        status: 'Healthy',
        plantsCount: 10000,
        infectedCount: 0,
        soilPh: 6.5,
        moisture: 78,
      },
    ],
    context: {
      waterAvailability: 'Seasonal',
      pesticideIntensity: 'low',
      availableByproducts: ['Paddy straw'],
      existingInfrastructure: ['shaded_shed'],
      objectives: ['Additional income', 'Waste reduction'],
    },
  },
  {
    label: '2. Incompatible High-Pesticide Rainfed Farmer',
    farmer: {
      name: 'Suresh Verma',
      farmName: 'Dryland Cotton Farm',
      location: 'Vidarbha, Maharashtra',
      regionCode: 'IN-MH',
      acreage: 2.0,
      memberSince: '2025',
      avatarInitials: 'SV',
      primaryCrops: ['Cotton'],
    },
    farms: [
      {
        id: 'f-2',
        name: 'South Plot',
        location: 'Vidarbha',
        acreage: 2.0,
        cropType: 'Cotton',
        plantingDate: '2026-06-25',
        growthStage: 'Flowering',
        expectedHarvest: '2026-11-30',
        soilType: 'Sandy Loam',
        irrigationType: 'Rainfed',
        healthScore: 72,
        status: 'Watch',
        plantsCount: 4000,
        infectedCount: 120,
        soilPh: 7.1,
        moisture: 42,
      },
    ],
    context: {
      waterAvailability: 'Rainfed',
      pesticideIntensity: 'high',
      existingInfrastructure: [],
      objectives: ['Pest control'],
    },
  },
  {
    label: '3. Incomplete Farmer Profile (Needs More Information)',
    farmer: {
      name: 'Anita Devi',
      farmName: 'New Farm',
      location: 'Patna, Bihar',
      regionCode: 'IN-BR',
      acreage: 1.5,
      memberSince: '2026',
      avatarInitials: 'AD',
      primaryCrops: ['Paddy'],
    },
    farms: [
      {
        id: 'f-3',
        name: 'Plot A',
        location: 'Patna',
        acreage: 1.5,
        cropType: 'Paddy',
        plantingDate: '2026-07-01',
        growthStage: 'Germination',
        expectedHarvest: '2026-11-10',
        soilType: 'Loamy',
        irrigationType: 'Rainfed',
        healthScore: 90,
        status: 'Healthy',
        plantsCount: 5000,
        infectedCount: 0,
        soilPh: 6.8,
        moisture: 65,
      },
    ],
    context: {
      // Missing waterAvailability, pesticideIntensity, existingInfrastructure
      objectives: ['Diversification'],
    },
  },
];
