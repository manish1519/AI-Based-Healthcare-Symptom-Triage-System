import { triagePatient } from '../lib/triage-rules.js';

// This script would need to connect to Neon PostgreSQL
// For demonstration, this shows the data structure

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

function generatePatientId() {
  return `PAT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function randomAge() {
  return Math.floor(Math.random() * 85) + 5; // 5-90 years
}

function randomGender() {
  return Math.random() > 0.5 ? 'Male' : 'Female';
}

function randomSymptoms() {
  const count = Math.floor(Math.random() * 4) + 1; // 1-4 symptoms
  const symptoms = [];
  const indices = new Set();

  while (indices.size < count && indices.size < SAMPLE_SYMPTOMS.length) {
    indices.add(Math.floor(Math.random() * SAMPLE_SYMPTOMS.length));
  }

  indices.forEach((idx) => symptoms.push(SAMPLE_SYMPTOMS[idx]));
  return symptoms;
}

function randomTemperature() {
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

function randomDuration() {
  return Math.floor(Math.random() * 30) + 1; // 1-30 days
}

console.log('Healthcare Symptom Triage - Data Generation Script');
console.log('==================================================');
console.log(
  '\nNote: This script demonstrates the data structure.'
);
console.log(
  'To seed data, use the /api/seed endpoint via the Analytics Dashboard.'
);

// Generate a sample of synthetic data
const sampleCount = 5;
console.log(`\nGenerating ${sampleCount} sample records:\n`);

for (let i = 0; i < sampleCount; i++) {
  const age = randomAge();
  const gender = randomGender();
  const symptoms = randomSymptoms();
  const temperature = randomTemperature();
  const duration = randomDuration();

  const record = {
    patient_id: generatePatientId(),
    age,
    gender,
    symptoms,
    temperature,
    duration,
    triage_category: 'Emergency', // placeholder
    confidence: 0.85,
    created_at: new Date().toISOString(),
  };

  console.log(`\nRecord ${i + 1}:`);
  console.log(`  Patient ID: ${record.patient_id}`);
  console.log(`  Age: ${age} years`);
  console.log(`  Gender: ${gender}`);
  console.log(`  Symptoms: ${symptoms.join(', ')}`);
  console.log(`  Temperature: ${temperature}°C`);
  console.log(`  Duration: ${duration} days`);
}

console.log(
  '\n\nTo seed the database with 500 synthetic cases, navigate to the Analytics page and click "Seed Data (500)".'
);
