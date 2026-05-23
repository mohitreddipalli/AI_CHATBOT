import { NextResponse } from 'next/server'

import { registerSchema } from '@/validators/auth.validator'

import { UserRepository } from '@/repositories/user.repository'

import { hashPassword } from '@/lib/auth/password'

import { generateToken } from '@/lib/auth/jwt'
import { prisma } from '@/lib/db'

import { RateLimitService } from '@/lib/ai/security/rate-limit.service'

import { InputSanitizerService } from '@/lib/ai/security/input-sanitizer.service'

import { z } from 'zod'

export async function POST(
  req: Request
) {
  try {
    const ip =
      req.headers.get(
        'x-forwarded-for'
      ) || 'anonymous'

    const rateLimit =
      RateLimitService.check(
        ip
      )

    if (!rateLimit.allowed) {
      return NextResponse.json(
        {
          success: false,

          message:
            'Too many requests',
        },
        {
          status: 429,
        }
      )
    }

    const body =
      await req.json()

    const sanitizedBody = {
      name:
        InputSanitizerService.sanitize(
          body.name || ''
        ),

      email:
        InputSanitizerService.sanitize(
          body.email || ''
        ).toLowerCase(),

      password:
        body.password || '',
    }

    const validatedData =
      registerSchema.parse(
        sanitizedBody
      )

    const existingUser =
      await UserRepository.findByEmail(
        validatedData.email
      )

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,

          message:
            'User already exists',
        },
        {
          status: 409,
        }
      )
    }

    const hashedPassword =
      await hashPassword(
        validatedData.password
      )

    const user =
      await prisma.user.create({
        data: {
          name:
            validatedData.name,

          email:
            validatedData.email,

          password:
            hashedPassword,

          role: 'USER',

          subscriptionPlan:
            'FREE',

          emailVerified: false,

          isActive: true,
        },
      })

    const accessToken =
      generateToken({
        userId: user.id,

        email: user.email,

        role: user.role,
      })

    await prisma.securityLog.create(
      {
        data: {
          userId: user.id,

          ipAddress:
            ip,

          action:
            'USER_REGISTERED',

          status:
            'SUCCESS',
        },
      }
    )

    await prisma.notification.create(
      {
        data: {
          userId: user.id,

          title:
            'Welcome to SkillNova AI',

          message:
            'Your enterprise AI account has been created successfully.',

          type: 'SUCCESS',
        },
      }
    )

    return NextResponse.json(
      {
        success: true,

        message:
          'Registration successful',

        token:
          accessToken,

        user: {
          id: user.id,

          name:
            user.name,

          email:
            user.email,

          role:
            user.role,

          subscriptionPlan:
            user.subscriptionPlan,

          createdAt:
            user.createdAt,
        },
      },
      {
        status: 201,
      }
    )
  } catch (error) {
    if (
      error instanceof z.ZodError
    ) {
      return NextResponse.json(
        {
          success: false,

          message:
            'Validation failed',

          errors:
            error.flatten(),
        },
        {
          status: 400,
        }
      )
    }

    console.error(
      'Registration Error:',
      error
    )

    return NextResponse.json(
      {
        success: false,

        message:
          'Registration failed',
      },
      {
        status: 500,
      }
    )
  }
}