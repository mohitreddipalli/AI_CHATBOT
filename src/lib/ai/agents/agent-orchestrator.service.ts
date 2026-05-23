import { AIRouter } from '../router'

interface AgentTask {
  role: string

  instruction: string
}

export class AgentOrchestratorService {
  static async execute(
    query: string
  ) {
    const agents: AgentTask[] =
      [
        {
          role:
            'Research Agent',

          instruction:
            'Analyze and research the query deeply.',
        },

        {
          role:
            'Reasoning Agent',

          instruction:
            'Perform analytical reasoning on the query.',
        },

        {
          role:
            'Response Agent',

          instruction:
            'Generate the best final enterprise answer.',
        },
      ]

    const outputs =
      await Promise.all(
        agents.map(
          async (agent) => {
            const response =
              await AIRouter.generate(
                {
                  prompt: `
Role:
${agent.role}

Task:
${agent.instruction}

User Query:
${query}
`,
                }
              )

            return {
              role:
                agent.role,

              output:
                response.content,
            }
          }
        )
      )

    const combined =
      outputs
        .map(
          (item) =>
            `${item.role}:\n${item.output}`
        )
        .join('\n\n')

    const final =
      await AIRouter.generate({
        prompt: `
You are the master orchestrator AI.

Combine all agent outputs into one final elite enterprise response.

${combined}
`,
      })

    return {
      agents:
        outputs,

      final:
        final.content,
    }
  }
}