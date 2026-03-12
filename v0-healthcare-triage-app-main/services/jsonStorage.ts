import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

interface HealthcareData {
  patients: any[]
  visits: any[]
  symptoms: any[]
}

const DATA_FILE = join(process.cwd(), 'data', 'healthcare-data.json')

// Initialize JSON file with default structure if it doesn't exist
function initializeJsonFile(): void {
  if (!existsSync(DATA_FILE)) {
    const defaultData: HealthcareData = {
      patients: [],
      visits: [],
      symptoms: []
    }
    writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2))
    console.log('✅ Created healthcare-data.json with default structure')
  }
}

// Read healthcare data from JSON file
export function readHealthcareData(): HealthcareData {
  initializeJsonFile()
  try {
    const data = readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    console.error('❌ Error reading healthcare data:', error)
    return { patients: [], visits: [], symptoms: [] }
  }
}

// Write healthcare data to JSON file
export function writeHealthcareData(data: HealthcareData): void {
  try {
    writeFileSync(DATA_FILE, JSON.stringify(data, null, 2))
    console.log('✅ Healthcare data saved to JSON file')
  } catch (error) {
    console.error('❌ Error writing healthcare data:', error)
  }
}

// Append patient data
export function appendPatientData(patient: any, visit: any, symptoms: string[]): void {
  const data = readHealthcareData()
  
  // Append patient if not exists
  const existingPatient = data.patients.find((p: any) => p.email === patient.email && p.name === patient.name)
  if (!existingPatient) {
    data.patients.push(patient)
    console.log('✅ Patient appended to JSON:', patient.name)
  }
  
  // Append visit
  data.visits.push(visit)
  console.log('✅ Visit appended to JSON:', visit.id)
  
  // Append symptoms
  symptoms.forEach((symptomName: string) => {
    data.symptoms.push({
      id: `SYM-${Date.now()}-${Math.random()}`,
      visitId: visit.id,
      symptomName,
      createdAt: new Date().toISOString()
    })
  })
  
  writeHealthcareData(data)
}

// Get JSON file path for reference
export function getJsonFilePath(): string {
  return DATA_FILE
}
