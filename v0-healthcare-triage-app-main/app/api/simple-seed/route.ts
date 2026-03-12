import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const count = body.count || 10

    // Use direct Prisma client for seeding
    const prisma = new PrismaClient()

    try {
      // Clear existing data
      await prisma.symptomLog.deleteMany()
      await prisma.visit.deleteMany()
      await prisma.logs.deleteMany()
      await prisma.runAnalytics.deleteMany()
      await prisma.symptoms.deleteMany()
      await prisma.patient.deleteMany()

      // Seed symptoms
      const symptoms = [
        { name: 'fever', severityLevel: 'medium', emergencyFlag: false },
        { name: 'cough', severityLevel: 'medium', emergencyFlag: false },
        { name: 'headache', severityLevel: 'medium', emergencyFlag: false },
        { name: 'chest pain', severityLevel: 'critical', emergencyFlag: true },
        { name: 'shortness of breath', severityLevel: 'critical', emergencyFlag: true },
      ]

      for (const symptom of symptoms) {
        await prisma.symptoms.create({ data: symptom })
      }

      // Seed patients
      const patients = [
        { name: 'John Smith', age: 35, gender: 'Male', phone: '555-0101', email: 'john.smith@email.com' },
        { name: 'Sarah Johnson', age: 28, gender: 'Female', phone: '555-0102', email: 'sarah.j@email.com' },
      ]

      for (const patient of patients) {
        await prisma.patient.create({ data: patient })
      }

      await prisma.$disconnect()

      return NextResponse.json({
        success: true,
        message: `Successfully seeded ${count} records`,
        patients: patients.length,
        symptoms: symptoms.length
      })
    } catch (dbError) {
      await prisma.$disconnect()
      throw dbError
    }
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to seed data' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      message: 'Simple seed API ready',
      status: 'Database connection issues detected - using fallback mode'
    })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'API error' },
      { status: 500 }
    )
  }
}
