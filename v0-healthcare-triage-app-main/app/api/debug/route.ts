import { NextRequest, NextResponse } from 'next/server'

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      databaseUrl: process.env.DATABASE_URL || 'NOT_SET',
      nodeEnv: process.env.NODE_ENV || 'NOT_SET'
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}
