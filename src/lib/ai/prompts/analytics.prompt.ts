import { PromptContext } from '@/types/prompt.types'

export class AnalyticsPromptBuilder {
  static build(data: PromptContext) {
    return `
SYSTEM ROLE:
AI Analytics Engine

CONTEXT:
${data.context || 'No analytics context provided'}

ANALYSIS REQUEST:
${data.query}

RETURN FORMAT:
{
  "summary": "",
  "insights": [],
  "recommendations": [],
  "riskLevel": ""
}

RESPONSE REQUIREMENTS:
- Return valid JSON
- Provide analytical insights
- Detect weak areas
- Suggest improvements
`
  }
}