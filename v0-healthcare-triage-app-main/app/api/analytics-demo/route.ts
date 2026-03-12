import { NextRequest, NextResponse } from 'next/server'

// In-memory storage (shared with triage-demo)
declare global {
  var demoPatients: any[]
  var demoVisits: any[]
  var demoSymptoms: any[]
}

// Initialize global arrays if they don't exist
if (!global.demoPatients) global.demoPatients = []
if (!global.demoVisits) global.demoVisits = []
if (!global.demoSymptoms) global.demoSymptoms = []

const patients = global.demoPatients
const visits = global.demoVisits
const symptoms = global.demoSymptoms

export async function GET() {
  try {
    // Get total triage cases (visits)
    const totalCases = visits.length

    // Get total patients
    const totalPatients = patients.length

    // Get emergency percentage
    const emergencyVisits = visits.filter(v => v.triageCategory === 'Emergency').length
    const emergencyPercentage = totalCases > 0 ? (emergencyVisits / totalCases) * 100 : 0

    // Get average processing time
    const avgProcessingTime = visits.length > 0 
      ? visits.reduce((sum, v) => sum + (v.processingTime || 0), 0) / visits.length 
      : 0

    // Get triage category distribution
    const distribution = {
      emergency: visits.filter(v => v.triageCategory === 'Emergency').length,
      urgent: visits.filter(v => v.triageCategory === 'Urgent').length,
      consultDoctor: visits.filter(v => v.triageCategory === 'Consult Doctor').length,
      selfCare: visits.filter(v => v.triageCategory === 'Self Care').length
    }

    // Get most common symptoms
    const symptomCounts: Record<string, number> = {}
    symptoms.forEach(s => {
      symptomCounts[s.symptomName] = (symptomCounts[s.symptomName] || 0) + 1
    })
    
    const topSymptoms = Object.entries(symptomCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 8)
      .map(([symptom, count]) => ({ symptom, count }))

    // Get recent cases with patient information
    const recentCases = visits
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .map(visit => {
        const patient = patients.find(p => p.id === visit.patientId)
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

    const visitsByDate = visits
      .filter(v => new Date(v.createdAt) >= thirtyDaysAgo)
      .reduce((acc: Record<string, number>, visit) => {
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
      mode: 'in-memory-demo',
      note: 'Using in-memory storage for demonstration. Replace with real database when Prisma issues are resolved.'
    })
  } catch (error) {
    console.error('Analytics API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to load analytics data' },
      { status: 500 }
    )
  }
}
