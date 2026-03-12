import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const exportFormat = searchParams.get('export')

    // Build where clause
    const whereClause: any = {}
    
    if (category && category !== 'all') {
      whereClause.triageCategory = category
    }
    
    if (startDate || endDate) {
      whereClause.createdAt = {}
      if (startDate) {
        whereClause.createdAt.gte = new Date(startDate)
      }
      if (endDate) {
        whereClause.createdAt.lte = new Date(endDate)
      }
    }

    // Get visits with filtering
    const visits = await prisma.visit.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      include: {
        patient: {
          select: {
            name: true,
            age: true,
            gender: true,
            phone: true,
            email: true,
          },
        },
        symptomLogs: {
          select: {
            symptomName: true,
          },
        },
      },
    })

    const formattedVisits = visits.map(visit => ({
      id: visit.id,
      patientName: visit.patient?.name || 'Unknown',
      patientAge: visit.patient?.age || 0,
      patientGender: visit.patient?.gender || '',
      patientPhone: visit.patient?.phone || '',
      patientEmail: visit.patient?.email || '',
      symptoms: JSON.parse(visit.symptoms),
      symptomDetails: visit.symptomLogs.map(log => log.symptomName),
      durationDays: visit.durationDays,
      severity: visit.severity,
      triageCategory: visit.triageCategory,
      notes: visit.notes,
      createdAt: visit.createdAt,
    }))

    // Handle CSV export
    if (exportFormat === 'csv') {
      const headers = [
        'Visit ID',
        'Patient Name',
        'Age',
        'Gender',
        'Phone',
        'Email',
        'Symptoms',
        'Duration (Days)',
        'Severity',
        'Triage Category',
        'Notes',
        'Date',
      ]

      const csvRows = formattedVisits.map(visit => [
        visit.id,
        visit.patientName,
        visit.patientAge,
        visit.patientGender,
        visit.patientPhone,
        visit.patientEmail,
        `"${visit.symptomDetails.join('; ')}"`,
        visit.durationDays,
        visit.severity,
        visit.triageCategory,
        `"${visit.notes || ''}"`,
        new Date(visit.createdAt).toLocaleDateString(),
      ])

      const csvContent = [headers, ...csvRows]
        .map(row => row.join(','))
        .join('\n')

      return new NextResponse(csvContent, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="triage-visits-${new Date().toISOString().split('T')[0]}.csv"`,
        },
      })
    }

    return NextResponse.json({
      success: true,
      visits: formattedVisits,
      total: formattedVisits.length,
      filters: {
        category,
        startDate,
        endDate,
      },
    })
  } catch (error) {
    console.error('Admin visits API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch visits data' },
      { status: 500 }
    )
  }
}
