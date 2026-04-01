// Mock data generator for SGVP Hospital dashboards
// Returns realistic sample data for development and testing

const getERData = () => {
  // Generate hourly patient arrivals for last 24 hours
  const patientArrivalData = Array.from({ length: 24 }, () => 
    Math.floor(Math.random() * 8) + 2 // 2-10 patients per hour
  );
  
  // Adjust for realistic patterns (more during day, less at night)
  patientArrivalData.forEach((val, index) => {
    const hour = index;
    if (hour >= 6 && hour <= 18) { // Daytime
      patientArrivalData[index] = Math.floor(Math.random() * 12) + 5;
    } else { // Nighttime
      patientArrivalData[index] = Math.floor(Math.random() * 6) + 1;
    }
  });
  
  // Triage distribution
  const triageDistribution = [
    { level: 'Critical', count: Math.floor(Math.random() * 5) + 2, color: '#EF4444' },
    { level: 'Emergency', count: Math.floor(Math.random() * 8) + 3, color: '#F97316' },
    { level: 'Urgent', count: Math.floor(Math.random() * 12) + 5, color: '#FBBF24' },
    { level: 'Semi-urgent', count: Math.floor(Math.random() * 15) + 8, color: '#84CC16' },
    { level: 'Non-urgent', count: Math.floor(Math.random() * 10) + 4, color: '#10B981' }
  ];
  
  // Current patients in ER
  const currentPatients = [];
  const conditions = ['Chest Pain', 'Shortness of Breath', 'Abdominal Pain', 'Head Injury', 
                     'Fracture', 'Allergic Reaction', 'Stroke Symptoms', 'Severe Bleeding'];
  const triageLevels = ['Critical', 'Emergency', 'Urgent', 'Semi-urgent', 'Non-urgent'];
  
  for (let i = 0; i < 15; i++) {
    const waitTime = Math.floor(Math.random() * 120); // 0-120 minutes
    currentPatients.push({
      id: `ER${String(1000 + i).slice(-3)}`,
      age: Math.floor(Math.random() * 80) + 18,
      triage: triageLevels[Math.floor(Math.random() * triageLevels.length)],
      waitTime: waitTime,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
    });
  }
  
  return {
    patientArrivalData,
    triageDistribution,
    currentPatients
  };
};

const getICUData = () => {
  // Bed status
  const totalBeds = 20;
  const occupiedBeds = Math.floor(Math.random() * 15) + 5; // 5-20 occupied
  
  // Vital signs trends (last 24 hours)
  const vitalSigns = {
    spo2: Array.from({ length: 24 }, () => Math.floor(Math.random() * 10) + 90), // 90-99%
    heartRate: Array.from({ length: 24 }, () => Math.floor(Math.random() * 20) + 70), // 70-90 bpm
    timestamps: Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`)
  };
  
  // Adjust vital signs to be more realistic
  vitalSigns.spo2.forEach((val, index) => {
    // Add some correlation: lower SpO2 often means higher heart rate
    if (val < 92) {
      vitalSigns.heartRate[index] = Math.floor(Math.random() * 15) + 85;
    }
  });
  
  // Patient conditions
  const patientConditions = [
    { condition: 'Post-op', count: Math.floor(Math.random() * 6) + 2 },
    { condition: 'Cardiac', count: Math.floor(Math.random() * 5) + 1 },
    { condition: 'Neuro', count: Math.floor(Math.random() * 4) + 1 },
    { condition: 'Trauma', count: Math.floor(Math.random() * 3) + 1 },
    { condition: 'Renal', count: Math.floor(Math.random() * 3) + 1 },
    { condition: 'Other', count: Math.floor(Math.random() * 4) + 2 }
  ];
  
  // Critical alerts
  const criticalAlerts = [];
  const alertTypes = ['Code Blue', 'Rapid Response', 'Sepsis Alert', 'Fall Risk', 'Ventilator Issue'];
  
  for (let i = 0; i < Math.floor(Math.random() * 4) + 1; i++) {
    criticalAlerts.push({
      id: `ALERT${String(100 + i).slice(-3)}`,
      type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
      time: `${Math.floor(Math.random() * 24)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      patientId: `ICU${String(200 + Math.floor(Math.random() * occupiedBeds)).slice(-3)}`
    });
  }
  
  return {
    bedStatus: { total: totalBeds, occupied: occupiedBeds, available: totalBeds - occupiedBeds },
    vitalSigns,
    patientConditions,
    criticalAlerts
  };
};

const getPharmacyData = () => {
  // Prescriptions per hour (6AM-10PM = 16 hours)
  const prescriptionsPerHour = Array.from({ length: 16 }, () => 
    Math.floor(Math.random() * 12) + 3 // 3-15 prescriptions per hour
  );
  
  // Adjust for peak hours
  prescriptionsPerHour.forEach((val, index) => {
    const hour = index + 6; // 6AM start
    if ((hour >= 8 && hour <= 10) || (hour >= 14 && hour <= 16)) { // Morning/afternoon peak
      prescriptionsPerHour[index] = Math.floor(Math.random() * 10) + 15;
    }
  });
  
  // Prescription types
  const prescriptionTypes = [
    { type: 'Inpatient', count: Math.floor(Math.random() * 40) + 20 },
    { type: 'Outpatient', count: Math.floor(Math.random() * 60) + 30 },
    { type: 'Emergency', count: Math.floor(Math.random() * 25) + 10 },
    { type: 'Telehealth', count: Math.floor(Math.random() * 15) + 5 }
  ];
  
  // Top medications
  const medications = [
    'Acetaminophen', 'Ibuprofen', 'Amoxicillin', 'Lisinopril', 'Metformin',
    'Atorvastatin', 'Omeprazole', 'Azithromycin', 'Albuterol', 'Sertraline'
  ];
  
  const topMedications = medications
    .sort(() => Math.random() - 0.5)
    .slice(0, 5)
    .map((name, index) => ({
      name,
      quantity: Math.floor(Math.random() * 50) + 10
    }));
  
  // Low stock items
  const lowStockItems = [
    { name: 'Epinephrine Auto-injector', currentStock: 12, minRequired: 30, expiryDate: '2026-08-15' },
    { name: 'Insulin Vials', currentStock: 8, minRequired: 25, expiryDate: '2026-05-22' },
    { name: 'Warfarin', currentStock: 45, minRequired: 50, expiryDate: '2026-12-03' },
    { name: 'Albuterol Inhaler', currentStock: 3, minRequired: 20, expiryDate: '2026-09-30' }
  ].filter(item => item.currentStock < item.minRequired); // Only show actually low stock
  
  return {
    prescriptionsPerHour,
    prescriptionTypes,
    topMedications,
    lowStockItems
  };
};

const getLabsData = () => {
  // Tests per hour (last 24 hours)
  const testsPerHour = Array.from({ length: 24 }, () => 
    Math.floor(Math.random() * 8) + 2 // 2-10 tests per hour
  );
  
  // Adjust for realistic patterns (more during day)
  testsPerHour.forEach((val, index) => {
    const hour = index;
    if (hour >= 7 && hour <= 19) { // Daytime hours
      testsPerHour[index] = Math.floor(Math.random() * 12) + 5;
    } else { // Nighttime
      testsPerHour[index] = Math.floor(Math.random() * 6) + 1;
    }
  });
  
  // Test type distribution
  const testTypeDistribution = [
    { type: 'Blood', count: Math.floor(Math.random() * 40) + 25 },
    { type: 'Urine', count: Math.floor(Math.random() * 25) + 15 },
    { type: 'Culture', count: Math.floor(Math.random() * 15) + 8 },
    { type: 'Imaging', count: Math.floor(Math.random() * 20) + 10 },
    { type: 'Biopsy', count: Math.floor(Math.random() * 8) + 3 },
    { type: 'Other', count: Math.floor(Math.random() * 12) + 6 }
  ];
  
  // Turnaround time heatmap (test types vs hours of day)
  const testTypes = ['Blood', 'Urine', 'Culture', 'Imaging', 'Biopsy', 'Other'];
  const hoursOfDay = Array.from({ length: 15 }, (_, i) => i + 6); // 6AM-8PM
  
  const turnaroundHeatmap = testTypes.map(testType => 
    hoursOfDay.map(hour => {
      // Base turnaround time in minutes
      let baseTime = 45; // 45 minutes average
      
      // Adjust by test type
      switch(testType) {
        case 'Blood': baseTime = 30; break;
        case 'Urine': baseTime = 25; break;
        case 'Culture': baseTime = 120; break; // 2 hours
        case 'Imaging': baseTime = 60; break;
        case 'Biopsy': baseTime = 90; break;
        default: baseTime = 50;
      }
      
      // Adjust by time of day (faster during day shift)
      if (hour >= 8 && hour <= 17) { // Day shift
        baseTime *= 0.8; // 20% faster
      } else if (hour >= 20 || hour <= 6) { // Night shift
        baseTime *= 1.3; // 30% slower
      }
      
      // Add some random variation
      return Math.max(15, Math.floor(baseTime + (Math.random() - 0.5) * 30));
    })
  );
  
  // Critical results requiring attention
  const criticalResults = [];
  const testNames = [
    'Hemoglobin', 'White Blood Count', 'Platelets', 'Sodium', 'Potassium',
    'Creatinine', 'Troponin', 'PT/INR', 'Blood Culture', 'CSF Analysis'
  ];
  const criticalRanges = {
    'Hemoglobin': { low: 7, high: 18, unit: 'g/dL' },
    'White Blood Count': { low: 1, high: 30, unit: 'K/μL' },
    'Platelets': { low: 50, high: 1000, unit: 'K/μL' },
    'Sodium': { low: 125, high: 155, unit: 'mmol/L' },
    'Potassium': { low: 2.5, high: 6.5, unit: 'mmol/L' },
    'Creatinine': { low: 0, high: 4.0, unit: 'mg/dL' },
    'Troponin': { low: 0, high: 0.04, unit: 'ng/mL' }, // Above this is critical
    'PT/INR': { low: 0.8, high: 3.5, unit: '' },
    'Blood Culture': { low: 0, high: 0, unit: '' }, // Any positive is critical
    'CSF Analysis': { low: 0, high: 5, unit: 'cells/μL' } // WBC count
  };
  
  for (let i = 0; i < Math.floor(Math.random() * 8) + 2; i++) {
    const testName = testNames[Math.floor(Math.random() * testNames.length)];
    const range = criticalRanges[testName];
    let result;
    
    // Generate a value that's sometimes outside normal range
    if (Math.random() > 0.7) { // 30% chance of abnormal/critical
      if (Math.random() > 0.5) {
        result = range.low - Math.random() * (range.low * 0.5); // Below low
      } else {
        result = range.high + Math.random() * (range.high * 0.5); // Above high
      }
    } else {
      result = range.low + Math.random() * (range.high - range.low); // Within range
    }
    
    // Special case for Troponin and Blood Culture
    if (testName === 'Troponin') {
      result = Math.random() * 0.1; // Mostly low, occasional high
    }
    if (testName === 'Blood Culture') {
      result = Math.random() > 0.8 ? 1 : 0; // Mostly negative, occasional positive
    }
    
    criticalResults.push({
      testId: `LAB${String(1000 + i).slice(-3)}`,
      patientId: `PT${String(2000 + Math.floor(Math.random() * 500)).slice(-3)}`,
      testName,
      result: Number(result.toFixed(2)),
      referenceRange: `${range.low}-${range.high} ${range.unit}`.trim(),
      timeFlagged: `${Math.floor(Math.random() * 24)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    });
  }
  
  return {
    testsPerHour,
    testTypeDistribution,
    turnaroundHeatmap,
    criticalResults
  };
};

export { getERData, getICUData, getPharmacyData, getLabsData };