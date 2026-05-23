import { AIRouter } from '@/lib/ai/router'

import {
  AIResponse,
} from '@/lib/ai/types'

import { aiLogger } from '@/lib/logger/ai.logger'

export interface AnalyticsInput {
  users?: number

  completedTasks?: number

  pendingTasks?: number

  productivity?: number

  activity?: number

  submissions?: number

  risks?: string[]

  metadata?: Record<
    string,
    any
  >
}

export interface AnalyticsResult {
  overview: string

  insights: string[]

  risks: string[]

  recommendations: string[]

  score: number

  generatedAt: string
}

export interface ReportResult {
  title: string

  summary: string

  sections: {
    title: string

    content: string
  }[]

  generatedAt: string
}

export class AIAnalyticsService {
  static async generateInsights(
    data: AnalyticsInput
  ): Promise<
    AnalyticsResult
  > {
    try {
      const prompt = `
You are SkillNova AI Analytics Engine.

Analyze the following enterprise productivity and performance data.

Return:
- overview
- insights
- risks
- recommendations
- performance score

Data:
${JSON.stringify(
  data,
  null,
  2
)}

Return concise professional insights.
`

      const response =
        await AIRouter.generate({
          prompt,

          mode:
            'analytics',

          temperature: 0.4,
        })

      const content =
        response.content

      const insights =
        this.extractBulletPoints(
          content
        )

      return {
        overview:
          content.slice(
            0,
            300
          ),

        insights:
          insights.slice(0, 5),

        risks:
          data.risks || [],

        recommendations:
          insights.slice(5, 10),

        score:
          this.generateScore(
            data
          ),

        generatedAt:
          new Date().toISOString(),
      }
    } catch (error) {
      aiLogger.error({
        type:
          'analytics_error',

        error:
          error instanceof Error
            ? error.message
            : 'Unknown analytics error',
      })

      return {
        overview:
          'Unable to generate analytics.',

        insights: [],

        risks: [],

        recommendations:
          [],

        score: 0,

        generatedAt:
          new Date().toISOString(),
      }
    }
  }

  static async generateFullReport(
    data: AnalyticsInput
  ): Promise<ReportResult> {
    try {
      const prompt = `
You are SkillNova AI Report Generator.

Generate a professional enterprise AI report.

Include:
1. Executive Summary
2. Productivity Analysis
3. Performance Trends
4. Risk Detection
5. Recommendations
6. Final Conclusion

Data:
${JSON.stringify(
  data,
  null,
  2
)}

Use professional formatting.
`

      const response =
        await AIRouter.generate({
          prompt,

          mode:
            'report',

          temperature: 0.5,
        })

      return {
        title:
          'SkillNova AI Analytics Report',

        summary:
          response.content.slice(
            0,
            500
          ),

        sections: [
          {
            title:
              'Executive Summary',

            content:
              response.content,
          },

          {
            title:
              'Performance Score',

            content: `Overall AI Score: ${this.generateScore(
              data
            )}%`,
          },

          {
            title:
              'Recommendations',

            content:
              'AI-generated recommendations based on current analytics.',
          },
        ],

        generatedAt:
          new Date().toISOString(),
      }
    } catch (error) {
      aiLogger.error({
        type:
          'report_error',

        error:
          error instanceof Error
            ? error.message
            : 'Unknown report error',
      })

      return {
        title:
          'Report Generation Failed',

        summary:
          'Unable to generate report.',

        sections: [],

        generatedAt:
          new Date().toISOString(),
      }
    }
  }

  private static extractBulletPoints(
    text: string
  ) {
    return text
      .split('\n')
      .filter(
        (line) =>
          line.trim().length >
          20
      )
      .slice(0, 10)
  }

  private static generateScore(
    data: AnalyticsInput
  ) {
    let score = 70

    if (
      data.productivity
    ) {
      score +=
        data.productivity /
        10
    }

    if (
      data.completedTasks
    ) {
      score += Math.min(
        data.completedTasks /
          5,
        20
      )
    }

    if (
      data.pendingTasks
    ) {
      score -= Math.min(
        data.pendingTasks /
          5,
        15
      )
    }

    return Math.max(
      0,
      Math.min(
        100,
        Math.floor(score)
      )
    )
  }
}