import test from 'node:test';
import assert from 'node:assert/strict';
import { INTEGRATED_SYSTEMS } from './integratedFarmingData';
import {
  EXAMPLE_PROFILES,
  evaluateAllSystems,
  evaluateIntegratedSystem,
} from './integratedFarmingRules';

test('Compatible irrigated paddy farmer gets compatible Rice-Fish & Crop-Mushroom', () => {
  const profile = EXAMPLE_PROFILES[0];
  const results = evaluateAllSystems(
    profile.farmer,
    profile.farms,
    profile.context
  );

  const riceFish = results.find((r) => r.systemId === 'rice-fish');
  assert.ok(riceFish);
  assert.equal(riceFish.status, 'compatible');
  assert.ok(riceFish.scoreBreakdown);
  assert.ok(riceFish.scoreBreakdown.totalScore >= 70);
  assert.match(
    riceFish.scoreBreakdown.disclaimer,
    /NOT a probability of farming or financial success/
  );

  const cropMushroom = results.find((r) => r.systemId === 'crop-mushroom');
  assert.ok(cropMushroom);
  assert.equal(cropMushroom.status, 'compatible');
});

test('Incompatible high-pesticide rainfed farmer fails Rice-Fish and Horticulture-Apiculture', () => {
  const profile = EXAMPLE_PROFILES[1];
  const riceFishSpec = INTEGRATED_SYSTEMS.find((s) => s.id === 'rice-fish')!;
  const apicultureSpec = INTEGRATED_SYSTEMS.find(
    (s) => s.id === 'horticulture-apiculture'
  )!;

  const rfResult = evaluateIntegratedSystem(
    riceFishSpec,
    profile.farmer,
    profile.farms,
    profile.context
  );
  assert.equal(rfResult.status, 'incompatible');
  assert.ok(rfResult.failedConstraints.length >= 1);

  const apiResult = evaluateIntegratedSystem(
    apicultureSpec,
    profile.farmer,
    profile.farms,
    profile.context
  );
  assert.equal(apiResult.status, 'incompatible');
});

test('Incomplete farmer profile returns needs_more_information instead of passing or failing', () => {
  const profile = EXAMPLE_PROFILES[2];
  const riceFishSpec = INTEGRATED_SYSTEMS.find((s) => s.id === 'rice-fish')!;

  const result = evaluateIntegratedSystem(
    riceFishSpec,
    profile.farmer,
    profile.farms,
    profile.context
  );

  assert.equal(result.status, 'needs_more_information');
  assert.ok(result.missingInformation.includes('waterAvailability'));
  assert.ok(result.missingInformation.includes('pesticideIntensity'));
  assert.equal(result.scoreBreakdown, null);
});
