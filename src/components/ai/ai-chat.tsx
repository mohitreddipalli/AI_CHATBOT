'use client'

import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Loader2,
  RotateCcw,
  Cpu,
  Send,
  Sparkles,
  Bot,
  User,
  Trash2,
} from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'

  content: string

  model?: string

  confidence?: string

  timestamp?: string

  streaming?: boolean
}

export function AIChat() {
  const [messages, setMessages] =
    useState<Message[]>([])

  const [input, setInput] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  const [historyLoaded, setHistoryLoaded] =
    useState(false)

  const [streamingText, setStreamingText] =
    useState('')

  const [sessionId] = useState(() => {
    if (
      typeof window !==
      'undefined'
    ) {
      const existing =
        localStorage.getItem(
          'skillnova-session'
        )

      if (existing) {
        return existing
      }

      const newId =
        crypto.randomUUID()

      localStorage.setItem(
        'skillnova-session',
        newId
      )

      return newId
    }

    return 'default'
  })

  const bottomRef =
    useRef<HTMLDivElement>(null)

  const textareaRef =
    useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    async function loadHistory() {
      try {
        const response =
          await fetch(
            `/api/auth/ai/history?sessionId=${sessionId}`
          )

        const data =
          await response.json()

        if (
          data.success &&
          Array.isArray(
            data.messages
          )
        ) {
          const formatted =
            data.messages.map(
              (msg: any) => ({
                role: msg.role,

                content:
                  msg.message,

                model:
                  msg.model ||
                  'groq',

                confidence:
                  msg.confidence ||
                  '97%',

                timestamp:
                  new Date(
                    msg.created_at
                  ).toLocaleTimeString(),
              })
            )

          setMessages(formatted)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setHistoryLoaded(true)
      }
    }

    loadHistory()
  }, [sessionId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView(
      {
        behavior: 'smooth',
      }
    )
  }, [
    messages,
    loading,
    streamingText,
  ])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height =
        'auto'

      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [input])

  async function clearHistory() {
    try {
      await fetch(
        `/api/auth/ai/history?sessionId=${sessionId}`,
        {
          method: 'DELETE',
        }
      )

      setMessages([])
    } catch (error) {
      console.error(error)
    }
  }

  async function sendMessage(
    retryText?: string
  ) {
    const text =
      retryText || input

    if (!text.trim()) return

    if (loading) return

    const userMessage: Message = {
      role: 'user',

      content: text.trim(),

      timestamp:
        new Date().toLocaleTimeString(),
    }

    if (!retryText) {
      setMessages((prev) => [
        ...prev,
        userMessage,
      ])
    }

    setInput('')

    setLoading(true)

    setStreamingText('')

    try {
      const response =
        await fetch(
          '/api/auth/ai/chat',
          {
            method: 'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body: JSON.stringify({
              query: text,
              sessionId,
            }),
          }
        )

      if (!response.body) {
        throw new Error(
          'No stream response'
        )
      }

      const reader =
        response.body.getReader()

      const decoder =
        new TextDecoder()

      let completeText =
        ''

      let finalModel =
        'groq'

      let finalConfidence =
        '97%'

      while (true) {
        const {
          done,
          value,
        } = await reader.read()

        if (done) break

        const chunk =
          decoder.decode(value)

        const lines =
          chunk.split('\n')

        for (const line of lines) {
          if (
            line.startsWith(
              'data: '
            )
          ) {
            const json =
              line.replace(
                'data: ',
                ''
              )

            try {
              const parsed =
                JSON.parse(
                  json
                )

              if (
                parsed.content
              ) {
                completeText =
                  parsed.content

                setStreamingText(
                  completeText
                )
              }

              if (
                parsed.done
              ) {
                finalModel =
                  parsed.model ||
                  'groq'

                finalConfidence =
                  parsed.confidence ||
                  '97%'
              }
            } catch (error) {
              console.error(
                error
              )
            }
          }
        }
      }

      const assistantMessage: Message =
        {
          role: 'assistant',

          content:
            completeText,

          model:
            finalModel,

          confidence:
            finalConfidence,

          timestamp:
            new Date().toLocaleTimeString(),
        }

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ])

      setStreamingText('')

      await fetch(
        '/api/auth/ai/history',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            sessionId,

            message: {
              role: 'user',

              message: text,

              model: 'user',
            },
          }),
        }
      )

      await fetch(
        '/api/auth/ai/history',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            sessionId,

            message: {
              role:
                'assistant',

              message:
                completeText,

              model:
                finalModel,
            },
          }),
        }
      )
    } catch (error) {
      console.error(error)

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',

          content:
            'Unable to connect to AI services right now.',

          model:
            'system',

          confidence:
            '0%',

          timestamp:
            new Date().toLocaleTimeString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col h-[780px] shadow-2xl">
      <div className="border-b border-zinc-800 px-7 py-6 flex items-center justify-between bg-zinc-950">
        <div className="flex items-center gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-2xl">
            <Sparkles className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">
              SkillNova AI
            </h2>

            <p className="text-zinc-400 mt-1">
              Real-time enterprise AI assistant
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

            <span className="text-sm text-white">
              AI Online
            </span>
          </div>

          <button
            onClick={
              clearHistory
            }
            className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-2xl p-3 transition"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
        {!historyLoaded ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-blue-500" />
          </div>
        ) : messages.length ===
            0 &&
          !streamingText ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-2xl">
              <div className="w-24 h-24 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
                <Sparkles
                  size={42}
                  className="text-blue-400"
                />
              </div>

              <h3 className="text-4xl font-bold text-white mb-4">
                SkillNova AI Assistant
              </h3>

              <p className="text-zinc-400 leading-8 text-lg">
                Ask anything about AI,
                analytics,
                reports,
                automation,
                productivity and
                enterprise workflows.
              </p>
            </div>
          </div>
        ) : (
          <>
            {messages.map(
              (
                message,
                index
              ) => (
                <div
                  key={index}
                  className={`flex ${
                    message.role ===
                    'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-3xl px-6 py-5 shadow-xl ${
                      message.role ===
                      'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-zinc-900 border border-zinc-800 text-zinc-100'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                          message.role ===
                          'user'
                            ? 'bg-blue-500'
                            : 'bg-zinc-800'
                        }`}
                      >
                        {message.role ===
                        'user' ? (
                          <User size={18} />
                        ) : (
                          <Bot size={18} />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="whitespace-pre-wrap leading-8 text-[15px]">
                          {
                            message.content
                          }
                        </div>

                        <div className="mt-5 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400 flex-wrap gap-4">
                          <div className="flex items-center gap-5 flex-wrap">
                            <div className="flex items-center gap-2">
                              <Cpu size={14} />

                              <span>
                                {
                                  message.model
                                }
                              </span>
                            </div>

                            <div>
                              Confidence:{' '}
                              {
                                message.confidence
                              }
                            </div>

                            <div>
                              {
                                message.timestamp
                              }
                            </div>
                          </div>

                          {message.role ===
                            'assistant' && (
                            <button
                              onClick={() =>
                                sendMessage(
                                  messages[
                                    index -
                                      1
                                  ]
                                    ?.content
                                )
                              }
                              className="flex items-center gap-2 hover:text-white transition"
                            >
                              <RotateCcw size={14} />

                              Retry
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}

            {streamingText && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-3xl px-6 py-5 shadow-xl bg-zinc-900 border border-zinc-800 text-zinc-100">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 bg-zinc-800">
                      <Bot size={18} />
                    </div>

                    <div className="flex-1">
                      <div className="whitespace-pre-wrap leading-8 text-[15px]">
                        {
                          streamingText
                        }

                        <span className="animate-pulse ml-1">
                          ▍
                        </span>
                      </div>

                      <div className="mt-5 pt-4 border-t border-zinc-800 text-xs text-zinc-400">
                        AI streaming response...
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="border-t border-zinc-800 p-5 bg-zinc-950">
        <div className="flex gap-4 items-end">
          <textarea
            ref={textareaRef}
            rows={1}
            value={input}
            onChange={(e) =>
              setInput(
                e.target.value
              )
            }
            onKeyDown={(e) => {
              if (
                e.key ===
                  'Enter' &&
                !e.shiftKey
              ) {
                e.preventDefault()

                if (!loading) {
                  sendMessage()
                }
              }
            }}
            placeholder="Ask SkillNova AI anything..."
            className="flex-1 resize-none max-h-[180px] overflow-y-auto bg-zinc-900 border border-zinc-800 text-white rounded-2xl px-5 py-4 outline-none focus:border-blue-500 transition"
          />

          <button
            onClick={() =>
              sendMessage()
            }
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition rounded-2xl px-6 h-[56px] flex items-center justify-center"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}