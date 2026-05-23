import { prisma } from '@/lib/database/prisma'

export class UserRepository {
  static async create(data: {
    email: string
    password: string
    name: string
  }) {
    return prisma.user.create({
      data
    })
  }

  static async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: {
        email
      }
    })
  }

  static async findById(id: string) {
    return prisma.user.findUnique({
      where: {
        id
      }
    })
  }
}