import jwt from 'jsonwebtoken'

const JWT_SECRET =
  process.env.JWT_SECRET ||
  'skillnova-secret-key'

export type JwtPayload = {
  userId: string
  email: string
  role?: string
}

export const generateToken = (
  payload: JwtPayload
) => {
  return jwt.sign(
    payload,
    JWT_SECRET,
    {
      expiresIn: '7d',
    }
  )
}

export const generateAccessToken = (
  payload: JwtPayload
) => {
  return jwt.sign(
    payload,
    JWT_SECRET,
    {
      expiresIn: '7d',
    }
  )
}

export const verifyToken = (
  token: string
) => {
  try {
    return jwt.verify(
      token,
      JWT_SECRET
    ) as JwtPayload
  } catch {
    return null
  }
}