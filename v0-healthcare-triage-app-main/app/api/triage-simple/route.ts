import { NextRequest, NextResponse } from 'next/server'
import { writeFileSync, readFileSync, existsSync } from 'fs'
import { join } from 'path'

const DB_FILE = join(process.cwd(), 'healthcare-data.json')

// Simple file-based database that persists
function readDB() {
  if (!existsSync(DB_FILE)) {
    writeFileSync(DB_FILE, JSON.stringify({ patients: [], visits: [], symptoms: [] }, null, 2))
  }
  return JSON.parse(readFileSync(DB_FILE, 'utf-8'))
}

function writeDB(data: any) {
  writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

export async function POST(request: NextRequest) {
  const startTime = Date.now()
  
  try {
    const body = await request.json()
    
    // Simple validation
    if (!body.name || !body.age || !body.gender || !body.symptoms || !Array.isArray(body.symptoms)) {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    const db = readDB()

    // Create/find patient
    let patient = db.patients.find((p: any) => p.email === body.email && p.name === body.name)
    if (!patient) {
      patient = {
        id: `PAT-${Date.now()}`,
        name: body.name,
        age: body.age,
        gender: body.gender,
        email: body.email,
        createdAt: new Date().toISOString()
      }
      db.patients.push(patient)
    }

    // Triage logic
    let category = 'Self Care'
    if (body.symptoms.some((s: string) => ['chest pain', 'shortness of breath'].includes(s.toLowerCase()))) {
      category = 'Emergency'
    } else if (body.temperature > 39 || body.symptoms.some((s: string) => ['high fever', 'severe headache'].includes(s.toLowerCase()))) {
      category = 'Urgent'
    } else if (body.temperature > 37.5 || body.symptoms.length > 2) {
      category = 'Consult Doctor'
    }

    // Create visit
    const visit = {
      id: `VISIT-${Date.now()}`,
      patientId: patient.id,
      symptoms: JSON.stringify(body.symptoms),
      durationDays: body.duration || 0,
      triageCategory: category,
      processingTime: Date.now() - startTime,
      createdAt: new Date().toISOString()
    }
    db.visits.push(visit)

    // Create symptoms
    body.symptoms.forEach((symptom: string) => {
      db.symptoms.push({
        id: `SYM-${Date.now()}-${Math.random()}`,
        visitId: visit.id,
        symptomName: symptom,
        createdAt: new Date().toISOString()
      })
    })

    writeDB(db)

    return NextResponse.json({
      patientId: patient.id,
      visitId: visit.id,
      triageCategory: category,
      recommendation: category === 'Emergency' ? 'Call 911 immediately' : 
                   category === 'Urgent' ? 'Seek medical attention within 24 hours' :
                   category === 'Consult Doctor' ? 'Schedule appointment with healthcare provider' : 
                   'Rest and monitor symptoms',
      aiExplanation: [`TRIAGE RESULT: ${category}`],
      confidence: category === 'Emergency' ? 0.95 : category === 'Urgent' ? 0.90 : category === 'Consult Doctor' ? 0.85 : 0.75,
      timestamp: new Date().toISOString(),
      processingTime: Date.now() - startTime,
      mode: 'simple-database',
      storage: {
        database: '✅ Saved to healthcare-db.json',
        jsonFile: '❌ No separate JSON file'
      }
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process triage' }, { status: 500 })
  }
}
