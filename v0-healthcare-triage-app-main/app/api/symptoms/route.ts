import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const symptomSchema = z.object({
  name: z.string().min(1, 'Symptom name is required'),
  severityLevel: z.enum(['low', 'medium', 'high', 'critical']),
  emergencyFlag: z.boolean().default(false),
})

export async function GET() {
  try {
    const symptoms = await prisma.symptoms.findMany({
      orderBy: { name: 'asc' },
    })

    return NextResponse.json({
      success: true,
      symptoms: symptoms.map(symptom => ({
        id: symptom.id,
        name: symptom.name,
        severityLevel: symptom.severityLevel,
        emergencyFlag: symptom.emergencyFlag,
      })),
    })
  } catch (error) {
    console.error('Get symptoms error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch symptoms' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = symptomSchema.parse(body)

    const symptom = await prisma.symptoms.create({
      data: {
        name: validatedData.name,
        severityLevel: validatedData.severityLevel,
        emergencyFlag: validatedData.emergencyFlag,
      },
    })

    return NextResponse.json({
      success: true,
      symptom: {
        id: symptom.id,
        name: symptom.name,
        severityLevel: symptom.severityLevel,
        emergencyFlag: symptom.emergencyFlag,
      },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors },
        { status: 400 }
      )
    }
    
    console.error('Create symptom error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create symptom' },
      { status: 500 }
    )
  }
}
