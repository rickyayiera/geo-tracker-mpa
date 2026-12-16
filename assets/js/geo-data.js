/**
 * PoW Indicators Group — Global Development & Blended Finance Dataset
 * Comprehensive geospatial, SDG impact, financial structure, and IoT telemetry data.
 */

window.GeoData = {
  // Key Institutional KPIs
  globalMetrics: {
    totalCommitment: '$38.4B',
    privateCapitalMobilized: '$18.9B',
    activeOperations: 47,
    beneficiariesReached: '14.8M',
    co2AbatementTonnes: '4.2M t/yr',
    sdgCoverageScore: '94.2%',
    catalyticMultiplier: '3.4x'
  },

  // Regional Focus Jurisdictions
  regions: [
    {
      id: 'east-africa',
      name: 'East African Community (EAC)',
      code: 'EAC',
      center: [0.3476, 35.0],
      zoom: 6,
      score: 'A',
      deliveryRate: 88,
      capitalDeployed: '$12.4B',
      privateLeverage: '3.6x',
      activeProgrammes: 18,
      color: '#0071bc',
      sdgs: [6, 7, 9, 13],
      polygon: [
        [5.0, 29.5],
        [4.8, 41.5],
        [-11.5, 40.5],
        [-11.0, 30.0],
        [-1.0, 29.0],
        [5.0, 29.5]
      ]
    },
    {
      id: 'west-africa',
      name: 'West Africa Power & Trade Corridor (ECOWAS)',
      code: 'ECOWAS',
      center: [7.5, -0.5],
      zoom: 6,
      score: 'B+',
      deliveryRate: 74,
      capitalDeployed: '$9.8B',
      privateLeverage: '2.8x',
      activeProgrammes: 14,
      color: '#ff9e1b',
      sdgs: [7, 8, 9, 11],
      polygon: [
        [14.0, -17.5],
        [14.0, 10.0],
        [4.0, 8.5],
        [4.0, -10.0],
        [10.0, -16.0],
        [14.0, -17.5]
      ]
    },
    {
      id: 'southern-africa',
      name: 'Southern Africa Just Energy Transition (SADC)',
      code: 'SADC',
      center: [-22.0, 25.0],
      zoom: 5,
      score: 'B',
      deliveryRate: 68,
      capitalDeployed: '$8.6B',
      privateLeverage: '4.1x',
      activeProgrammes: 9,
      color: '#059669',
      sdgs: [7, 8, 13],
      polygon: [
        [-15.0, 12.0],
        [-15.0, 36.0],
        [-35.0, 32.0],
        [-35.0, 18.0],
        [-22.0, 14.0],
        [-15.0, 12.0]
      ]
    },
    {
      id: 'horn-of-africa',
      name: 'Horn of Africa Climate Resilience Belt',
      code: 'HOA',
      center: [8.0, 42.0],
      zoom: 6,
      score: 'A-',
      deliveryRate: 91,
      capitalDeployed: '$7.6B',
      privateLeverage: '2.2x',
      activeProgrammes: 6,
      color: '#00a3e0',
      sdgs: [1, 2, 6, 13],
      polygon: [
        [15.0, 36.0],
        [12.0, 51.5],
        [-1.5, 42.0],
        [3.5, 36.0],
        [15.0, 36.0]
      ]
    }
  ],

  // Specific PoW Indicators Signature Operations
  programmes: [
    {
      id: 'WB-KE-042',
      name: 'Great Rift Geothermal & Clean Grid Expansion',
      institution: 'PoW Indicators (IDA)',
      instrument: 'Blended Debt + Equity',
      region: 'east-africa',
      country: 'Kenya',
      city: 'Olkaria / Naivasha',
      lat: -0.8872,
      lng: 36.3125,
      status: 'on-track',
      priority: 'high',
      completion: 86,
      capitalTotal: '$420,000,000',
      idaConcessional: '$180,000,000',
      powEquity: '$90,000,000',
      privateCommercial: '$150,000,000',
      budgetUsed: 78,
      beneficiariesTarget: 3200000,
      beneficiariesReached: 2840000,
      leadOfficer: 'Dr. Naomi Ndung’u',
      lastUpdate: '2026-08-20T11:45:00Z',
      sdgPrimary: 7,
      sdgs: [7, 9, 13],
      iotTelemetry: {
        metricLabel: 'Clean Energy Generated',
        liveValue: '348.5 MW',
        co2Saved: '540,000 t CO2e/yr',
        sensorStatus: 'Active & Synchronized'
      },
      description: 'Harnessing subterranean steam along the Great Rift fault line to supply reliable, low-cost green baseload power to Eastern Africa.',
      milestones: [
        { name: 'Drilling of 14 High-Yield Production Wells', status: 'completed' },
        { name: 'Steam Gathering Infrastructure & Turbine Units', status: 'completed' },
        { name: 'Regional High-Voltage Grid Synchronization', status: 'in-progress' },
        { name: 'Carbon Credit Verification & Issuance', status: 'pending' }
      ],
      recentNote: 'Unit 5 turbine synchronized 18 days ahead of schedule; zero environmental non-conformities reported.'
    },
    {
      id: 'POW-RW-019',
      name: 'Kigali Agribusiness Tech & Cold-Chain Corridor',
      institution: 'Private Sector Window',
      instrument: 'Equity & Sustainability-Linked Loan',
      region: 'east-africa',
      country: 'Rwanda',
      city: 'Kigali',
      lat: -1.9441,
      lng: 30.0619,
      status: 'on-track',
      priority: 'medium',
      completion: 92,
      capitalTotal: '$85,000,000',
      idaConcessional: '$20,000,000',
      powEquity: '$35,000,000',
      privateCommercial: '$30,000,000',
      budgetUsed: 84,
      beneficiariesTarget: 480000,
      beneficiariesReached: 462000,
      leadOfficer: 'Jean-Luc Habimana',
      lastUpdate: '2026-08-19T14:20:00Z',
      sdgPrimary: 2,
      sdgs: [1, 2, 8, 12],
      iotTelemetry: {
        metricLabel: 'Cold Storage Efficiency',
        liveValue: '99.4% Uptime',
        co2Saved: '18,500 t Food Waste Avoided',
        sensorStatus: '128 IoT Sensors Connected'
      },
      description: 'Solar-powered smart cold chain aggregation hubs and mobile logistics connecting 65,000 smallholder farmer cooperatives to international markets.',
      milestones: [
        { name: 'Deployment of 24 Solar Cold Hubs', status: 'completed' },
        { name: 'IoT Micro-Telemetry Soil & Weather App Integration', status: 'completed' },
        { name: 'Export Logistics Integration via Kigali Special Zone', status: 'completed' },
        { name: 'Full Regional Cooperative Expansion Audit', status: 'in-progress' }
      ],
      recentNote: 'Farmer post-harvest loss slashed from 34% to 4.2%; farmer net household incomes grew by 28%.'
    },
    {
      id: 'WB-TZ-031',
      name: 'Dar es Salaam Coastal WASH & Desalination Grid',
      institution: 'PoW Indicators (IBRD/IDA)',
      instrument: 'Sovereign Concessional Loan',
      region: 'east-africa',
      country: 'Tanzania',
      city: 'Dar es Salaam',
      lat: -6.7924,
      lng: 39.2083,
      status: 'behind',
      priority: 'critical',
      completion: 42,
      capitalTotal: '$260,000,000',
      idaConcessional: '$160,000,000',
      powEquity: '$0',
      privateCommercial: '$100,000,000',
      budgetUsed: 89,
      beneficiariesTarget: 1800000,
      beneficiariesReached: 710000,
      leadOfficer: 'Fatuma Mbeki',
      lastUpdate: '2026-08-18T16:00:00Z',
      sdgPrimary: 6,
      sdgs: [6, 11, 13],
      iotTelemetry: {
        metricLabel: 'Clean Potable Water Flow',
        liveValue: '85,000 m³/day',
        co2Saved: 'Desalination Power Efficiency 3.2 kWh/m³',
        sensorStatus: 'Pressure Sensor Variance Alert'
      },
      description: 'Climate-resilient coastal water filtration and brackish groundwater replenishment serving flood-vulnerable urban districts.',
      milestones: [
        { name: 'Environmental & Maritime Hydrology Survey', status: 'completed' },
        { name: 'Deep Sea Intake & Subsoil Reinforcement', status: 'behind' },
        { name: 'Reverse Osmosis Modular Treatment Facility', status: 'at-risk' },
        { name: 'District Secondary Distribution Mains', status: 'pending' }
      ],
      recentNote: 'Subsoil coastal sand instability necessitated geotechnical foundation redesign; additional $14M contingency unlocked.'
    },
    {
      id: 'POW-GH-012',
      name: 'Accra Green Tech Industrial Park & Solar Rooftop',
      institution: 'PoW Indicators & Green Climate Fund',
      instrument: 'Green Bond & Senior Debt',
      region: 'west-africa',
      country: 'Ghana',
      city: 'Accra / Tema',
      lat: 5.6037,
      lng: -0.1870,
      status: 'completed',
      priority: 'low',
      completion: 100,
      capitalTotal: '$115,000,000',
      idaConcessional: '$25,000,000',
      powEquity: '$45,000,000',
      privateCommercial: '$45,000,000',
      budgetUsed: 96,
      beneficiariesTarget: 350000,
      beneficiariesReached: 382000,
      leadOfficer: 'Kwame Mensah',
      lastUpdate: '2026-08-15T09:30:00Z',
      sdgPrimary: 9,
      sdgs: [7, 8, 9, 12],
      iotTelemetry: {
        metricLabel: 'Rooftop Solar Peak Output',
        liveValue: '42.0 MWp',
        co2Saved: '62,000 t CO2e/yr',
        sensorStatus: 'Online / Edge Computing Verified'
      },
      description: 'Developing EDGE-certified industrial facilities powered by zero-carbon distributed solar arrays and circular water treatment.',
      milestones: [
        { name: 'Site Preparation & Land Remediation', status: 'completed' },
        { name: 'EDGE-Certified Green Factory Warehousing', status: 'completed' },
        { name: 'Solar Rooftop & 20MWh Battery Storage', status: 'completed' },
        { name: 'Commercial Anchor Tenant Commissioning', status: 'completed' }
      ],
      recentNote: 'Achieved 100% occupancy with international light-manufacturing firms; created 4,200 permanent green jobs.'
    },
    {
      id: 'WB-NG-055',
      name: 'Lagos Clean Renewable Distributed Microgrids',
      institution: 'PoW Indicators',
      instrument: 'Blended Concessional Facility',
      region: 'west-africa',
      country: 'Nigeria',
      city: 'Lagos',
      lat: 6.5244,
      lng: 3.3792,
      status: 'at-risk',
      priority: 'high',
      completion: 64,
      capitalTotal: '$350,000,000',
      idaConcessional: '$150,000,000',
      powEquity: '$80,000,000',
      privateCommercial: '$120,000,000',
      budgetUsed: 81,
      beneficiariesTarget: 2400000,
      beneficiariesReached: 1540000,
      leadOfficer: 'Chidi Nnamdi',
      lastUpdate: '2026-08-19T17:15:00Z',
      sdgPrimary: 7,
      sdgs: [7, 8, 11, 13],
      iotTelemetry: {
        metricLabel: 'Microgrid Battery Storage',
        liveValue: '85 MWh Deployed',
        co2Saved: '142,000 t Diesel Replaced',
        sensorStatus: 'Tariff Automation Online'
      },
      description: 'Replacing polluting diesel generators across dense commercial markets with solar PV, smart metering, and battery energy storage systems.',
      milestones: [
        { name: 'Phase 1 - Regulatory Grid Interconnection Licensing', status: 'completed' },
        { name: 'Phase 2 - Micro-Solar Array & Inverter Assembly', status: 'completed' },
        { name: 'Phase 3 - Smart Metering & Mobile Wallet API Integration', status: 'at-risk' },
        { name: 'Phase 4 - Market District Full Cut-Over', status: 'pending' }
      ],
      recentNote: 'Inter-district tariff automation sign-off under expedited review with State Electricity Regulatory Commission.'
    },
    {
      id: 'WB-ET-004',
      name: 'Addis Ababa Highland Agro-Forestry & Food Security',
      institution: 'PoW Indicators (IDA)',
      instrument: 'IDA Concessional Credit & Grant',
      region: 'horn-of-africa',
      country: 'Ethiopia',
      city: 'Addis Ababa / Oromia',
      lat: 9.0320,
      lng: 38.7469,
      status: 'on-track',
      priority: 'low',
      completion: 94,
      capitalTotal: '$195,000,000',
      idaConcessional: '$170,000,000',
      powEquity: '$0',
      privateCommercial: '$25,000,000',
      budgetUsed: 91,
      beneficiariesTarget: 1900000,
      beneficiariesReached: 2050000,
      leadOfficer: 'Tigist Bekele',
      lastUpdate: '2026-08-20T08:00:00Z',
      sdgPrimary: 15,
      sdgs: [1, 2, 13, 15],
      iotTelemetry: {
        metricLabel: 'Hectares of Watershed Restored',
        liveValue: '184,000 ha',
        co2Saved: '310,000 t Carbon Sequestered',
        sensorStatus: 'Satellite NDVI Verified'
      },
      description: 'Restoring degraded highland watersheds, terracing steep slopes, and planting nitrogen-fixing agro-forestry orchards.',
      milestones: [
        { name: 'Slope Terracing & Water Catchment Swales', status: 'completed' },
        { name: 'Community Nursery Seedling Distribution (12M Trees)', status: 'completed' },
        { name: 'Micro-Irrigation & Grain Storage Silos', status: 'completed' },
        { name: 'Community Co-Management & Final Handover', status: 'in-progress' }
      ],
      recentNote: 'Over 2.05M rural farmers benefited; local reservoir sediment siltation reduced by 44%.'
    },
    {
      id: 'POW-ZA-022',
      name: 'South Africa Just Transition Green Hydrogen & BESS Hub',
      institution: 'PoW Indicators & MIGA Guarantees',
      instrument: 'Subordinated Debt + MIGA Political Risk Cover',
      region: 'southern-africa',
      country: 'South Africa',
      city: 'Johannesburg / Mpumalanga',
      lat: -26.2041,
      lng: 28.0473,
      status: 'behind',
      priority: 'critical',
      completion: 38,
      capitalTotal: '$580,000,000',
      idaConcessional: '$50,000,000',
      powEquity: '$180,000,000',
      privateCommercial: '$350,000,000',
      budgetUsed: 87,
      beneficiariesTarget: 1200000,
      beneficiariesReached: 420000,
      leadOfficer: 'Thabo Mokoena',
      lastUpdate: '2026-08-16T13:10:00Z',
      sdgPrimary: 13,
      sdgs: [7, 8, 9, 13],
      iotTelemetry: {
        metricLabel: 'Grid Stabilization Storage',
        liveValue: '250 MW / 1000 MWh BESS',
        co2Saved: '890,000 t Coal Avoided',
        sensorStatus: 'High Voltage Telemetry Active'
      },
      description: 'Repurposing decommissioned coal-fired power plant sites into renewable energy storage and green hydrogen export infrastructure.',
      milestones: [
        { name: 'Environmental Remediation of Coal Ash Dam', status: 'completed' },
        { name: 'Substation Transformer Modernization', status: 'behind' },
        { name: 'Large-scale Battery Energy Storage (BESS) Assembly', status: 'at-risk' },
        { name: 'Green Hydrogen Electrolyzer Installation', status: 'pending' }
      ],
      recentNote: 'High-voltage transformer global lead times caused 6-week delay; alternative supply secured via European manufacturer.'
    },
    {
      id: 'WB-UG-017',
      name: 'Kampala Maternal & Digital Healthcare Infrastructure',
      institution: 'PoW Indicators (IDA)',
      instrument: 'Results-Based Concessional Financing',
      region: 'east-africa',
      country: 'Uganda',
      city: 'Kampala / Mukono',
      lat: 0.3476,
      lng: 32.5825,
      status: 'on-track',
      priority: 'medium',
      completion: 79,
      capitalTotal: '$145,000,000',
      idaConcessional: '$120,000,000',
      powEquity: '$0',
      privateCommercial: '$25,000,000',
      budgetUsed: 72,
      beneficiariesTarget: 1100000,
      beneficiariesReached: 890000,
      leadOfficer: 'Patrick Okello',
      lastUpdate: '2026-08-19T10:00:00Z',
      sdgPrimary: 3,
      sdgs: [3, 5, 10],
      iotTelemetry: {
        metricLabel: 'Digital Health Tele-Consults',
        liveValue: '14,200 / week',
        co2Saved: 'Zero-Emission Mobile Vans',
        sensorStatus: 'Encrypted EHR Link Active'
      },
      description: 'Equipping 48 peri-urban health centers with solar-powered diagnostic equipment, telemedicine connectivity, and neonatal ICU units.',
      milestones: [
        { name: 'Facility Electrification with Solar + Storage', status: 'completed' },
        { name: 'Ultrasonic & Diagnostic Suite Installation', status: 'completed' },
        { name: 'Biometric Health Registry & Mobile Cloud Integration', status: 'in-progress' },
        { name: 'Universal Community Nurse Accreditation', status: 'pending' }
      ],
      recentNote: 'Maternal mortality in target peri-urban wards dropped by 37% over 18 months.'
    },
    {
      id: 'POW-KE-051',
      name: 'Mombasa Maritime Blue Economy & Mangrove Carbon Credit Registry',
      institution: 'PoW Indicators & Global Environment Facility',
      instrument: 'Blue Bond & Carbon Offsetting Facility',
      region: 'east-africa',
      country: 'Kenya',
      city: 'Mombasa',
      lat: -4.0435,
      lng: 39.6682,
      status: 'on-track',
      priority: 'low',
      completion: 82,
      capitalTotal: '$75,000,000',
      idaConcessional: '$15,000,000',
      powEquity: '$30,000,000',
      privateCommercial: '$30,000,000',
      budgetUsed: 65,
      beneficiariesTarget: 320000,
      beneficiariesReached: 275000,
      leadOfficer: 'Salim Omar',
      lastUpdate: '2026-08-20T12:00:00Z',
      sdgPrimary: 14,
      sdgs: [8, 13, 14, 15],
      iotTelemetry: {
        metricLabel: 'Mangrove Ecosystem Area',
        liveValue: '14,500 ha Protected',
        co2Saved: '120,000 t Blue Carbon / yr',
        sensorStatus: 'Marine Drone Surveillance Live'
      },
      description: 'Community-led coastal mangrove restoration, eco-tourism development, and verified high-integrity blue carbon credit generation.',
      milestones: [
        { name: 'Coastal Nursery Propagation (850k Seedlings)', status: 'completed' },
        { name: 'Drone Surveillance & Satellite Canopy Verification', status: 'completed' },
        { name: 'Verra Blue Carbon Standard Registration', status: 'in-progress' },
        { name: 'Direct Community Dividend Revenue Share', status: 'pending' }
      ],
      recentNote: '92% seedling survival rate across Tudor Creek; first carbon credits registered for trading.'
    }
  ],

  // Cross-Border Blended Infrastructure Corridors
  corridors: [
    {
      id: 'corridor-northern',
      name: 'Northern African Trade & Clean Energy Corridor (Mombasa - Nairobi - Kampala - Kigali)',
      type: 'Green Transport & Power Corridor',
      color: '#0071bc',
      path: [
        [-4.0435, 39.6682], // Mombasa
        [-1.2921, 36.8219], // Nairobi
        [-0.8872, 36.3125], // Olkaria Geothermal
        [0.3476, 32.5825],  // Kampala
        [-1.9441, 30.0619]  // Kigali
      ]
    },
    {
      id: 'corridor-west-power',
      name: 'West African Power Pool (WAPP) Interconnector (Accra - Lome - Cotonou - Lagos)',
      type: 'Regional Renewable Power Grid',
      color: '#ff9e1b',
      path: [
        [5.6037, -0.1870], // Accra
        [6.1375, 1.2123],  // Lome
        [6.3703, 2.4183],  // Cotonou
        [6.5244, 3.3792]   // Lagos
      ]
    },
    {
      id: 'corridor-central-lake',
      name: 'Great Lakes Ecological & Resilient Transport Axis (Dar es Salaam - Mwanza - Kigali)',
      type: 'Multi-Modal Logistics & Water Grid',
      color: '#059669',
      path: [
        [-6.7924, 39.2083], // Dar es Salaam
        [-2.5164, 32.9175], // Mwanza
        [-1.9441, 30.0619]  // Kigali
      ]
    }
  ],

  // Guided Cinematic Expedition Tour Stops
  expeditionTour: [
    {
      step: 1,
      title: 'Olkaria Geothermal Power Complex',
      subtitle: 'Harnessing the Great Rift Fault for Clean Baseload Power',
      country: 'Kenya',
      programmeId: 'WB-KE-042',
      coords: [-0.8872, 36.3125],
      zoom: 12,
      sdg: 7,
      capital: '$420 Million Blended Financing',
      highlight: 'Supplies over 348 MW of zero-carbon baseload electricity, powering 3.2M homes and displacing diesel generation.',
      audioTranscript: 'Welcome to the Olkaria Geothermal Field. Here along the Great Rift Valley, PoW Indicators concessional IDA credits combined with private-sector equity have mobilized $150M in private capital, creating one of the cleanest geothermal energy hubs on earth.'
    },
    {
      step: 2,
      title: 'Kigali Agribusiness Smart Cold-Chain',
      subtitle: 'Empowering 65,000 Smallholder Farmers with Solar Cold Hubs',
      country: 'Rwanda',
      programmeId: 'POW-RW-019',
      coords: [-1.9441, 30.0619],
      zoom: 13,
      sdg: 2,
      capital: '$85 Million Private Equity Facility',
      highlight: 'Solar-powered cold storage hubs connected via IoT micro-telemetry slashed post-harvest crop loss from 34% to 4.2%.',
      audioTranscript: 'Flying west into Kigali, Rwanda. This PoW Indicators-backed smart agricultural corridor utilizes solar-powered cold storage aggregation hubs to link smallholders directly to regional and international markets, increasing household incomes by 28%.'
    },
    {
      step: 3,
      title: 'Mombasa Blue Carbon Coastal Ecosystem',
      subtitle: 'Restoring 14,500 Hectares of Mangrove & Marine Reserves',
      country: 'Kenya',
      programmeId: 'POW-KE-051',
      coords: [-4.0435, 39.6682],
      zoom: 12,
      sdg: 14,
      capital: '$75 Million Blue Bond Issue',
      highlight: '120,000 tonnes of verified blue carbon sequestered annually, with direct carbon dividend payouts to coastal fishing communities.',
      audioTranscript: 'Over the Indian Ocean coastline in Mombasa, innovative Blue Bonds finance the reforestation of mangrove wetlands. Marine drones and IoT sensors monitor canopy growth, generating verified carbon credits that fund local schools and clinics.'
    },
    {
      step: 4,
      title: 'Accra Green Tech & Solar Industrial Park',
      subtitle: 'EDGE-Certified Green Warehousing & 42MWp Rooftop Solar',
      country: 'Ghana',
      programmeId: 'POW-GH-012',
      coords: [5.6037, -0.1870],
      zoom: 12,
      sdg: 9,
      capital: '$115 Million Green Bond',
      highlight: '100% renewable industrial hub creating over 4,200 high-skill green manufacturing jobs.',
      audioTranscript: 'Crossing into West Africa, the Tema Industrial Park stands as a model for low-carbon manufacturing. Built under EDGE green building standards, this facility runs entirely on commercial rooftop solar and battery storage.'
    },
    {
      step: 5,
      title: 'Addis Ababa Highland Agro-Forestry Belt',
      subtitle: 'Restoring Watersheds & Food Security for 2 Million People',
      country: 'Ethiopia',
      programmeId: 'WB-ET-004',
      coords: [9.0320, 38.7469],
      zoom: 12,
      sdg: 15,
      capital: '$195 Million IDA Concessional Grant',
      highlight: '184,000 hectares of highland watershed reforested; 12 million native trees planted with zero soil erosion.',
      audioTranscript: 'Concluding in the Ethiopian highlands, where PoW Indicators-supported terracing and watershed restoration have rejuvenated 184,000 hectares of farmland, shielding 2 million residents against climate drought shocks.'
    }
  ],

  // Real-Time IoT Telemetry Stream Event Log
  telemetryStream: [
    { time: '12:51:04', station: 'Olkaria Unit 4', metric: 'Steam Flow: 142.8 kg/s', status: 'Optimal (+1.4%)' },
    { time: '12:50:52', station: 'Kigali Hub #7', metric: 'Cold Room Temp: 3.8°C', status: 'Stable / Solar Online' },
    { time: '12:50:39', station: 'Mombasa Marine #2', metric: 'Canopy Density: 94.2%', status: 'Drone Patrol Complete' },
    { time: '12:50:18', station: 'Accra Solar Sub #1', metric: 'Inverter Sync: 41.8 MW', status: 'Grid Export Active' },
    { time: '12:49:55', station: 'Addis Watershed #12', metric: 'Soil Moisture: 68% RH', status: 'Healthy Baseline' }
  ]
};
