import {
  IdIsNotValidException,
  InvalidRequestBodyException,
} from "../../shared/exceptions";
import { isMissingKeys, isUUID } from "../../shared/utils";

export class CreateClassDTO {
  constructor(public name: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["name"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { name } = body as { name: string };

    return new CreateClassDTO(name);
  }
}

export class FindClassByNameDTO {
  constructor(public name: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["name"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { name } = body as { name: string };

    return new FindClassByNameDTO(name);
  }
}

export class FindClassByIdDTO {
  constructor(public id: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["id"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { id } = body as { id: string };

    if (!isUUID(id)) {
      throw new IdIsNotValidException(id);
    }

    return new FindClassByIdDTO(id);
  }
}

export class FindClassAssignmentsDTO {
  constructor(public classId: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["id"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { id } = body as { id: string };

    return new FindClassAssignmentsDTO(id);
  }
}

export class FindClassEnrollmentDTO {
  constructor(public classId: string, public studentId: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["classId", "studentId"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { classId, studentId } = body as {
      classId: string;
      studentId: string;
    };

    return new FindClassEnrollmentDTO(classId, studentId);
  }
}

export class CreateClassEnrollmentDTO {
  constructor(public classId: string, public studentId: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["classId", "studentId"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { classId, studentId } = body as {
      classId: string;
      studentId: string;
    };

    return new CreateClassEnrollmentDTO(classId, studentId);
  }
}
