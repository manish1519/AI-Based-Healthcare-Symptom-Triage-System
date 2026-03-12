import { NextRequest, NextResponse } from 'next/server'
import { join } from 'path'
import { existsSync, writeFileSync, readFileSync } from 'fs'

const DB_PATH = join(process.cwd(), 'healthcare.db')

// Simple database operations using Node.js sqlite module
async function runQuery(query: string, params: any[] = []): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const sqlite3 = require('sqlite3').verbose()
    const db = new sqlite3.Database(DB_PATH, (err: Error) => {
      if (err) {
        console.error('Database connection error:', err)
        reject(err)
      }
    })

    db.serialize(() => {
      const stmt = db.prepare(query)
      stmt.run(...params, function(err: Error) {
        if (err) {
          console.error('Query error:', err)
          reject(err)
        }
      })
      
      stmt.finalize()
    })

    db.close((err: Error) => {
      if (err) {
        console.error('Database close error:', err)
        reject(err)
      } else {
        resolve([])
      }
    })
  })
}

// Initialize database with tables
async function initializeDatabase() {
  const sqlite3 = require('sqlite3').verbose()
  
  return new Promise<void>((resolve, reject) => {
    const db = new sqlite3.Database(DB_PATH, (err: Error) => {
      if (err) {
        console.error('Database connection error:', err)
        reject(err)
        return
      }
    })

    db.serialize(() => {
      // Create patients table
      db.run(`
        CREATE TABLE IF NOT EXISTS patients (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          age INTEGER NOT NULL,
          gender TEXT NOT NULL,
          email TEXT,
          phone TEXT,
          createdAt TEXT NOT NULL
        )
      `, (err: Error) => {
        if (err) console.error('Create patients table error:', err)
      })

      // Create visits table
      db.run(`
        CREATE TABLE IF NOT EXISTS visits (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          patientId INTEGER NOT NULL,
          symptoms TEXT NOT NULL,
          durationDays INTEGER NOT NULL,
          triageCategory TEXT NOT NULL,
          processingTime INTEGER,
          createdAt TEXT NOT NULL,
          FOREIGN KEY (patientId) REFERENCES patients (id)
        )
      `, (err: Error) => {
        if (err) console.error('Create visits table error:', err)
      })

      // Create symptoms table
      db.run(`
        CREATE TABLE IF NOT EXISTS symptoms (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          visitId INTEGER NOT NULL,
          symptomName TEXT NOT NULL,
          createdAt TEXT NOT NULL,
          FOREIGN KEY (visitId) REFERENCES visits (id)
        )
      `, (err: Error) => {
        if (err) console.error('Create symptoms table error:', err)
      })

      console.log('✅ Database initialized with tables')
    })

    db.close((err: Error) => {
      if (err) {
        console.error('Database close error:', err)
        reject(err)
      } else {
        resolve()
      }
    })
  })
}

const triageSchema = {
  name: (data: any) => typeof data.name === 'string' && data.name.length > 0,
  age: (data: any) => typeof data.age === 'number' && data.age >= 0 && data.age <= 150,
  gender: (data: any) => typeof data.gender === 'string' && data.gender.length > 0,
  email: (data: any) => !data.email || typeof data.email === 'string',
  phone: (data: any) => !data.phone || typeof data.phone === 'string',
  symptoms: (data: any) => Array.isArray(data.symptoms) && data.symptoms.length > 0,
  temperature: (data: any) => typeof data.temperature === 'number',
  duration: (data: any) => typeof data.duration === 'number'
}

// Triage logic
function triagePatient(data: any) {
  const { age, gender, symptoms, temperature, duration } = data
  
  const emergencySymptoms = ['chest pain', 'shortness of breath', 'unconsciousness', 'severe bleeding']
  const urgentSymptoms = ['high fever', 'severe headache', 'persistent vomiting', 'fainting']
  
  if (symptoms.some((s: string) => emergencySymptoms.includes(s.toLowerCase()))) {
    return {
      category: 'Emergency',
      recommendation: 'Call 911 or go to the nearest emergency room immediately.',
      reasoning: ['Critical symptoms detected requiring immediate emergency care'],
      confidence: 0.95
    }
  }
  
  if (temperature > 39 || symptoms.some((s: string) => urgentSymptoms.includes(s.toLowerCase()))) {
    return {
      category: 'Urgent',
      recommendation: 'Seek medical attention within 24 hours.',
      reasoning: ['High severity symptoms detected'],
      confidence: 0.90
    }
  }
  
  if (temperature > 37.5 || symptoms.length > 2) {
    return {
      category: 'Consult Doctor',
      recommendation: 'Schedule an appointment with your healthcare provider.',
      reasoning: ['Moderate symptoms requiring medical evaluation'],
      confidence: 0.85
    }
  }
  
  return {
    category: 'Self Care',
    recommendation: 'Rest, hydrate, and monitor symptoms. Seek care if symptoms worsen.',
    reasoning: ['Mild symptoms manageable with home care'],
    confidence: 0.75
  }
}

export async function POST(request: NextRequest) {
  const startTime = Date.now()
  
  try {
    const body = await request.json()
    
    // Validate input
    if (!triageSchema.name(body) || !triageSchema.age(body) || !triageSchema.gender(body) || 
        !triageSchema.symptoms(body) || !triageSchema.temperature(body) || !triageSchema.duration(body)) {
      return NextResponse.json(
        { error: 'Invalid input data' },
        { status: 400 }
      )
    }

    console.log('🔄 Starting database-only storage process...')

    // Initialize database if needed
    await initializeDatabase()

    // Step 1: Find or create patient
    const existingPatients = await runQuery('SELECT * FROM patients WHERE email = ? AND name = ?', [body.email, body.name])
    let patient = existingPatients[0]

    if (!patient) {
      await runQuery('INSERT INTO patients (name, age, gender, email, phone, createdAt) VALUES (?, ?, ?, ?, ?, ?)', 
        [body.name, body.age, body.gender, body.email, body.phone, new Date().toISOString()])
      
      // Get the newly created patient
      const newPatients = await runQuery('SELECT * FROM patients WHERE id = last_insert_rowid()', [])
      patient = newPatients[0]
      console.log('✅ Patient created in database:', patient.name)
    }

    // Step 2: Run triage rule engine
    const triageResult = triagePatient(body)

    // Step 3: Create visit record
    await runQuery('INSERT INTO visits (patientId, symptoms, durationDays, triageCategory, processingTime, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)', 
      [patient.id, JSON.stringify(body.symptoms), body.duration, triageResult.category, Date.now() - startTime, new Date().toISOString()])
    
    // Get the newly created visit
    const newVisits = await runQuery('SELECT * FROM visits WHERE id = last_insert_rowid()', [])
    const visit = newVisits[0]
    console.log('✅ Visit created in database:', visit.id)

    // Step 4: Save symptoms
    for (const symptom of body.symptoms) {
      await runQuery('INSERT INTO symptoms (visitId, symptomName, createdAt) VALUES (?, ?, ?)', 
        [visit.id, symptom, new Date().toISOString()])
    }
    console.log('✅ Symptoms saved in database:', body.symptoms.length)

    // Generate AI explanation
    const aiExplanation = [
      `TRIAGE RESULT: ${triageResult.category.toUpperCase()}`,
      '',
      'Reason:',
      `- Age: ${body.age} years`,
      `- Temperature: ${body.temperature.toFixed(1)}°C`,
      `- Symptoms: ${body.symptoms.join(', ')}`,
      `- Duration: ${body.duration} days`,
      '',
      ...triageResult.reasoning.map((r: string) => `- ${r}`),
      '',
      triageResult.category === 'Emergency' ? '- Immediate emergency care required' :
      triageResult.category === 'Urgent' ? '- Medical evaluation needed within 24 hours' :
      triageResult.category === 'Consult Doctor' ? '- Professional medical consultation advised' :
      '- Self-care measures should be sufficient'
    ]

    return NextResponse.json({
      patientId: patient.id,
      visitId: visit.id,
      triageCategory: triageResult.category,
      recommendation: triageResult.recommendation,
      reasoning: triageResult.reasoning,
      aiExplanation: aiExplanation,
      confidence: triageResult.confidence,
      timestamp: new Date().toISOString(),
      processingTime: Date.now() - startTime,
      mode: 'database-only',
      storage: {
        database: '✅ Saved to SQLite healthcare.db',
        jsonFile: '❌ No JSON storage - database only'
      }
    })
  } catch (error) {
    console.error('❌ Database triage error:', error)
    return NextResponse.json(
      { error: 'Failed to process triage request' },
      { status: 500 }
    )
  }
}
