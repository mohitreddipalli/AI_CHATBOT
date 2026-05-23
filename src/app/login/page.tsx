'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const response =
        await fetch(
          '/api/auth/login',
          {
            method: 'POST',
            headers: {
              'Content-Type':
                'application/json',
            },
            body: JSON.stringify({
              email,
              password,
            }),
          }
        )

      const data =
        await response.json()

      if (!response.ok) {
        throw new Error(
          data.message ||
            'Login failed'
        )
      }

      localStorage.setItem(
        'skillnova_token',
        data.token
      )

      localStorage.setItem(
        'skillnova_user',
        JSON.stringify(data.user)
      )

      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-black text-white flex items-center justify-center p-6'>
      <div className='w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8'>
        <h1 className='text-4xl font-bold mb-2'>
          SkillNova Login
        </h1>

        <p className='text-zinc-400 mb-8'>
          Access your AI platform
        </p>

        <form
          onSubmit={handleLogin}
          className='space-y-5'
        >
          <input
            type='email'
            placeholder='Email'
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className='w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none'
            required
          />

          <input
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className='w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none'
            required
          />

          {error && (
            <div className='text-red-500 text-sm'>
              {error}
            </div>
          )}

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-white text-black rounded-xl py-3 font-semibold'
          >
            {loading
              ? 'Signing In...'
              : 'Login'}
          </button>
        </form>

        <p className='text-zinc-400 text-sm mt-6'>
          Don&apos;t have an
          account?
          <a
            href='/register'
            className='text-white ml-2'
          >
            Register
          </a>
        </p>
      </div>
    </div>
  )
}