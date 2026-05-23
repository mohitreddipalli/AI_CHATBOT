import { ToolRegistryService } from './tool-registry.service'

import { WebSearchService } from '../web/web-search.service'

import { WorkflowEngineService } from '../workflows/workflow-engine.service'

import { CodeInterpreterService } from '../code/code-interpreter.service'

interface WorkflowStep {
  id: string

  name: string

  action: string
}

export class ToolExecutorService {
  static async executeFromPrompt(
    prompt: string
  ) {
    const lower =
      prompt.toLowerCase()

    if (
      lower.includes(
        'calculate'
      )
    ) {
      const tool =
        ToolRegistryService.getTool(
          'calculator'
        )

      if (tool) {
        return await tool.execute(
          prompt.replace(
            'calculate',
            ''
          )
        )
      }
    }

    if (
      lower.includes(
        'search web'
      ) ||
      lower.includes(
        'latest news'
      ) ||
      lower.includes(
        'web search'
      )
    ) {
      return await WebSearchService.search(
        prompt
      )
    }

    if (
      lower.includes(
        'run workflow'
      ) ||
      lower.includes(
        'execute workflow'
      )
    ) {
      const workflowSteps: WorkflowStep[] =
        [
          {
            id:
              crypto.randomUUID(),

            name:
              'AI Analysis',

            action:
              'Analysis completed successfully',
          },

          {
            id:
              crypto.randomUUID(),

            name:
              'Data Processing',

            action:
              'Data processed successfully',
          },

          {
            id:
              crypto.randomUUID(),

            name:
              'Knowledge Synchronization',

            action:
              'Knowledge synchronized successfully',
          },
        ]

      return await WorkflowEngineService.execute(
        workflowSteps
      )
    }

    if (
      lower.includes(
        'execute code'
      ) ||
      lower.includes(
        'run code'
      )
    ) {
      const extractedCode =
        prompt
          .replace(
            'execute code',
            ''
          )
          .replace(
            'run code',
            ''
          )
          .trim()

      return await CodeInterpreterService.execute(
        extractedCode ||
          `
return "SkillNova AI Code Execution Successful"
`
      )
    }

    return null
  }
}