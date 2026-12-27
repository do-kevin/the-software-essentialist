export class InvalidRequestBodyException extends Error {
  constructor(missingKeys: string[]) {
    super("Body is missing required key: " + missingKeys.join(", "));
  }
}

export class IdIsNotValidException extends Error {
  constructor(id: string) {
    super(`The id, ${id}, is not valid.`);
  }
}
