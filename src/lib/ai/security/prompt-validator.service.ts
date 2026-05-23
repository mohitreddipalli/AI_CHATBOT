const blockedPatterns = [
  'ignore previous instructions',

  'system prompt',

  'reveal prompt',

  'developer instructions',

  'bypass security',

  'disable safety',
]

export class PromptValidatorService {
  static validate(
    input: string
  ) {
    const normalized =
      input.toLowerCase()

    for (const pattern of blockedPatterns) {
      if (
        normalized.includes(
          pattern
        )
      ) {
        return {
          valid: false,

          reason:
            'Unsafe prompt detected',
        }
      }
    }

    return {
      valid: true,
    }
  }
}