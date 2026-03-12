import { triagePatient } from '../lib/triage-rules';

const SAMPLE_SYMPTOMS = [
  // Emergency
  'chest pain',
  'unconsciousness',
  'severe bleeding',
  'difficulty breathing',
  'shortness of breath',
  // Urgent
  'high fever',
  'persistent vomiting',
  'moderate breathing difficulty',
  'severe headache',
  'severe dizziness',
  'fainting',
  // Consult Doctor
  'fever',
  'cough',
  'headache',
  'stomach pain',
  'nausea',
  'sore throat',
  'skin rash',
  'ear pain',
  // Self Care
  'mild cold',
  'runny nose',
  'mild headache',
  'fatigue',
  'sneezing',
  'congestion',
  'minor cough',
];

interface PatientRecord {
  patient_id: string;
  age: number;
  gender: string;
  symptoms: string[];
  temperature: number;
  duration: number;
  triage_category: string;
  confidence: number;
  created_at: Date;
}

function generatePatientId(): string {
  return `PAT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function randomAge(): number {
  return Math.floor(Math.random() * 85) + 5; // 5-90 years
}

function randomGender(): string {
  return Math.random() > 0.5 ? 'Male' : 'Female';
}

function randomSymptoms(): string[] {
  const count = Math.floor(Math.random() * 4) + 1; // 1-4 symptoms
  const symptoms: string[] = [];
  const indices = new Set<number>();

  while (indices.size < count && indices.size < SAMPLE_SYMPTOMS.length) {
    indices.add(Math.floor(Math.random() * SAMPLE_SYMPTOMS.length));
  }

  indices.forEach((idx) => symptoms.push(SAMPLE_SYMPTOMS[idx]));
  return symptoms;
}

function randomTemperature(): number {
  // Normal: 36.5-37.5, Elevated: 37.5-40, High: 40+
  const rand = Math.random();
  if (rand < 0.6) {
    // 60% normal
    return parseFloat((36.5 + Math.random() * 1).toFixed(1));
  } else if (rand < 0.35) {
    // 35% elevated
    return parseFloat((37.5 + Math.random() * 2.5).toFixed(1));
  } else {
    // 5% high fever
    return parseFloat((40 + Math.random() * 2).toFixed(1));
  }
}

function randomDuration(): number {
  return Math.floor(Math.random() * 30) + 1; // 1-30 days
}

export async function generateSyntheticData(count: number): Promise<PatientRecord[]> {
  const records: PatientRecord[] = [];

  for (let i = 0; i < count; i++) {
    const age = randomAge();
    const gender = randomGender();
    const symptoms = randomSymptoms();
    const temperature = randomTemperature();
    const duration = randomDuration();

    const triageResult = triagePatient({
      age,
      gender,
      symptoms,
      temperature,
      duration,
    });

    records.push({
      patient_id: generatePatientId(),
      age,
      gender,
      symptoms,
      temperature,
      duration,
      triage_category: triageResult.category,
      confidence: triageResult.confidence,
      created_at: new Date(),
    });
  }

  return records;
}

// This would be called from a Node.js script or API endpoint
if (require.main === module) {
  generateSyntheticData(500).then((records) => {
    console.log(`Generated ${records.length} synthetic patient records`);
    console.log('Sample records:');
    console.log(JSON.stringify(records.slice(0, 3), null, 2));
  });
}
