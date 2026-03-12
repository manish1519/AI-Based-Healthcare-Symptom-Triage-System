import { PrismaClient } from '@prisma/client'

class DatabaseService {
  private static instance: PrismaClient | null = null

  static getInstance(): PrismaClient {
    if (!this.instance) {
      this.instance = new PrismaClient()
    }
    return this.instance
  }

  static async disconnect() {
    if (this.instance) {
      await this.instance.$disconnect()
      this.instance = null
    }
  }
}

export const db = DatabaseService.getInstance()
