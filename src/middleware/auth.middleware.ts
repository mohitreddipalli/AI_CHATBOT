import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth/jwt'

export async function authMiddleware(
  request: NextRequest
) {
  try {
    const authorization =
      request.headers.get('authorization')

    if (!authorization) {
      return NextResponse.json(
        {
          success: false,
          message: 'Unauthorized'
        },
        {
          status: 401
        }
      )
    }

    const token = authorization.split(' ')[1]

    const payload = verifyToken(token)

    return payload
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: 'Invalid token'
      },
      {
        status: 401
      }
    )
  }
}