import { NextRequest, NextResponse } from 'next/server'
import { join } from 'path'
import { existsSync, readFileSync } from 'fs'

const DB_PATH = join(process.cwd(), 'healthcare.db')

// Simple database operations using Node.js sqlite module
async function runQuery(query: string, params: any[] = []): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const sqlite3 = require('sqlite3').verbose()
    const db = new sqlite3.Database(DB_PATH, (err: Error) => {
      if (err) {
        console.error('Database connection error:', err)
        reject(err)
      }
    })

    db.serialize(() => {
      const stmt = db.prepare(query)
      stmt.run(...params, function(err: Error) {
        if (err) {
          console.error('Query error:', err)
          reject(err)
        }
      })
      
      stmt.finalize()
    })

    db.close((err: Error) => {
      if (err) {
        console.error('Database close error:', err)
        reject(err)
      } else {
        resolve([])
      }
    })
  })
}

export async function GET() {
  try {
    console.log('🔄 Reading analytics from database...')

    // Get total triage cases (visits)
    const totalCases = await runQuery('SELECT COUNT(*) as count FROM visits', [])

    // Get total patients
    const totalPatients = await runQuery('SELECT COUNT(*) as count FROM patients', [])

    // Get emergency percentage
    const emergencyVisits = await runQuery('SELECT COUNT(*) as count FROM visits WHERE triageCategory = ?', ['Emergency'])
    const emergencyPercentage = totalCases.length > 0 && totalCases[0].count > 0 ? (emergencyVisits[0].count / totalCases[0].count) * 100 : 0

    // Get average processing time
    const avgProcessingTime = await runQuery('SELECT AVG(processingTime) as avg FROM visits WHERE processingTime IS NOT NULL', [])

    // Get triage category distribution
    const emergencyCount = await runQuery('SELECT COUNT(*) as count FROM visits WHERE triageCategory = ?', ['Emergency'])
    const urgentCount = await runQuery('SELECT COUNT(*) as count FROM visits WHERE triageCategory = ?', ['Urgent'])
    const consultCount = await runQuery('SELECT COUNT(*) as count FROM visits WHERE triageCategory = ?', ['Consult Doctor'])
    const selfCareCount = await runQuery('SELECT COUNT(*) as count FROM visits WHERE triageCategory = ?', ['Self Care'])

    // Get most common symptoms
    const topSymptoms = await runQuery(`
      SELECT symptomName, COUNT(*) as count 
      FROM symptoms 
      GROUP BY symptomName 
      ORDER BY count DESC 
      LIMIT 8
    `, [])

    // Get recent cases with patient information
    const recentCases = await runQuery(`
      SELECT v.id, v.symptoms, v.durationDays, v.triageCategory, v.createdAt, v.processingTime,
             p.name, p.age, p.gender
      FROM visits v
      JOIN patients p ON v.patientId = p.id
      ORDER BY v.createdAt DESC 
      LIMIT 10
    `, [])

    // Get visits over time (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const visitsByDate = await runQuery(`
      SELECT DATE(createdAt) as date, COUNT(*) as count 
      FROM visits 
      WHERE createdAt >= ? 
      GROUP BY DATE(createdAt)
      ORDER BY date
    `, [thirtyDaysAgo.toISOString()])

    console.log('✅ Analytics loaded from database successfully')

    return NextResponse.json({
      success: true,
      summary: {
        totalCases: totalCases.length > 0 ? totalCases[0].count : 0,
        totalPatients: totalPatients.length > 0 ? totalPatients[0].count : 0,
        emergencyPercentage: parseFloat(emergencyPercentage.toFixed(1)),
        averageProcessingTime: avgProcessingTime.length > 0 ? Math.round(avgProcessingTime[0].avg) : 0
      },
      distribution: {
        emergency: emergencyCount.length > 0 ? emergencyCount[0].count : 0,
        urgent: urgentCount.length > 0 ? urgentCount[0].count : 0,
        consultDoctor: consultCount.length > 0 ? consultCount[0].count : 0,
        selfCare: selfCareCount.length > 0 ? selfCareCount[0].count : 0
      },
      topSymptoms: topSymptoms.map((item: any) => ({
        symptom: item.symptomName,
        count: item.count
      })),
      recentCases: recentCases.map((item: any) => ({
        id: item.id,
        patientName: item.name,
        age: item.age,
        gender: item.gender,
        symptoms: JSON.parse(item.symptoms),
        triageCategory: item.triageCategory,
        durationDays: item.durationDays,
        createdAt: item.createdAt,
        processingTime: item.processingTime
      })),
      visitsOverTime: visitsByDate.map((item: any) => ({
        date: item.date,
        count: item.count
      })),
      timestamp: new Date().toISOString(),
      mode: 'database-only',
      source: 'SQLite database with Node.js sqlite3'
    })
  } catch (error) {
    console.error('❌ Database analytics error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to load analytics data from database' },
      { status: 500 }
    )
  }
}
