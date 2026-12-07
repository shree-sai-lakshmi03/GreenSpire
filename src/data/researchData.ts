import { ResearchMonograph } from '../types';

export const RESEARCH_MONOGRAPHS: ResearchMonograph[] = [
  {
    id: 'res-early-blight',
    title: 'Epidemiology & Integrated Control of Early Blight (Alternaria solani)',
    category: 'Plant Diseases',
    readMinutes: 9,
    updatedYear: '2026',
    abstract:
      'Mechanistic review of conidial dispersal, concentric lesion necrotrophy, and host-microclimate thresholds in Solanaceae production.',
    scientificExplanation:
      'Alternaria solani is a necrotrophic fungal pathogen producing cell-wall degrading enzymes and host-selective toxins (alternaric acid, solanapyrone) that trigger programmed cell death ahead of advancing hyphae, producing hallmark concentric rings bounded by leaf veins.',
    causesAndFactors: [
      'Overwintering chlamydospores and mycelium in infected crop debris or solanaceous weeds.',
      'Free moisture or leaf wetness lasting > 6 hours at 24–29°C.',
      'High fruit load or nitrogen deficiency accelerating lower-leaf senescence.',
    ],
    symptomsAndIdentification: [
      'Dark brown circular lesions (3–12 mm) with concentric target-board ridges.',
      'Distinct chlorotic yellow halo due to fungal toxin diffusion.',
      'Progresses acropetally from oldest lower foliage toward upper canopy.',
    ],
    affectedCrops: ['Tomato', 'Potato', 'Eggplant', 'Bell Pepper'],
    environmentalConditions:
      'Favored by alternating wet nights and warm days (22–28°C), relative humidity > 75%, and overhead rain splash.',
    preventionMethods: [
      'Enforce 3-year non-solanaceous crop rotation and bury or remove post-harvest vines.',
      'Apply 5–8 cm organic straw mulch to block soil-borne conidial splash.',
      'Maintain balanced K and N nutrition to delay premature leaf senescence.',
    ],
    managementStrategies: [
      'Prune infected lower leaves during dry midday conditions with sanitized shears.',
      'Rotate Bacillus subtilis bio-fungicides with OMRI copper octanoate before rain events.',
      'Switch overhead irrigation to early-morning sub-canopy drip.',
    ],
    practicalFieldApplications:
      'Begin weekly scouting of lower canopy nodes when cumulative degree-days exceed 350 and relative humidity stays above 72% for two consecutive mornings.',
    researchFindings:
      'Multi-season trials show combining straw mulch with morning drip irrigation reduces lower-canopy lesion severity by 54–68% while cutting fungicide applications by 40%.',
    citations: [
      'Rotem, J. (1994). The Genus Alternaria: Biology, Epidemiology, and Pathogenicity. APS Press.',
      'Adhikari, P. et al. (2017). Early blight management in tomato: integrated bio-control & mulch dynamics. Crop Protection, 98, 41–50.',
    ],
    relatedIds: ['res-drip-physics', 'res-climate-spore'],
  },
  {
    id: 'res-ipm-pests',
    title: 'Integrated Pest Management & Vector Control in Vegetable Canopies',
    category: 'Pest Management',
    readMinutes: 8,
    updatedYear: '2026',
    abstract:
      'Ecological thresholds, beneficial insect conservation, and anti-resistance rotation strategies for aphids, whiteflies, and thrips.',
    scientificExplanation:
      'Sap-sucking arthropods cause both direct phloem depletion and secondary viral transmission (TYLCV, TSWV). Integrated Pest Management (IPM) relies on economic injury thresholds rather than calendar spraying to preserve natural predator-prey ratios.',
    causesAndFactors: [
      'Excessive soluble nitrogen producing succulent, low-silica vegetative flushes.',
      'Broad-spectrum pyrethroid overuse eliminating parasitic wasps and lacewings.',
      'Warm dry winds migrating vectors from bordering weed hosts.',
    ],
    symptomsAndIdentification: [
      'Upward leaf curling, sticky honeydew, and black sooty mold colonization.',
      'Silvery stippling and necrotic rings on young leaves (thrips feeding).',
      'Small entry holes or frass trails near fruit calyxes.',
    ],
    affectedCrops: ['Tomato', 'Bell Pepper', 'Sweet Corn', 'Cucurbits'],
    environmentalConditions:
      'Rapid exponential reproduction occurs between 25–32°C under dry canopy microclimates.',
    preventionMethods: [
      'Establish insectary hedgerows (alyssum, marigold, buckwheat) to sustain hoverflies and lady beetles.',
      'Deploy reflective UV-mulches in early vegetative stage to disorient landing aphids.',
      'Install 50-mesh exclusion netting on greenhouse vents.',
    ],
    managementStrategies: [
      'Monitor yellow/blue sticky traps twice weekly to detect economic thresholds.',
      'Release Encarsia formosa or Orius insidiosus at first nymph detection.',
      'Use targeted insecticidal potassium salts or Beauveria bassiana at dusk.',
    ],
    practicalFieldApplications:
      'Count nymphs on 20 random leaves per plot; intervene biologically when counts exceed 5 whitefly nymphs or 10 aphids per leaflet.',
    researchFindings:
      'Habitat strips adjacent to pepper plots increased natural parasitism rates by 3.2x and reduced synthetic insecticide sprays by 62%.',
    citations: [
      'Kogan, M. (1998). Integrated Pest Management: Historical Perspectives and Contemporary Developments. Annual Review of Entomology, 43.',
      'Gurr, G. M. et al. (2016). Multi-country evidence that diversifying rice and vegetable landscapes suppresses pests. Nature Plants, 2.',
    ],
    relatedIds: ['res-sustainable-soil', 'res-early-blight'],
  },
  {
    id: 'res-soil-ec-ph',
    title: 'Soil pH Buffering, Cation Exchange Capacity & Root-Zone EC Dynamics',
    category: 'Soil Science',
    readMinutes: 10,
    updatedYear: '2026',
    abstract:
      'How rhizosphere pH, organic carbon, and electrical conductivity regulate nutrient bioavailability and suppress soil-borne pathogens.',
    scientificExplanation:
      'Soil pH controls hydrogen ion activity and mineral solubility. Outside 6.0–6.8, phosphorus precipitates with iron/aluminum (acidic) or calcium (alkaline), while high Electrical Conductivity (> 2.5 dS/m) elevates osmotic pressure, starving roots of water even in moist soil.',
    causesAndFactors: [
      'Long-term ammonium fertilizer acidification lowering pH below 5.8.',
      'Poor drainage and saline irrigation water accumulating dissolved salts.',
      'Low organic carbon (< 1.5%) reducing cation exchange buffering.',
    ],
    symptomsAndIdentification: [
      'Interveinal chlorosis on new leaves at high pH (> 7.4) due to Fe/Mn lockup.',
      'Purplish lower leaves at low pH (< 5.6) indicating phosphorus fixation.',
      'Tip burn and stunted root hairs when root-zone EC spikes.',
    ],
    affectedCrops: ['Heirloom Tomatoes', 'Winter Wheat', 'Sweet Corn', 'Bell Peppers'],
    environmentalConditions:
      'Salt accumulation intensifies during hot, high-evaporation periods without periodic leaching fractions.',
    preventionMethods: [
      'Apply composted organic matter annually to raise CEC and buffer pH swings.',
      'Test irrigation water EC and sodium adsorption ratio before each season.',
      'Use split fertigation rather than heavy granular salt applications.',
    ],
    managementStrategies: [
      'Incorporate agricultural dolomitic lime for acidic soils (< 5.8 pH) based on buffer pH test.',
      'Apply elemental sulfur or organic acids gradually when pH exceeds 7.5.',
      'Schedule controlled deep leaching irrigation if EC rises above crop tolerance.',
    ],
    practicalFieldApplications:
      'Sample 15–20 soil cores at 0–20 cm depth across each uniform management zone every 6 months and calibrate EC probes in KCl reference solution.',
    researchFindings:
      'Increasing soil organic carbon by 1% improves plant-available water capacity by ~16–20 mm per 30 cm root depth and stabilizes nutrient uptake.',
    citations: [
      'Brady, N. C., & Weil, R. R. (2016). The Nature and Properties of Soils (15th ed.). Pearson.',
      'Marschner, P. (2012). Marschner’s Mineral Nutrition of Higher Plants (3rd ed.). Academic Press.',
    ],
    relatedIds: ['res-crop-nutrition', 'res-sustainable-soil'],
  },
  {
    id: 'res-drip-physics',
    title: 'Precision Drip Hydraulics, Evapotranspiration & Canopy Wetness Control',
    category: 'Irrigation Science',
    readMinutes: 8,
    updatedYear: '2026',
    abstract:
      'Linking FAO-56 crop coefficients (Kc), soil matric potential, and drip timing to cut fungal pressure and conserve water.',
    scientificExplanation:
      'Crop water demand equals Reference Evapotranspiration (ETo) multiplied by growth-stage Crop Coefficient (Kc). Delivering water sub-surface or at ground level during early morning meets transpiration demand without creating nighttime foliar dew persistence.',
    causesAndFactors: [
      'Evening or night sprinkler cycles extending leaf wetness past 8–10 hours.',
      'Fixed timer schedules ignoring rainfall events or sandy soil drainage rates.',
      'Emitter clogging creating uneven root-zone moisture stress.',
    ],
    symptomsAndIdentification: [
      'Midday wilting despite wet topsoil (root hypoxia from over-irrigation).',
      'Blossom-end rot in tomatoes/peppers triggered by erratic moisture fluctuations.',
      'Increased fungal sporulation along high-humidity sprinkler edges.',
    ],
    affectedCrops: ['Tomatoes', 'Bell Peppers', 'Sweet Corn', 'Orchards'],
    environmentalConditions:
      'High vapor pressure deficit (VPD) afternoons increase transpiration; humid mornings require minimal canopy disturbance.',
    preventionMethods: [
      'Use pressure-compensating drip emitters spaced to match soil lateral wetting width.',
      'Install inline 120-mesh filtration and flush drip laterals monthly.',
      'Integrate rain gauges and soil moisture sensors to skip unnecessary cycles.',
    ],
    managementStrategies: [
      'Irrigate between 05:30 and 08:30 so foliage dries rapidly after sunrise.',
      'Reduce applied volume by 80–100% of effective rainfall (> 5 mm events).',
      'Maintain root-zone moisture within 50–65% of field capacity.',
    ],
    practicalFieldApplications:
      'For fruiting tomatoes in loamy soil under 24°C highs, apply ~4.2 mm/day via pulsed drip rather than single saturating floods.',
    researchFindings:
      'Weather-adjusted drip scheduling saves 28–38% water compared to fixed sprinkler timers and cuts foliar blight incidence by over half.',
    citations: [
      'Allen, R. G., Pereira, L. S., Raes, D., & Smith, M. (1998). Crop Evapotranspiration (FAO Irrigation and Drainage Paper 56).',
      'Lamm, F. R., Ayars, J. E., & Nakayama, F. S. (2007). Microirrigation for Crop Production. Elsevier.',
    ],
    relatedIds: ['res-early-blight', 'res-iot-telemetry'],
  },
  {
    id: 'res-crop-nutrition',
    title: 'Macronutrient & Micronutrient Diagnostics: N-P-K and Calcium Transport',
    category: 'Crop Nutrition',
    readMinutes: 9,
    updatedYear: '2026',
    abstract:
      'Differentiating mobile vs. immobile nutrient deficiencies from viral and fungal foliar symptoms.',
    scientificExplanation:
      'Mobile nutrients (N, P, K, Mg) translocate from older leaves to active meristems, showing symptoms first on lower foliage. Immobile nutrients (Ca, B, Fe) depend on xylem transpiration flow and express deficiencies in young tips and developing fruit.',
    causesAndFactors: [
      'Leaching of mobile nitrate during heavy spring rainfall.',
      'Antagonism where excess potassium suppresses magnesium and calcium uptake.',
      'Cool soil (< 14°C) restricting root phosphorus interception.',
    ],
    symptomsAndIdentification: [
      'Uniform yellowing of oldest leaves in V-shaped patterns (Nitrogen deficiency).',
      'Marginal leaf scorching on older blades (Potassium deficiency).',
      'Sunken leathery dark patch at blossom end of tomato/pepper fruit (Calcium transport failure).',
    ],
    affectedCrops: ['Sweet Corn', 'Tomato', 'Winter Wheat', 'Bell Pepper'],
    environmentalConditions:
      'High humidity slows transpiration, limiting calcium delivery to fast-growing fruit even when soil calcium is adequate.',
    preventionMethods: [
      'Apply phosphorus close to the root zone at planting when soils are cool.',
      'Balance K:Mg:Ca base saturation ratios on soil laboratory reports.',
      'Use cover crops (crimson clover, vetch) to retain soluble nitrates.',
    ],
    managementStrategies: [
      'Apply split nitrogen side-dressings aligned with rapid vegetative/stem elongation.',
      'Correct acute micronutrient deficits with chelated foliar sprays at dawn.',
      'Stabilize irrigation moisture to sustain continuous calcium xylem flux.',
    ],
    practicalFieldApplications:
      'Always verify leaf yellowing distribution (bottom-up vs. top-down) and soil pH before applying corrective fertilizer.',
    researchFindings:
      'Split-dose fertigation increases nitrogen use efficiency from ~45% to > 72% while reducing nitrate groundwater leaching.',
    citations: [
      'Havlin, J. L. et al. (2014). Soil Fertility and Fertilizers (8th ed.). Pearson.',
      'White, P. J., & Broadley, M. R. (2003). Calcium in plants. Annals of Botany, 92(4), 487–511.',
    ],
    relatedIds: ['res-soil-ec-ph', 'res-growth-stages'],
  },
  {
    id: 'res-sustainable-soil',
    title: 'Regenerative Cover Cropping, Microbial Diversity & Disease Suppression',
    category: 'Sustainable Agriculture',
    readMinutes: 7,
    updatedYear: '2026',
    abstract:
      'Harnessing rhizosphere microbiomes, mycorrhizal symbioses, and multi-species cover crops to build resilient agroecosystems.',
    scientificExplanation:
      'Diverse root exudates nourish beneficial Trichoderma, Pseudomonas, and arbuscular mycorrhizal fungi (AMF), which outcompete pathogens for carbon and induce Systemic Acquired Resistance (SAR) in crop roots.',
    causesAndFactors: [
      'Continuous monoculture depleting antagonistic soil microbial guilds.',
      'Frequent deep inversion tillage destroying fungal hyphal networks.',
      'Bare winter fallow exposing topsoil to crusting and erosion.',
    ],
    symptomsAndIdentification: [
      'Compacted plow-pan layers with poor water infiltration after rain.',
      'Slow residue breakdown and recurring root-rot patches.',
      'Declining earthworm counts and low soil aggregate stability.',
    ],
    affectedCrops: ['All Field & Horticultural Crops'],
    environmentalConditions:
      'Warm moist soils (18–26°C) maximize cover crop biomass and microbial colonization.',
    preventionMethods: [
      'Seed winter rye + hairy vetch or mustard bio-fumigant mixes between cash crops.',
      'Adopt strip-till or minimum-till bed preparation to preserve fungal hyphae.',
      'Inoculate compost teas and transplant plugs with Trichoderma harzianum.',
    ],
    managementStrategies: [
      'Terminate cover crops cleanly 2–3 weeks before transplanting to prevent nitrogen tie-up.',
      'Maintain permanent vegetative filter strips along drainage ditches.',
    ],
    practicalFieldApplications:
      'Rotate brassica cover crops prior to potato or tomato plantings to naturally suppress Verticillium and root-knot nematodes.',
    researchFindings:
      'Long-term reduced-till + cover-cropped systems exhibit 35–48% higher microbial biomass carbon and significantly lower damping-off losses.',
    citations: [
      'van Bruggen, A. H. C., & Finckh, M. R. (2016). Plant diseases and management approaches in organic farming systems. Annual Review of Phytopathology, 54.',
      'Lal, R. (2020). Regenerative agriculture for food and climate. Journal of Soil and Water Conservation, 75(5).',
    ],
    relatedIds: ['res-soil-ec-ph', 'res-ipm-pests'],
  },
  {
    id: 'res-climate-spore',
    title: 'Microclimate Forecasting & Airborne Spore Risk Modeling Under Climate Volatility',
    category: 'Climate & Agriculture',
    readMinutes: 8,
    updatedYear: '2026',
    abstract:
      'Quantifying dew-point depression, nighttime leaf wetness, and wind-borne pathogen spread across agricultural valleys.',
    scientificExplanation:
      'Many fungal and oomycete pathogens (Puccinia rusts, Phytophthora, Alternaria) exhibit sharp non-linear infection curves governed by temperature-wetness degree hours and wind-trajectory dispersion across regional farms.',
    causesAndFactors: [
      'Warmer nights narrowing dew-point spread and extending foliar moisture.',
      'Extreme rainfall bursts causing root anoxia and splash dispersal.',
      'Heatwaves above 34°C inducing pollen sterility during flowering.',
    ],
    symptomsAndIdentification: [
      'Sudden regional outbreaks appearing simultaneously across downwind farms.',
      'Blossom drop or sunscald lesions following rapid heat spikes.',
      'Leaf rolling and stomatal closure during high VPD afternoons.',
    ],
    affectedCrops: ['Winter Wheat', 'Tomato', 'Sweet Corn', 'Bell Pepper'],
    environmentalConditions:
      'Dew-point depression < 2°C overnight combined with 10–15 km/h valley breezes.',
    preventionMethods: [
      'Orient crop rows parallel to prevailing morning winds to speed canopy drying.',
      'Use shade cloth (30%) on sensitive fruiting peppers during > 33°C heat advisories.',
      'Monitor regional 20 km disease alerts to trigger pre-emptive scouting.',
    ],
    managementStrategies: [
      'Apply protective bio-fungicides ahead of forecasted 3-day humid troughs.',
      'Pulse brief midday cooling mist only in high-heat non-blight conditions.',
    ],
    practicalFieldApplications:
      'Track Greenspire’s Fungal Risk indicator; whenever 48-hour relative humidity averages > 74% at 18–26°C, inspect windward plot borders immediately.',
    researchFindings:
      'Regional early-warning networks connected to microclimate models reduce epidemic crop loss by up to 41% compared to reactive farm-by-farm scouting.',
    citations: [
      'Garrett, K. A. et al. (2016). Climate change effects on plant disease: genomes to ecosystems. Annual Review of Phytopathology, 44.',
      'Savary, S. et al. (2019). The global burden of pathogens and pests on major food crops. Nature Ecology & Evolution, 3.',
    ],
    relatedIds: ['res-early-blight', 'res-iot-telemetry'],
  },
  {
    id: 'res-growth-stages',
    title: 'Phenological Growth Stages: Critical Yield Windows from Germination to Harvest',
    category: 'Crop Growth & Development',
    readMinutes: 7,
    updatedYear: '2026',
    abstract:
      'Aligning water, nutrition, and disease defense with germination, vegetative, flowering, fruiting, and harvest phenology.',
    scientificExplanation:
      'Crop sensitivity to biotic and abiotic stress varies dramatically across phenophases. Moisture deficit during flowering causes irreversible ovule abortion, whereas excess nitrogen during fruiting redirects photosynthates from fruit sugars to excess foliage.',
    causesAndFactors: [
      'Applying vegetative high-N ratios during reproductive flower set.',
      'Skipping moisture checks during pollination and early fruit swell.',
      'Delayed harvest increasing post-mature fruit rot susceptibility.',
    ],
    symptomsAndIdentification: [
      'Delayed emergence or damping-off in cool compacted seedbeds.',
      'Tall, dark-green lush vines with sparse blossoms (nitrogen excess).',
      'Small, poorly filled ears or uneven fruit ripening.',
    ],
    affectedCrops: ['Sweet Corn', 'Heirloom Tomatoes', 'Winter Wheat', 'Bell Peppers'],
    environmentalConditions:
      'Growing Degree Days (GDD) dictate transition speed across each phenophase.',
    preventionMethods: [
      'Record exact planting dates and track cumulative GDD per plot.',
      'Shift fertilizer N:K ratio from nitrogen-dominant (vegetative) to potassium-rich (flowering/fruiting).',
    ],
    managementStrategies: [
      'Protect flag leaves in wheat and ear leaves in corn during grain fill—they supply > 70% of yield carbohydrates.',
      'Schedule gentle morning irrigation during peak flowering to prevent pollen desiccation.',
    ],
    practicalFieldApplications:
      'Use Greenspire’s Crop Growth Calendar to trigger stage-transition checklists automatically for every registered farm plot.',
    researchFindings:
      'Stage-synchronized nutrient and water scheduling boosts marketable fruit grade-A percentage by 18–24%.',
    citations: [
      'Taiz, L., Zeiger, E., Møller, I. M., & Murphy, A. (2015). Plant Physiology and Development (6th ed.). Sinauer.',
      'Ritchie, S. W., Hanway, J. J., & Benson, G. O. (1993). How a Corn Plant Develops. Iowa State University Extension.',
    ],
    relatedIds: ['res-crop-nutrition', 'res-drip-physics'],
  },
  {
    id: 'res-iot-telemetry',
    title: 'Edge Computer Vision & ESP32 LoRaWAN Sensor Fusion in Smart Farms',
    category: 'Agricultural Technology',
    readMinutes: 8,
    updatedYear: '2026',
    abstract:
      'Integrating low-power ESP32 soil/climate telemetry nodes with AI leaf pathology models for closed-loop crop protection.',
    scientificExplanation:
      'Single-modality sensors miss context: capacitive moisture probes measure dielectric permittivity in soil, while convolutional/vision models detect foliar symptoms. Fusing real-time JSON telemetry from ESP32 nodes with leaf imaging slashes false-positive diagnoses.',
    causesAndFactors: [
      'Uncalibrated capacitive soil probes drifting in high-clay or saline soils.',
      'LoRa packet drops during dense mid-season canopy growth.',
      'Power brownouts on solar-charged field microcontrollers.',
    ],
    symptomsAndIdentification: [
      'Flatlined or 0% / 100% stuck moisture readings indicating probe disconnection.',
      'Sudden erratic spikes during lightning or wet connector shorts.',
    ],
    affectedCrops: ['Precision Monitored Farms & Greenhouses'],
    environmentalConditions:
      'IP65 weatherproof enclosures and elevated antennas preserve line-of-sight above 1.8 m crop canopies.',
    preventionMethods: [
      'Calibrate capacitive sensors per soil texture (sandy vs. clay) before burying at 15 cm root depth.',
      'Configure watchdog timers and deep-sleep telemetry intervals (15–30 min) on ESP32 nodes.',
    ],
    managementStrategies: [
      'Set automated out-of-range alerts (e.g., moisture < 28% or > 88%, temp > 38°C).',
      'Cross-verify AI expert queue reviews against local sensor logs.',
    ],
    practicalFieldApplications:
      'POST JSON packets `{ "nodeId": "esp32-a1", "moisture": 59, "tempC": 23.1, "humidity": 76 }` from your ESP32 gateway to Greenspire’s telemetry endpoint.',
    researchFindings:
      'Sensor-fused vision systems achieve 12–17% higher early-intervention accuracy than standalone leaf classifiers.',
    citations: [
      'Kamilaris, A., & Prenafeta-Boldú, F. X. (2018). Deep learning in agriculture: A survey. Computers and Electronics in Agriculture, 147.',
      'Tzounis, A. et al. (2017). Internet of Things in agriculture, recent advances and future challenges. Biosystems Engineering, 164.',
    ],
    relatedIds: ['res-climate-spore', 'res-drip-physics'],
  },
];
