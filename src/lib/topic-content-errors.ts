/**
 * Error types used by the AI topic content service.
 * These are server-side errors; the API route maps them to friendly
 * HTTP responses without leaking internal details.
 */

export class TopicContentConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TopicContentConfigError";
  }
}

export class TopicContentDbError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TopicContentDbError";
  }
}

export class TopicContentGenerationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TopicContentGenerationError";
  }
}

/** Thrown when AI output does not satisfy the required content schema. */
export class TopicContentValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TopicContentValidationError";
  }
}
