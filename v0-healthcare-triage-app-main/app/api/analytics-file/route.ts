import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

// File-based persistent storage
const DB_FILE = join(process.cwd(), 'healthcare-data.json')

// Initialize database file if it doesn't exist
function initDatabase() {
  if (!existsSync(DB_FILE)) {
    writeFileSync(DB_FILE, JSON.stringify({
      patients: [],
      visits: [],
      symptoms: []
    }, null, 2))
  }
}

// Read database
function readDatabase() {
  initDatabase()
  const data = readFileSync(DB_FILE, 'utf-8')
  return JSON.parse(data)
}

export async function GET() {
  try {
    // Read database
    const db = readDatabase()

    // Get total triage cases (visits)
    const totalCases = db.visits.length

    // Get total patients
    const totalPatients = db.patients.length

    // Get emergency percentage
    const emergencyVisits = db.visits.filter((v: any) => v.triageCategory === 'Emergency').length
    const emergencyPercentage = totalCases > 0 ? (emergencyVisits / totalCases) * 100 : 0

    // Get average processing time
    const avgProcessingTime = db.visits.length > 0 
      ? db.visits.reduce((sum: number, v: any) => sum + (v.processingTime || 0), 0) / db.visits.length 
      : 0

    // Get triage category distribution
    const distribution = {
      emergency: db.visits.filter((v: any) => v.triageCategory === 'Emergency').length,
      urgent: db.visits.filter((v: any) => v.triageCategory === 'Urgent').length,
      consultDoctor: db.visits.filter((v: any) => v.triageCategory === 'Consult Doctor').length,
      selfCare: db.visits.filter((v: any) => v.triageCategory === 'Self Care').length
    }

    // Get most common symptoms
    const symptomCounts: Record<string, number> = {}
    db.symptoms.forEach((s: any) => {
      symptomCounts[s.symptomName] = (symptomCounts[s.symptomName] || 0) + 1
    })
    
    const topSymptoms = Object.entries(symptomCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([symptom, count]) => ({ symptom, count }))

    // Get recent cases with patient information
    const recentCases = db.visits
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .map((visit: any) => {
        const patient = db.patients.find((p: any) => p.id === visit.patientId)
        return {
          id: visit.id,
          patientName: patient?.name || 'Unknown',
          age: patient?.age || 0,
          gender: patient?.gender || 'Unknown',
          symptoms: JSON.parse(visit.symptoms),
          triageCategory: visit.triageCategory,
          durationDays: visit.durationDays,
          createdAt: visit.createdAt,
          processingTime: visit.processingTime
        }
      })

    // Get visits over time (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const visitsByDate = db.visits
      .filter((v: any) => new Date(v.createdAt) >= thirtyDaysAgo)
      .reduce((acc: Record<string, number>, visit: any) => {
        const date = visit.createdAt.split('T')[0]
        acc[date] = (acc[date] || 0) + 1
        return acc
      }, {})

    const visitsOverTime = Object.entries(visitsByDate)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date))

    return NextResponse.json({
      success: true,
      summary: {
        totalCases,
        totalPatients,
        emergencyPercentage: parseFloat(emergencyPercentage.toFixed(1)),
        averageProcessingTime: Math.round(avgProcessingTime)
      },
      distribution,
      topSymptoms,
      recentCases,
      visitsOverTime,
      timestamp: new Date().toISOString(),
      mode: 'file-persistent'
    })
  } catch (error) {
    console.error('Analytics API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to load analytics data' },
      { status: 500 }
    )
  }
}
