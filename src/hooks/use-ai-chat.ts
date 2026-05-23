'use client'

import { useState } from 'react'

export function useAIChat() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    try {
      setLoading(true)
      setResponse('')

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message
        })
      })

      if (!res.body) {
        setLoading(false)
        return
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } =
          await reader.read()

        if (done) {
          break
        }

        const chunk =
          decoder.decode(value)

        setResponse(prev => prev + chunk)
      }
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return {
    message,
    setMessage,
    response,
    loading,
    sendMessage
  }
}