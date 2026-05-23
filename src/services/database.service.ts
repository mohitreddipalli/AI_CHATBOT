import { prisma } from '@/lib/database/prisma'

export class DatabaseService {
  static user = prisma.user

  static chatThread = prisma.chatThread

  static message = prisma.message

  static analytics = prisma.analytics

  static report = prisma.report

  static aiLog = prisma.aILog
}