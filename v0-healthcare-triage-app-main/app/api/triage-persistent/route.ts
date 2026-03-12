import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const triageSchema = z.object({
  name: z.string().min(1),
  age: z.number().min(0).max(150),
  gender: z.string(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  symptoms: z.array(z.string()).min(1),
  temperature: z.number(),
  duration: z.number().default(0),
})

// Triage logic
function triagePatient(data: z.infer<typeof triageSchema>) {
  const { age, gender, symptoms, temperature, duration } = data
  
  const emergencySymptoms = ['chest pain', 'shortness of breath', 'unconsciousness', 'severe bleeding']
  const urgentSymptoms = ['high fever', 'severe headache', 'persistent vomiting', 'fainting']
  
  if (symptoms.some(s => emergencySymptoms.includes(s.toLowerCase()))) {
    return {
      category: 'Emergency',
      recommendation: 'Call 911 or go to the nearest emergency room immediately.',
      reasoning: ['Critical symptoms detected requiring immediate emergency care'],
      confidence: 0.95
    }
  }
  
  if (temperature > 39 || symptoms.some(s => urgentSymptoms.includes(s.toLowerCase()))) {
    return {
      category: 'Urgent',
      recommendation: 'Seek medical attention within 24 hours.',
      reasoning: ['High severity symptoms detected'],
      confidence: 0.90
    }
  }
  
  if (temperature > 37.5 || symptoms.length > 2) {
    return {
      category: 'Consult Doctor',
      recommendation: 'Schedule an appointment with your healthcare provider.',
      reasoning: ['Moderate symptoms requiring medical evaluation'],
      confidence: 0.85
    }
  }
  
  return {
    category: 'Self Care',
    recommendation: 'Rest, hydrate, and monitor symptoms. Seek care if symptoms worsen.',
    reasoning: ['Mild symptoms manageable with home care'],
    confidence: 0.75
  }
}

export async function POST(request: NextRequest) {
  const startTime = Date.now()
  
  try {
    const body = await request.json()
    const validatedData = triageSchema.parse(body)

    // Step 1: Find or create patient
    let patient = await prisma.patient.findFirst({
      where: {
        email: validatedData.email,
        name: validatedData.name
      }
    })

    if (!patient) {
      patient = await prisma.patient.create({
        data: {
          name: validatedData.name,
          age: validatedData.age,
          gender: validatedData.gender,
          email: validatedData.email,
          phone: validatedData.phone,
        }
      })
    }

    // Step 2: Run triage rule engine
    const triageResult = triagePatient(validatedData)

    // Step 3: Create Visit record
    const visit = await prisma.visit.create({
      data: {
        patientId: patient.id,
        symptoms: JSON.stringify(validatedData.symptoms),
        durationDays: validatedData.duration,
        triageCategory: triageResult.category,
        processingTime: Date.now() - startTime,
      }
    })

    // Step 4: Save symptoms in SymptomLog table
    for (const symptom of validatedData.symptoms) {
      await prisma.symptomLog.create({
        data: {
          visitId: visit.id,
          symptomName: symptom,
        }
      })
    }

    // Generate AI explanation
    const aiExplanation = [
      `TRIAGE RESULT: ${triageResult.category.toUpperCase()}`,
      '',
      'Reason:',
      `- Age: ${validatedData.age} years`,
      `- Temperature: ${validatedData.temperature.toFixed(1)}°C`,
      `- Symptoms: ${validatedData.symptoms.join(', ')}`,
      `- Duration: ${validatedData.duration} days`,
      '',
      ...triageResult.reasoning.map(r => `- ${r}`),
      '',
      triageResult.category === 'Emergency' ? '- Immediate emergency care required' :
      triageResult.category === 'Urgent' ? '- Medical evaluation needed within 24 hours' :
      triageResult.category === 'Consult Doctor' ? '- Professional medical consultation advised' :
      '- Self-care measures should be sufficient'
    ]

    return NextResponse.json({
      patientId: patient.id,
      visitId: visit.id,
      triageCategory: triageResult.category,
      recommendation: triageResult.recommendation,
      reasoning: triageResult.reasoning,
      aiExplanation: aiExplanation,
      confidence: triageResult.confidence,
      timestamp: new Date().toISOString(),
      processingTime: Date.now() - startTime,
      mode: 'persistent-database'
    })
  } catch (error) {
    console.error('Triage API error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to process triage request' },
      { status: 500 }
    )
  }
}
