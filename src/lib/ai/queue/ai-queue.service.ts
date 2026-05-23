type QueueTask<T> = {
  id: string

  execute: () => Promise<T>

  priority: number
}

export class AIQueueService {
  private static queue: QueueTask<any>[] =
    []

  private static running =
    false

  static addTask<T>(
    task: QueueTask<T>
  ) {
    this.queue.push(task)

    this.queue.sort(
      (a, b) =>
        b.priority -
        a.priority
    )

    if (!this.running) {
      this.process()
    }
  }

  private static async process() {
    this.running = true

    while (
      this.queue.length > 0
    ) {
      const task =
        this.queue.shift()

      if (!task) continue

      try {
        await task.execute()
      } catch (error) {
        console.error(
          'Queue task failed',
          error
        )
      }
    }

    this.running = false
  }

  static getStats() {
    return {
      pending:
        this.queue.length,

      running:
        this.running,
    }
  }
}