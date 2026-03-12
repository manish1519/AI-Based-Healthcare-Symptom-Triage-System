-- Healthcare Symptom Triage Database Schema

-- Patients table
CREATE TABLE IF NOT EXISTS patients (
  id SERIAL PRIMARY KEY,
  age INTEGER NOT NULL,
  gender VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Symptoms dictionary
CREATE TABLE IF NOT EXISTS symptoms (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  category VARCHAR(50) NOT NULL
);

-- Patient triage cases
CREATE TABLE IF NOT EXISTS triage_cases (
  id SERIAL PRIMARY KEY,
  patient_id INTEGER NOT NULL REFERENCES patients(id),
  temperature DECIMAL(5, 2) NOT NULL,
  duration_days INTEGER,
  triage_category VARCHAR(50) NOT NULL,
  confidence DECIMAL(5, 2),
  rule_explanation TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Case symptoms junction table
CREATE TABLE IF NOT EXISTS case_symptoms (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES triage_cases(id),
  symptom_id INTEGER NOT NULL REFERENCES symptoms(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analytics table for tracking results
CREATE TABLE IF NOT EXISTS triage_results (
  id SERIAL PRIMARY KEY,
  triage_category VARCHAR(50) NOT NULL,
  symptom_count INTEGER,
  temperature DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_triage_cases_patient ON triage_cases(patient_id);
CREATE INDEX IF NOT EXISTS idx_case_symptoms_case ON case_symptoms(case_id);
CREATE INDEX IF NOT EXISTS idx_case_symptoms_symptom ON case_symptoms(symptom_id);
CREATE INDEX IF NOT EXISTS idx_triage_results_category ON triage_results(triage_category);
CREATE INDEX IF NOT EXISTS idx_triage_cases_created ON triage_cases(created_at);

-- Insert common symptoms
INSERT INTO symptoms (name, category) VALUES 
  ('chest pain', 'cardiac'),
  ('sweating', 'general'),
  ('shortness of breath', 'respiratory'),
  ('fever', 'general'),
  ('cough', 'respiratory'),
  ('headache', 'neurological'),
  ('nausea', 'gastrointestinal'),
  ('vomiting', 'gastrointestinal'),
  ('dizziness', 'neurological'),
  ('fatigue', 'general'),
  ('sore throat', 'respiratory'),
  ('runny nose', 'respiratory'),
  ('congestion', 'respiratory'),
  ('bleeding', 'injury'),
  ('abdominal pain', 'gastrointestinal'),
  ('back pain', 'musculoskeletal'),
  ('joint pain', 'musculoskeletal'),
  ('rash', 'skin'),
  ('chills', 'general'),
  ('loss of consciousness', 'neurological')
ON CONFLICT (name) DO NOTHING;
