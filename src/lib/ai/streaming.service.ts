interface StreamChunk {
  content: string

  done?: boolean
}

export class AIStreamingService {
  static async streamResponse(
    text: string,
    onChunk: (
      chunk: StreamChunk
    ) => void
  ) {
    const words =
      text.split(' ')

    let current = ''

    for (let i = 0; i < words.length; i++) {
      current +=
        words[i] + ' '

      onChunk({
        content: current,
      })

      await new Promise(
        (resolve) =>
          setTimeout(
            resolve,
            18
          )
      )
    }

    onChunk({
      content: current,

      done: true,
    })
  }
}