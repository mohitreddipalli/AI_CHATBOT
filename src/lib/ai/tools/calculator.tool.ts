import { ToolRegistryService } from './tool-registry.service'

ToolRegistryService.register({
  name: 'calculator',

  description:
    'Performs mathematical calculations',

  async execute(input) {
    try {
      const result = eval(
        input
      )

      return {
        success: true,

        result,
      }
    } catch {
      return {
        success: false,
      }
    }
  },
})