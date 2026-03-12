import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ patientId: string }> }
) {
  try {
    const { patientId } = await params

    // Get patient details
    const patient = await prisma.patient.findUnique({
      where: { id: patientId },
      select: {
        id: true,
        name: true,
        age: true,
        gender: true,
        phone: true,
        email: true,
        createdAt: true,
      },
    })

    if (!patient) {
      return NextResponse.json(
        { success: false, error: 'Patient not found' },
        { status: 404 }
      )
    }

    // Get patient visits with symptom logs
    const visits = await prisma.visit.findMany({
      where: { patientId },
      orderBy: { createdAt: 'desc' },
      include: {
        symptomLogs: {
          select: {
            symptomName: true,
          },
        },
      },
    })

    const visitsWithDetails = visits.map(visit => ({
      id: visit.id,
      visitDate: visit.createdAt,
      symptoms: JSON.parse(visit.symptoms),
      symptomDetails: visit.symptomLogs.map(log => log.symptomName),
      durationDays: visit.durationDays,
      severity: visit.severity,
      triageCategory: visit.triageCategory,
      notes: visit.notes,
    }))

    return NextResponse.json({
      success: true,
      patient,
      visits: visitsWithDetails,
      totalVisits: visits.length,
    })
  } catch (error) {
    console.error('Get patient history error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch patient history' },
      { status: 500 }
    )
  }
}
