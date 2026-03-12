import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

const SAMPLE_PATIENTS = [
  { name: 'John Smith', age: 35, gender: 'Male', phone: '555-0101', email: 'john.smith@email.com' },
  { name: 'Sarah Johnson', age: 28, gender: 'Female', phone: '555-0102', email: 'sarah.j@email.com' },
  { name: 'Michael Brown', age: 45, gender: 'Male', phone: '555-0103', email: 'm.brown@email.com' },
  { name: 'Emily Davis', age: 32, gender: 'Female', phone: '555-0104', email: 'emily.d@email.com' },
  { name: 'Robert Wilson', age: 58, gender: 'Male', phone: '555-0105', email: 'r.wilson@email.com' },
  { name: 'Lisa Anderson', age: 41, gender: 'Female', phone: '555-0106', email: 'lisa.a@email.com' },
  { name: 'David Martinez', age: 29, gender: 'Male', phone: '555-0107', email: 'd.martinez@email.com' },
  { name: 'Jennifer Taylor', age: 37, gender: 'Female', phone: '555-0108', email: 'j.taylor@email.com' },
  { name: 'William Thomas', age: 52, gender: 'Male', phone: '555-0109', email: 'w.thomas@email.com' },
  { name: 'Jessica White', age: 26, gender: 'Female', phone: '555-0110', email: 'j.white@email.com' },
]

const SAMPLE_SYMPTOMS_DATA = [
  { name: 'fever', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'cough', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'headache', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'chest pain', severityLevel: 'critical' as const, emergencyFlag: true },
  { name: 'shortness of breath', severityLevel: 'critical' as const, emergencyFlag: true },
  { name: 'nausea', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'fatigue', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'sore throat', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'runny nose', severityLevel: 'low' as const, emergencyFlag: false },
  { name: 'body aches', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'severe headache', severityLevel: 'high' as const, emergencyFlag: false },
  { name: 'dizziness', severityLevel: 'high' as const, emergencyFlag: false },
  { name: 'vomiting', severityLevel: 'high' as const, emergencyFlag: false },
  { name: 'stomach pain', severityLevel: 'medium' as const, emergencyFlag: false },
  { name: 'diarrhea', severityLevel: 'medium' as const, emergencyFlag: false },
]

const TRIAGE_CATEGORIES = ['Emergency', 'Urgent', 'Consult Doctor', 'Self Care']

function getRandomSymptoms(count: number): string[] {
  const shuffled = [...SAMPLE_SYMPTOMS_DATA].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count).map(s => s.name)
}

function getRandomTriageCategory(): string {
  return TRIAGE_CATEGORIES[Math.floor(Math.random() * TRIAGE_CATEGORIES.length)]
}

function getRandomDaysAgo(): number {
  return Math.floor(Math.random() * 30) + 1
}

function getRandomTemperature(): number {
  return parseFloat((Math.random() * 4 + 36).toFixed(1))
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const count = body.count || 50

    // Clear existing data
    await prisma.symptomLog.deleteMany()
    await prisma.visit.deleteMany()
    await prisma.logs.deleteMany()
    await prisma.runAnalytics.deleteMany()
    await prisma.symptoms.deleteMany()
    await prisma.patient.deleteMany()

    // Seed symptoms
    for (const symptom of SAMPLE_SYMPTOMS_DATA) {
      await prisma.symptoms.create({
        data: symptom,
      })
    }

    // Seed patients
    const createdPatients = []
    for (const patient of SAMPLE_PATIENTS) {
      const created = await prisma.patient.create({
        data: patient,
      })
      createdPatients.push(created)
    }

    // Seed visits
    for (let i = 0; i < count; i++) {
      const patient = createdPatients[Math.floor(Math.random() * createdPatients.length)]
      const symptoms = getRandomSymptoms(Math.floor(Math.random() * 4) + 1)
      const triageCategory = getRandomTriageCategory()
      const duration = Math.floor(Math.random() * 14) + 1
      const temperature = getRandomTemperature()
      
      const daysAgo = getRandomDaysAgo()
      const createdAt = new Date()
      createdAt.setDate(createdAt.getDate() - daysAgo)

      const visit = await prisma.visit.create({
        data: {
          patientId: patient.id,
          symptoms: JSON.stringify(symptoms),
          durationDays: duration,
          severity: triageCategory,
          triageCategory,
          notes: `Generated visit #${i + 1}`,
        },
      })

      // Create symptom logs
      for (const symptom of symptoms) {
        await prisma.symptomLog.create({
          data: {
            visitId: visit.id,
            symptomName: symptom,
          },
        })
      }

      // Create analytics record
      await prisma.runAnalytics.create({
        data: {
          triageCategory,
          processingTime: Math.random() * 200 + 50,
          visitId: visit.id,
        },
      })

      // Create log entry
      await prisma.logs.create({
        data: {
          runId: `SEED-RUN-${i + 1}`,
          inputSymptoms: JSON.stringify(symptoms),
          triageDecision: triageCategory,
          ruleTriggered: `Seed data generation - ${triageCategory}`,
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: `Successfully seeded ${count} synthetic visits with ${SAMPLE_PATIENTS.length} patients and ${SAMPLE_SYMPTOMS_DATA.length} symptoms`,
      patients: SAMPLE_PATIENTS.length,
      visits: count,
      symptoms: SAMPLE_SYMPTOMS_DATA.length,
    })
  } catch (error) {
    console.error('Seed data error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to seed data' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const stats = {
      patients: await prisma.patient.count(),
      visits: await prisma.visit.count(),
      symptoms: await prisma.symptoms.count(),
      logs: await prisma.logs.count(),
      analytics: await prisma.runAnalytics.count(),
    }

    return NextResponse.json({
      success: true,
      message: 'Database statistics',
      stats,
    })
  } catch (error) {
    console.error('Get seed stats error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to get stats' },
      { status: 500 }
    )
  }
}
