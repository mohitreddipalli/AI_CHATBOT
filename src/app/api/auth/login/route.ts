import { NextResponse } from 'next/server'
import { loginSchema } from '@/validators/auth.validator'
import { UserRepository } from '@/repositories/user.repository'
import { comparePassword } from '@/lib/auth/password'
import { generateToken } from '@/lib/auth/jwt'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const validatedData = loginSchema.parse(body)

    const user = await UserRepository.findByEmail(
      validatedData.email
    )

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid credentials'
        },
        {
          status: 401
        }
      )
    }

    const isPasswordValid = await comparePassword(
      validatedData.password,
      user.password
    )

    if (!isPasswordValid) {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid credentials'
        },
        {
          status: 401
        }
      )
    }

    const token = generateToken({
      userId: user.id,
      email: user.email
    })

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Login failed'
      },
      {
        status: 500
      }
    )
  }
}