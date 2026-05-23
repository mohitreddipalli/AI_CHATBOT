export class CodeInterpreterService {
  static async execute(
    code: string
  ) {
    try {
      const AsyncFunction =
        Object.getPrototypeOf(
          async function () {}
        ).constructor

      const fn =
        new AsyncFunction(
          code
        )

      const result =
        await fn()

      return {
        success: true,

        result,
      }
    } catch (error: any) {
      return {
        success: false,

        error:
          error?.message,
      }
    }
  }
}