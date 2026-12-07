# Integrated Farming Intelligence — Rule Engine & Evidence Documentation

## 1. Evidence & Verification Classification

Every integrated farming system in `src/data/integratedFarmingData.ts` carries an `EvidenceMetadata` record:

- **`established`**: Supported by FAO/ICAR/IRRI guidelines and widespread multi-region field validation.
- **`conditional`**: Scientifically supported, but viability depends heavily on local biosecurity, infrastructure, or management discipline.
- **`expert_verification_required`**: Requires local agronomic, economic, or infrastructure (e.g., power grid) verification before recommendation.

## 2. Catalogue Rules & Evidence Status

| System ID | Name | Evidence Status | Hard Constraints (Stage 1) |
| :--- | :--- | :--- | :--- |
| `rice-fish` | Rice-Fish Integrated Farming | `established` | `waterAvailability` in `['Seasonal', 'Perennial']`; `pesticideIntensity <= 'low'` |
| `rice-fish-duck` | Rice-Fish-Duck Farming | `conditional` | `waterAvailability` in `['Seasonal', 'Perennial']`; `pesticideIntensity <= 'low'`; requires `perimeter_netting` |
| `crop-livestock` | Crop-Livestock Integration | `established` | Requires `waterAvailability` context |
| `dairy-vegetable` | Dairy-Vegetable Farming | `established` | `waterAvailability` in `['Seasonal', 'Perennial']` |
| `poultry-fish` | Poultry-Fish Integration | `conditional` | `waterAvailability === 'Perennial'`; requires `fish_pond` |
| `fish-duck` | Fish-Duck Integration | `established` | `waterAvailability === 'Perennial'`; requires `fish_pond` |
| `horticulture-apiculture` | Horticulture-Apiculture Integration | `established` | `pesticideIntensity <= 'low'` |
| `crop-mushroom` | Crop-Mushroom Integration | `established` | Requires `shaded_shed` |
| `crop-vermicompost` | Crop-Vermicompost Integration | `established` | `pesticideIntensity <= 'moderate'` |
| `agroforestry-crop` | Agroforestry-Crop Integration | `established` | `minAcreage >= 0.5` |
| `aquaponics` | Aquaculture-Hydroponics (Aquaponics) | `expert_verification_required` | `waterAvailability === 'Perennial'`; requires `reliable_power` |
| `horticulture-livestock` | Integrated Horticulture-Livestock | `conditional` | Requires `waterAvailability` context |

## 3. Two-Stage Evaluation Methodology

1. **Stage 1 (Hard Constraints & Missing Data):**
   - If any `requiredContextFields` is missing, returns `status: 'needs_more_information'` with `missingInformation[]` (never silently passes or fails).
   - If any hard constraint fails, returns `status: 'incompatible'` with `failedConstraints[]`.
2. **Stage 2 (Transparent Structural Score, 0–100):**
   - **Resource Synergy (40 pts):** Byproduct or primary crop alignment.
   - **Environmental Fit (30 pts):** Water availability alignment.
   - **Infrastructure Fit (20 pts):** Existing farm infrastructure.
   - **Objective Alignment (10 pts):** Stated farmer goals.
   - **Disclaimer:** Explicitly states that the score is a structural fit metric and **not** a probability of farming or financial success.

## 4. Example Farmer Profiles (`EXAMPLE_PROFILES`)

1. **Ramesh Patil (Compatible Irrigated Paddy):** `Seasonal` water, `low` pesticide, `Paddy straw`, `shaded_shed` → Compatible with `rice-fish`, `crop-mushroom`, `crop-vermicompost`, etc.
2. **Suresh Verma (Incompatible High-Pesticide Rainfed):** `Rainfed` + `high` pesticide → Fails `rice-fish` and `horticulture-apiculture`.
3. **Anita Devi (Incomplete Profile):** Missing `waterAvailability`, `pesticideIntensity`, `existingInfrastructure` → Returns `needs_more_information`.
