import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const patientSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.number().min(0, 'Age must be positive').max(150, 'Age must be realistic'),
  gender: z.string().min(1, 'Gender is required'),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = patientSchema.parse(body)
    
    const patient = await prisma.patient.create({
      data: {
        name: validatedData.name,
        age: validatedData.age,
        gender: validatedData.gender,
        phone: validatedData.phone || null,
        email: validatedData.email || null,
      },
    })
    
    return NextResponse.json({ 
      success: true, 
      patientId: patient.id,
      patient: {
        id: patient.id,
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        phone: patient.phone,
        email: patient.email,
        createdAt: patient.createdAt
      }
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors },
        { status: 400 }
      )
    }
    
    console.error('Patient registration error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to register patient' },
      { status: 500 }
    )
  }
}
