import { NextRequest, NextResponse } from 'next/server'

// Sample analytics data for demonstration
const SAMPLE_ANALYTICS = {
  summary: {
    totalCases: 156,
    totalPatients: 42,
    averageTemperature: 37.2,
    maxTemperature: 40.5,
    minTemperature: 36.1,
    emergencyPercentage: 15.4,
    averageProcessingTime: 85
  },
  distribution: {
    emergency: 24,
    urgent: 38,
    consultDoctor: 62,
    selfCare: 32
  },
  topSymptoms: [
    { symptom: 'fever', count: 89 },
    { symptom: 'cough', count: 76 },
    { symptom: 'headache', count: 65 },
    { symptom: 'chest pain', count: 24 },
    { symptom: 'shortness of breath', count: 18 },
    { symptom: 'fatigue', count: 52 },
    { symptom: 'nausea', count: 31 },
    { symptom: 'body aches', count: 28 }
  ],
  recentCases: [
    {
      id: '1',
      patientId: 'PAT-001',
      patientName: 'John Smith',
      age: 35,
      gender: 'Male',
      symptoms: ['fever', 'cough'],
      temperature: 38.5,
      triageCategory: 'Consult Doctor',
      confidence: 0.85,
      timestamp: '2026-03-11T09:30:00Z',
      processingTime: 78
    },
    {
      id: '2',
      patientId: 'PAT-002',
      patientName: 'Sarah Johnson',
      age: 28,
      gender: 'Female',
      symptoms: ['chest pain', 'shortness of breath'],
      temperature: 37.8,
      triageCategory: 'Emergency',
      confidence: 0.95,
      timestamp: '2026-03-11T08:45:00Z',
      processingTime: 92
    },
    {
      id: '3',
      patientId: 'PAT-003',
      patientName: 'Michael Brown',
      age: 45,
      gender: 'Male',
      symptoms: ['runny nose', 'mild headache'],
      temperature: 36.9,
      triageCategory: 'Self Care',
      confidence: 0.75,
      timestamp: '2026-03-11T08:15:00Z',
      processingTime: 65
    }
  ],
  visitsOverTime: [
    { date: '2026-03-07', count: 18 },
    { date: '2026-03-08', count: 24 },
    { date: '2026-03-09', count: 32 },
    { date: '2026-03-10', count: 28 },
    { date: '2026-03-11', count: 54 }
  ]
}

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      message: 'Analytics data loaded (fallback mode)',
      ...SAMPLE_ANALYTICS,
      mode: 'fallback' // Indicate we're using fallback data
    })
  } catch (error) {
    console.error('Analytics API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to load analytics data' },
      { status: 500 }
    )
  }
}
