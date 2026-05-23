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
  Copy,
  Trash2,
  Check,
} from 'lucide-react'

interface Message {
  id: string

  role: 'user' | 'assistant'

  content: string

  model?: string

  confidence?: string

  timestamp?: string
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

  const [copiedId, setCopiedId] =
    useState<string | null>(null)

  const [sessionId] = useState(() => {
    if (
      typeof window !==
      'undefined'
    ) {
      const existing =
        localStorage.getItem(
          'skillnova-session'
        )

      if (existing)
        return existing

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
          setMessages(
            data.messages.map(
              (msg: any) => ({
                id:
                  crypto.randomUUID(),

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
          )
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
  }, [messages, loading])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height =
        'auto'

      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`
    }
  }, [input])

  async function saveMessage(
    message: Message
  ) {
    try {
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
                message.role,

              message:
                message.content,

              model:
                message.model,

              confidence:
                message.confidence,
            },
          }),
        }
      )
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
      id: crypto.randomUUID(),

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

      await saveMessage(
        userMessage
      )
    }

    setInput('')

    setLoading(true)

    try {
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
              query: text,
              sessionId,
            }),
          }
        )

      if (!response.body) {
        throw new Error(
          'No response stream'
        )
      }

      const reader =
        response.body.getReader()

      const decoder =
        new TextDecoder()

      const assistantId =
        crypto.randomUUID()

      let streamedText = ''

      const assistantMessage: Message =
        {
          id: assistantId,

          role: 'assistant',

          content: '',

          model: 'groq',

          confidence: '97%',

          timestamp:
            new Date().toLocaleTimeString(),
        }

      setMessages((prev) => [
        ...prev,
        assistantMessage,
      ])

      while (true) {
        const {
          done,
          value,
        } = await reader.read()

        if (done) break

        const chunk =
          decoder.decode(value)

        const lines =
          chunk
            .split('\n')
            .filter((line) =>
              line.startsWith(
                'data: '
              )
            )

        for (const line of lines) {
          const token =
            line.replace(
              'data: ',
              ''
            )

          streamedText += token

          setMessages((prev) =>
            prev.map((msg) =>
              msg.id ===
              assistantId
                ? {
                    ...msg,
                    content:
                      streamedText,
                  }
                : msg
            )
          )
        }
      }

      await saveMessage({
        ...assistantMessage,
        content:
          streamedText,
      })
    } catch (error) {
      console.error(error)

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),

          role: 'assistant',

          content:
            'Unable to generate response right now.',

          model: 'system',

          confidence: '0%',

          timestamp:
            new Date().toLocaleTimeString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  async function clearChat() {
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

  async function copyMessage(
    text: string,
    id: string
  ) {
    await navigator.clipboard.writeText(
      text
    )

    setCopiedId(id)

    setTimeout(() => {
      setCopiedId(null)
    }, 2000)
  }

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden flex flex-col h-[780px] shadow-2xl">
      <div className="border-b border-zinc-800 px-7 py-6 flex items-center justify-between bg-zinc-950/95 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-2xl">
            <Sparkles className="text-blue-400" />
          </div>

          <div>
            <h2 className="text-3xl font-bold">
              SkillNova AI
            </h2>

            <p className="text-zinc-400 mt-1">
              Enterprise AI intelligence platform
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={
              clearChat
            }
            className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-2xl p-3 transition"
          >
            <Trash2 size={18} />
          </button>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl px-4 py-3 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

            <span className="text-sm">
              AI Online
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
        {!historyLoaded ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-blue-500" />
          </div>
        ) : messages.length ===
          0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-2xl">
              <div className="w-24 h-24 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-6">
                <Sparkles
                  size={42}
                  className="text-blue-400"
                />
              </div>

              <h3 className="text-4xl font-bold mb-4">
                SkillNova AI Assistant
              </h3>

              <p className="text-zinc-400 leading-8 text-lg">
                Advanced multi-LLM enterprise assistant with analytics, reporting, automation and intelligent workflow capabilities.
              </p>
            </div>
          </div>
        ) : (
          messages.map(
            (
              message,
              index
            ) => (
              <div
                key={
                  message.id
                }
                className={`flex animate-in fade-in duration-300 ${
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
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() =>
                                copyMessage(
                                  message.content,
                                  message.id
                                )
                              }
                              className="flex items-center gap-2 hover:text-white transition"
                            >
                              {copiedId ===
                              message.id ? (
                                <Check size={14} />
                              ) : (
                                <Copy size={14} />
                              )}

                              Copy
                            </button>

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
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          )
        )}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl px-6 py-5 flex items-center gap-4">
              <Loader2 className="animate-spin text-blue-500" />

              <div>
                <div>
                  AI generating response...
                </div>

                <div className="text-zinc-500 text-sm mt-1">
                  Streaming live tokens with multi-LLM orchestration
                </div>
              </div>
            </div>
          </div>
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
            className="flex-1 resize-none max-h-[180px] overflow-y-auto bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-blue-500 transition"
          />

          <button
            onClick={() =>
              sendMessage()
            }
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition rounded-2xl px-6 h-[56px] flex items-center justify-center"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}