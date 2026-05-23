'use client'

import { useState } from 'react'

import { useRouter } from 'next/navigation'

export default function RegisterPage() {
  const router = useRouter()

  const [name, setName] =
    useState('')

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [error, setError] =
    useState('')

  const handleRegister =
    async (
      e: React.FormEvent
    ) => {
      e.preventDefault()

      try {
        setLoading(true)

        setError('')

        const response =
          await fetch(
            '/api/auth/register',
            {
              method: 'POST',

              headers: {
                'Content-Type':
                  'application/json',
              },

              body: JSON.stringify({
                name,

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
              'Registration failed'
          )
        }

        localStorage.setItem(
          'skillnova_token',
          data.token
        )

        localStorage.setItem(
          'skillnova_user',
          JSON.stringify(
            data.user
          )
        )

        router.push(
          '/dashboard'
        )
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
          Create Account
        </h1>

        <p className='text-zinc-400 mb-8'>
          Join SkillNova AI
        </p>

        <form
          onSubmit={
            handleRegister
          }
          className='space-y-5'
        >
          <input
            type='text'
            placeholder='Full Name'
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            className='w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none'
            required
          />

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
              ? 'Creating Account...'
              : 'Register'}
          </button>
        </form>

        <p className='text-zinc-400 text-sm mt-6'>
          Already have an
          account?
          <a
            href='/login'
            className='text-white ml-2'
          >
            Login
          </a>
        </p>
      </div>
    </div>
  )
}