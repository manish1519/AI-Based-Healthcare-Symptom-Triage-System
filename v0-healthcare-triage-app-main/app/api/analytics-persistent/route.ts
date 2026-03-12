import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get total triage cases (visits)
    const totalCases = await prisma.visit.count()

    // Get total patients
    const totalPatients = await prisma.patient.count()

    // Get emergency percentage
    const emergencyVisits = await prisma.visit.count({
      where: {
        triageCategory: 'Emergency'
      }
    })
    const emergencyPercentage = totalCases > 0 ? (emergencyVisits / totalCases) * 100 : 0

    // Get average processing time
    const avgProcessingTime = await prisma.visit.aggregate({
      _avg: {
        processingTime: true
      },
      where: {
        processingTime: {
          not: null
        }
      }
    })

    // Get triage category distribution
    const distribution = {
      emergency: await prisma.visit.count({
        where: { triageCategory: 'Emergency' }
      }),
      urgent: await prisma.visit.count({
        where: { triageCategory: 'Urgent' }
      }),
      consultDoctor: await prisma.visit.count({
        where: { triageCategory: 'Consult Doctor' }
      }),
      selfCare: await prisma.visit.count({
        where: { triageCategory: 'Self Care' }
      })
    }

    // Get most common symptoms
    const topSymptoms = await prisma.symptomLog.groupBy({
      by: ['symptomName'],
      _count: {
        symptomName: true
      },
      orderBy: {
        _count: {
          symptomName: 'desc'
        }
      },
      take: 8
    })

    // Get recent cases with patient information
    const recentCases = await prisma.visit.findMany({
      include: {
        patient: {
          select: {
            name: true,
            age: true,
            gender: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 10
    })

    // Format recent cases
    const formattedRecentCases = recentCases.map(visit => ({
      id: visit.id,
      patientName: visit.patient.name,
      age: visit.patient.age,
      gender: visit.patient.gender,
      symptoms: JSON.parse(visit.symptoms),
      triageCategory: visit.triageCategory,
      durationDays: visit.durationDays,
      createdAt: visit.createdAt,
      processingTime: visit.processingTime
    }))

    // Get visits over time (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const visitsByDate = await prisma.visit.groupBy({
      by: ['createdAt'],
      where: {
        createdAt: {
          gte: thirtyDaysAgo
        }
      },
      _count: {
        createdAt: true
      }
    })

    // Format visits by date
    const visitsOverTime = visitsByDate.map(item => ({
      date: item.createdAt.toISOString().split('T')[0],
      count: item._count.createdAt
    }))

    return NextResponse.json({
      success: true,
      summary: {
        totalCases,
        totalPatients,
        emergencyPercentage: parseFloat(emergencyPercentage.toFixed(1)),
        averageProcessingTime: avgProcessingTime._avg.processingTime ? Math.round(avgProcessingTime._avg.processingTime) : 0
      },
      distribution,
      topSymptoms: topSymptoms.map(item => ({
        symptom: item.symptomName,
        count: item._count.symptomName
      })),
      recentCases: formattedRecentCases,
      visitsOverTime,
      timestamp: new Date().toISOString(),
      mode: 'persistent-database'
    })
  } catch (error) {
    console.error('Analytics API error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to load analytics data' },
      { status: 500 }
    )
  }
}
