export type TriageCategory = 'Emergency' | 'Urgent' | 'Consult Doctor' | 'Self Care';

export interface TriageResult {
  category: TriageCategory;
  recommendation: string;
  reasoning: string[];
  confidence: number;
}

interface PatientData {
  age: number;
  gender: string;
  symptoms: string[];
  temperature: number;
  duration?: number;
}

interface SymptomKnowledge {
  name: string;
  severityLevel: 'low' | 'medium' | 'high' | 'critical';
  emergencyFlag: boolean;
}

// Fallback symptom database for when database is not available
const FALLBACK_SYMPTOMS_DB: Record<string, SymptomKnowledge> = {
  // Emergency symptoms
  'chest pain': { name: 'chest pain', severityLevel: 'critical', emergencyFlag: true },
  'unconsciousness': { name: 'unconsciousness', severityLevel: 'critical', emergencyFlag: true },
  'severe bleeding': { name: 'severe bleeding', severityLevel: 'critical', emergencyFlag: true },
  'difficulty breathing': { name: 'difficulty breathing', severityLevel: 'critical', emergencyFlag: true },
  'shortness of breath': { name: 'shortness of breath', severityLevel: 'critical', emergencyFlag: true },
  'stroke symptoms': { name: 'stroke symptoms', severityLevel: 'critical', emergencyFlag: true },
  'severe abdominal pain': { name: 'severe abdominal pain', severityLevel: 'critical', emergencyFlag: true },
  'loss of consciousness': { name: 'loss of consciousness', severityLevel: 'critical', emergencyFlag: true },
  'severe allergic reaction': { name: 'severe allergic reaction', severityLevel: 'critical', emergencyFlag: true },
  'poisoning': { name: 'poisoning', severityLevel: 'critical', emergencyFlag: true },

  // Urgent symptoms
  'high fever': { name: 'high fever', severityLevel: 'high', emergencyFlag: false },
  'persistent vomiting': { name: 'persistent vomiting', severityLevel: 'high', emergencyFlag: false },
  'moderate breathing difficulty': { name: 'moderate breathing difficulty', severityLevel: 'high', emergencyFlag: false },
  'severe headache': { name: 'severe headache', severityLevel: 'high', emergencyFlag: false },
  'severe dizziness': { name: 'severe dizziness', severityLevel: 'high', emergencyFlag: false },
  'fainting': { name: 'fainting', severityLevel: 'high', emergencyFlag: false },
  'severe back pain': { name: 'severe back pain', severityLevel: 'high', emergencyFlag: false },
  'confusion': { name: 'confusion', severityLevel: 'high', emergencyFlag: false },
  'chest discomfort': { name: 'chest discomfort', severityLevel: 'high', emergencyFlag: false },

  // Consult Doctor symptoms
  'fever': { name: 'fever', severityLevel: 'medium', emergencyFlag: false },
  'cough': { name: 'cough', severityLevel: 'medium', emergencyFlag: false },
  'headache': { name: 'headache', severityLevel: 'medium', emergencyFlag: false },
  'stomach pain': { name: 'stomach pain', severityLevel: 'medium', emergencyFlag: false },
  'nausea': { name: 'nausea', severityLevel: 'medium', emergencyFlag: false },
  'persistent cough': { name: 'persistent cough', severityLevel: 'medium', emergencyFlag: false },
  'skin rash': { name: 'skin rash', severityLevel: 'medium', emergencyFlag: false },
  'ear pain': { name: 'ear pain', severityLevel: 'medium', emergencyFlag: false },
  'sore throat': { name: 'sore throat', severityLevel: 'medium', emergencyFlag: false },
  'fatigue': { name: 'fatigue', severityLevel: 'medium', emergencyFlag: false },
  'body aches': { name: 'body aches', severityLevel: 'medium', emergencyFlag: false },

  // Self Care symptoms
  'runny nose': { name: 'runny nose', severityLevel: 'low', emergencyFlag: false },
  'mild headache': { name: 'mild headache', severityLevel: 'low', emergencyFlag: false },
  'congestion': { name: 'congestion', severityLevel: 'low', emergencyFlag: false },
  'sneezing': { name: 'sneezing', severityLevel: 'low', emergencyFlag: false },
  'mild fatigue': { name: 'mild fatigue', severityLevel: 'low', emergencyFlag: false },
  'scratchy throat': { name: 'scratchy throat', severityLevel: 'low', emergencyFlag: false },
};

// Cache for symptoms from database
let cachedSymptoms: Record<string, SymptomKnowledge> | null = null;
let lastCacheUpdate = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function getSymptomsKnowledge(): Promise<Record<string, SymptomKnowledge>> {
  const now = Date.now();
  
  // Return cached data if still valid
  if (cachedSymptoms && (now - lastCacheUpdate) < CACHE_DURATION) {
    return cachedSymptoms;
  }

  try {
    // Try to fetch from database
    const response = await fetch('/api/symptoms');
    if (response.ok) {
      const data = await response.json();
      if (data.success) {
        const symptomsMap: Record<string, SymptomKnowledge> = {};
        data.symptoms.forEach((symptom: any) => {
          symptomsMap[symptom.name.toLowerCase()] = {
            name: symptom.name,
            severityLevel: symptom.severityLevel,
            emergencyFlag: symptom.emergencyFlag,
          };
        });
        
        cachedSymptoms = symptomsMap;
        lastCacheUpdate = now;
        return symptomsMap;
      }
    }
  } catch (error) {
    console.warn('Failed to fetch symptoms from database, using fallback:', error);
  }

  // Fallback to hardcoded symptoms
  cachedSymptoms = FALLBACK_SYMPTOMS_DB;
  lastCacheUpdate = now;
  return FALLBACK_SYMPTOMS_DB;
}

export async function triagePatient(patientData: PatientData): Promise<TriageResult> {
  const symptomsKnowledge = await getSymptomsKnowledge();
  const { age, gender, symptoms, temperature, duration = 0 } = patientData;
  
  const reasoning: string[] = [];
  let confidence = 0.85;
  
  // Analyze symptoms using knowledge base
  const analyzedSymptoms = symptoms.map(symptom => {
    const key = symptom.toLowerCase();
    const knowledge = symptomsKnowledge[key] || {
      name: symptom,
      severityLevel: 'medium' as const,
      emergencyFlag: false,
    };
    return knowledge;
  });

  // Check for emergency symptoms
  const emergencySymptoms = analyzedSymptoms.filter(s => s.emergencyFlag || s.severityLevel === 'critical');
  if (emergencySymptoms.length > 0) {
    reasoning.push(`Critical symptoms detected: ${emergencySymptoms.map(s => s.name).join(', ')}`);
    reasoning.push('Immediate emergency care required');
    confidence = 0.95;
    return {
      category: 'Emergency',
      recommendation: 'Call 911 or go to the nearest emergency room immediately.',
      reasoning,
      confidence,
    };
  }

  // Check for high severity symptoms
  const highSeveritySymptoms = analyzedSymptoms.filter(s => s.severityLevel === 'high');
  if (highSeveritySymptoms.length > 0 || temperature > 39) {
    reasoning.push(`High severity symptoms: ${highSeveritySymptoms.map(s => s.name).join(', ')}`);
    if (temperature > 39) {
      reasoning.push(`High temperature detected: ${temperature.toFixed(1)}°C`);
    }
    reasoning.push('Urgent medical evaluation recommended');
    confidence = 0.90;
    return {
      category: 'Urgent',
      recommendation: 'Seek medical attention within 24 hours.',
      reasoning,
      confidence,
    };
  }

  // Check for medium severity symptoms
  const mediumSeveritySymptoms = analyzedSymptoms.filter(s => s.severityLevel === 'medium');
  if (mediumSeveritySymptoms.length > 0 || temperature > 37.5) {
    reasoning.push(`Moderate symptoms: ${mediumSeveritySymptoms.map(s => s.name).join(', ')}`);
    if (temperature > 37.5) {
      reasoning.push(`Elevated temperature: ${temperature.toFixed(1)}°C`);
    }
    reasoning.push('Professional medical consultation advised');
    confidence = 0.85;
    return {
      category: 'Consult Doctor',
      recommendation: 'Schedule an appointment with your healthcare provider.',
      reasoning,
      confidence,
    };
  }

  // Default to self care
  reasoning.push('Symptoms appear to be mild');
  reasoning.push('Self-care measures should be sufficient');
  confidence = 0.75;
  return {
    category: 'Self Care',
    recommendation: 'Rest, hydrate, and monitor symptoms. Seek care if symptoms worsen.',
    reasoning,
    confidence,
  };
}

// Export function to get all available symptoms for UI
export async function getAvailableSymptoms(): Promise<string[]> {
  const symptomsKnowledge = await getSymptomsKnowledge();
  return Object.values(symptomsKnowledge).map(s => s.name);
}

// Export the symptoms knowledge function for external use
export { getSymptomsKnowledge };

// Generate AI-assisted explanation for triage decision
export function generateExplanation(
  category: TriageCategory,
  symptoms: SymptomKnowledge[],
  temperature: number,
  duration: number,
  age: number
): string[] {
  const explanation: string[] = [];
  
  // Add category-specific header
  explanation.push(`TRIAGE RESULT: ${category.toUpperCase()}`);
  explanation.push('');
  explanation.push('Reason:');
  
  // Temperature-based explanations
  if (temperature > 39) {
    explanation.push(`- High temperature detected (${temperature.toFixed(1)}°C), indicating possible infection`);
  } else if (temperature > 37.5) {
    explanation.push(`- Elevated temperature (${temperature.toFixed(1)}°C), suggesting inflammatory response`);
  } else if (temperature < 36) {
    explanation.push(`- Low temperature (${temperature.toFixed(1)}°C), may indicate systemic illness`);
  }
  
  // Duration-based explanations
  if (duration > 7) {
    explanation.push(`- Symptoms persisting for ${duration} days, requiring medical evaluation`);
  } else if (duration > 3) {
    explanation.push(`- Symptoms ongoing for ${duration} days, not resolving on own`);
  }
  
  // Age-based considerations
  if (age > 65) {
    explanation.push(`- Advanced age (${age} years) increases risk factors`);
  } else if (age < 5) {
    explanation.push(`- Young age (${age} years) requires careful monitoring`);
  }
  
  // Symptom-specific explanations based on severity
  const criticalSymptoms = symptoms.filter(s => s.severityLevel === 'critical' || s.emergencyFlag);
  const highSymptoms = symptoms.filter(s => s.severityLevel === 'high');
  const mediumSymptoms = symptoms.filter(s => s.severityLevel === 'medium');
  
  if (criticalSymptoms.length > 0) {
    explanation.push(`- Critical symptoms present: ${criticalSymptoms.map(s => s.name).join(', ')}`);
    explanation.push('- These symptoms require immediate emergency care');
  }
  
  if (highSymptoms.length > 0) {
    explanation.push(`- High severity symptoms: ${highSymptoms.map(s => s.name).join(', ')}`);
    explanation.push('- These symptoms suggest serious underlying condition');
  }
  
  if (mediumSymptoms.length > 0) {
    explanation.push(`- Moderate symptoms: ${mediumSymptoms.map(s => s.name).join(', ')}`);
    if (category === 'Consult Doctor') {
      explanation.push('- These symptoms warrant professional medical evaluation');
    }
  }
  
  // Category-specific conclusions
  switch (category) {
    case 'Emergency':
      explanation.push('- Immediate emergency department visit required');
      explanation.push('- Call emergency services if unable to transport safely');
      break;
    case 'Urgent':
      explanation.push('- Medical evaluation needed within 24 hours');
      explanation.push('- Monitor for worsening symptoms');
      break;
    case 'Consult Doctor':
      explanation.push('- Schedule appointment with healthcare provider');
      explanation.push('- Continue monitoring symptoms at home');
      break;
    case 'Self Care':
      explanation.push('- Symptoms manageable with home care');
      explanation.push('- Rest, hydration, and over-the-counter medications as needed');
      explanation.push('- Seek medical care if symptoms worsen or persist');
      break;
  }
  
  return explanation;
}

// Calculate accuracy metrics for analytics
export function calculateAccuracy(predictions: TriageResult[], actual: TriageCategory[]): {
  accuracy: number;
  precision: Record<TriageCategory, number>;
  recall: Record<TriageCategory, number>;
} {
  const categories: TriageCategory[] = ['Emergency', 'Urgent', 'Consult Doctor', 'Self Care'];
  const confusionMatrix: Record<TriageCategory, Record<TriageCategory, number>> = {
    Emergency: { Emergency: 0, Urgent: 0, 'Consult Doctor': 0, 'Self Care': 0 },
    Urgent: { Emergency: 0, Urgent: 0, 'Consult Doctor': 0, 'Self Care': 0 },
    'Consult Doctor': { Emergency: 0, Urgent: 0, 'Consult Doctor': 0, 'Self Care': 0 },
    'Self Care': { Emergency: 0, Urgent: 0, 'Consult Doctor': 0, 'Self Care': 0 },
  };

  let correct = 0;
  predictions.forEach((pred, idx) => {
    confusionMatrix[actual[idx]][pred.category]++;
    if (pred.category === actual[idx]) correct++;
  });

  const accuracy = predictions.length > 0 ? correct / predictions.length : 0;

  const precision: Record<TriageCategory, number> = {} as any;
  const recall: Record<TriageCategory, number> = {} as any;

  categories.forEach((category) => {
    const tp = confusionMatrix[category][category];
    const fp = categories.reduce((sum, c) => sum + (c !== category ? confusionMatrix[c][category] : 0), 0);
    const fn = categories.reduce((sum, c) => sum + (c !== category ? confusionMatrix[category][c] : 0), 0);

    precision[category] = tp + fp > 0 ? tp / (tp + fp) : 0;
    recall[category] = tp + fn > 0 ? tp / (tp + fn) : 0;
  });

  return { accuracy, precision, recall };
}
