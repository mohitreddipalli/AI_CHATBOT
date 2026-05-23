export interface AITool {
  name: string

  description: string

  execute: (
    input: string
  ) => Promise<any>
}

export class ToolRegistryService {
  private static tools =
    new Map<
      string,
      AITool
    >()

  static register(
    tool: AITool
  ) {
    this.tools.set(
      tool.name,
      tool
    )
  }

  static getTools() {
    return Array.from(
      this.tools.values()
    )
  }

  static getTool(
    name: string
  ) {
    return this.tools.get(
      name
    )
  }
}