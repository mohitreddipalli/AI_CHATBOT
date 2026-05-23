export class InputSanitizerService {
  static sanitize(
    text: string
  ) {
    return text
      .replace(
        /<script.*?>.*?<\/script>/gi,
        ''
      )
      .replace(
        /javascript:/gi,
        ''
      )
      .replace(
        /onerror=/gi,
        ''
      )
      .replace(
        /onclick=/gi,
        ''
      )
      .trim()
  }
}