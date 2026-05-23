'use client'

import { useState } from 'react'

export function useAIStream() {
  const [streaming, setStreaming] =
    useState(false)

  async function streamAI(
    query: string,
    onUpdate: (
      text: string
    ) => void
  ) {
    setStreaming(true)

    const response =
      await fetch(
        '/api/auth/ai/stream',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            query,
          }),
        }
      )

    const reader =
      response.body?.getReader()

    const decoder =
      new TextDecoder()

    let finalText = ''

    if (!reader) {
      setStreaming(false)

      return
    }

    while (true) {
      const {
        done,
        value,
      } =
        await reader.read()

      if (done) {
        break
      }

      const chunk =
        decoder.decode(
          value
        )

      const lines =
        chunk.split('\n')

      for (const line of lines) {
        if (
          line.startsWith(
            'data: '
          )
        ) {
          try {
            const parsed =
              JSON.parse(
                line.replace(
                  'data: ',
                  ''
                )
              )

            finalText =
              parsed.content

            onUpdate(
              finalText
            )
          } catch {}
        }
      }
    }

    setStreaming(false)
  }

  return {
    streamAI,

    streaming,
  }
}