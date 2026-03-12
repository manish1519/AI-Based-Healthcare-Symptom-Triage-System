import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const triageSchema = z.object({
  age: z.number().min(0).max(150),
  gender: z.string(),
  symptoms: z.array(z.string()).min(1),
  temperature: z.number(),
  duration: z.number().default(0),
})

// Fallback triage logic that doesn't require database
function fallbackTriagePatient(data: z.infer<typeof triageSchema>) {
  const { age, gender, symptoms, temperature, duration } = data
  
  // Simple rule-based triage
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
  try {
    const body = await request.json()
    const validatedData = triageSchema.parse(body)

    // Use fallback triage logic
    const triageResult = fallbackTriagePatient(validatedData)
    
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
      patientId: `FALLBACK-${Date.now()}`,
      visitId: `VISIT-${Date.now()}`,
      triageCategory: triageResult.category,
      recommendation: triageResult.recommendation,
      reasoning: triageResult.reasoning,
      aiExplanation: aiExplanation,
      confidence: triageResult.confidence,
      timestamp: new Date().toISOString(),
      processingTime: 50,
      mode: 'fallback' // Indicate we're using fallback mode
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors },
        { status: 400 }
      )
    }
    
    console.error('Triage API error:', error)
    return NextResponse.json(
      { error: 'Failed to process triage request' },
      { status: 500 }
    )
  }
}
