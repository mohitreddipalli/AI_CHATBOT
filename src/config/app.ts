export const appConfig = {
  appName: 'SkillNova AI Platform',
  apiVersion: 'v1',
  maxRetries: 3,
  ai: {
    defaultModel: 'groq',
    fallbackModels: ['openai', 'gemini'],
    timeout: 15000
  },
  analytics: {
    refreshInterval: 30000
  }
} as const