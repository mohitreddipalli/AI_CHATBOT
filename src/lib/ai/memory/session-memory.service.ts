interface MemoryMessage {
  role: 'user' | 'assistant'

  content: string

  timestamp: number
}

export class SessionMemoryService {
  private static memory =
    new Map<
      string,
      MemoryMessage[]
    >()

  static get(
    sessionId: string
  ) {
    return (
      this.memory.get(
        sessionId
      ) || []
    )
  }

  static add(
    sessionId: string,

    message: MemoryMessage
  ) {
    const existing =
      this.get(sessionId)

    existing.push(message)

    this.memory.set(
      sessionId,
      existing.slice(-40)
    )
  }

  static clear(
    sessionId: string
  ) {
    this.memory.delete(
      sessionId
    )
  }
}