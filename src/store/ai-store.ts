import { create } from 'zustand'

export interface AnalyticsState {
  confidence: number
  productivity: number
  tasksCompleted: number
  riskLevel: string
  activeModel: string
  totalTokens: number
  avgLatency: number
  uptime: string
}

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  model?: string
  confidence?: string
  timestamp?: string
}

interface AIState {
  analytics: AnalyticsState

  messages: ChatMessage[]

  setMessages: (
    messages: ChatMessage[]
  ) => void

  addMessage: (
    message: ChatMessage
  ) => void

  clearMessages: () => void

  updateAnalytics: (
    data: Partial<AnalyticsState>
  ) => void
}

export const useAIStore =
  create<AIState>((set) => ({
    analytics: {
      confidence: 97,

      productivity: 91,

      tasksCompleted: 124,

      riskLevel: 'low',

      activeModel: 'groq',

      totalTokens: 84291,

      avgLatency: 420,

      uptime: '99.9%',
    },

    messages: [],

    setMessages: (messages) =>
      set({
        messages,
      }),

    addMessage: (message) =>
      set((state) => ({
        messages: [
          ...state.messages,
          message,
        ],

        analytics: {
          ...state.analytics,

          tasksCompleted:
            state.analytics
              .tasksCompleted + 1,
        },
      })),

    clearMessages: () =>
      set({
        messages: [],
      }),

    updateAnalytics: (data) =>
      set((state) => ({
        analytics: {
          ...state.analytics,
          ...data,
        },
      })),
  }))
