import { NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

const DB_FILE = join(process.cwd(), 'healthcare-data.json')

function readDB() {
  if (!existsSync(DB_FILE)) {
    writeFileSync(DB_FILE, JSON.stringify({ patients: [], visits: [], symptoms: [] }, null, 2))
  }
  return JSON.parse(readFileSync(DB_FILE, 'utf-8'))
}

export async function GET() {
  try {
    console.log('🔄 Reading ALL historical analytics from database...')
    
    const db = readDB()

    // Calculate analytics from ALL records (no date filters)
    const totalCases = db.visits.length
    const totalPatients = db.patients.length
    const emergencyVisits = db.visits.filter((v: any) => v.triageCategory === 'Emergency').length
    const emergencyPercentage = totalCases > 0 ? (emergencyVisits / totalCases) * 100 : 0

    // Category distribution from ALL visits
    const distribution = {
      emergency: db.visits.filter((v: any) => v.triageCategory === 'Emergency').length,
      urgent: db.visits.filter((v: any) => v.triageCategory === 'Urgent').length,
      consultDoctor: db.visits.filter((v: any) => v.triageCategory === 'Consult Doctor').length,
      selfCare: db.visits.filter((v: any) => v.triageCategory === 'Self Care').length
    }

    // Most common symptoms from ALL symptoms
    const symptomCounts: Record<string, number> = {}
    db.symptoms.forEach((s: any) => {
      symptomCounts[s.symptomName] = (symptomCounts[s.symptomName] || 0) + 1
    })

    const topSymptoms = Object.entries(symptomCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([symptom, count]) => ({ symptom, count }))

    // Recent cases from ALL visits, ordered by latest timestamp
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

    // Visits over time from ALL data (grouped by date)
    const visitsByDate = db.visits.reduce((acc: Record<string, number>, visit: any) => {
      const date = visit.createdAt.split('T')[0]
      acc[date] = (acc[date] || 0) + 1
      return acc
    }, {})

    const visitsOverTime = Object.entries(visitsByDate)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date))

    console.log('✅ Analytics loaded with ALL historical data successfully')

    return NextResponse.json({
      success: true,
      summary: {
        totalCases,
        totalPatients,
        emergencyPercentage: parseFloat(emergencyPercentage.toFixed(1)),
        averageProcessingTime: db.visits.length > 0 ? 
          Math.round(db.visits.reduce((sum: number, v: any) => sum + (v.processingTime || 0), 0) / db.visits.length) : 0
      },
      distribution,
      topSymptoms,
      recentCases,
      visitsOverTime,
      timestamp: new Date().toISOString(),
      mode: 'all-historical-data',
      source: 'healthcare-db.json - ALL records'
    })
  } catch (error) {
    console.error('❌ Analytics error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to load analytics data' },
      { status: 500 }
    )
  }
}
