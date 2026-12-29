import {
  IdIsNotValidException,
  InvalidRequestBodyException,
} from "../../shared/exceptions";
import { isMissingKeys, isUUID } from "../../shared/utils";

export class GetAssignmentsDTO {
  constructor(public classId: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["classId"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { classId } = body as { classId: string };

    if (!isUUID(classId)) {
      throw new IdIsNotValidException(classId);
    }

    return new GetAssignmentsDTO(classId);
  }
}

export class GetAssignmentDTO {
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

    return new GetAssignmentDTO(id);
  }
}

export class CreateAssignmentDTO {
  constructor(public classId: string, public title: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["classId", "title"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { classId, title } = body as { classId: string; title: string };

    if (!isUUID(classId)) {
      throw new IdIsNotValidException(classId);
    }

    return new CreateAssignmentDTO(classId, title);
  }
}

export class GetStudentAssignmentDTO {
  constructor(public id: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["id"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { id } = body as {
      id: string;
    };

    if (!isUUID(id)) {
      throw new IdIsNotValidException(id);
    }

    return new GetStudentAssignmentDTO(id);
  }
}

export class SetStudentAssignmentDTO {
  constructor(public assignmentId: string, public studentId: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["assignmentId", "studentId"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { assignmentId, studentId } = body as {
      assignmentId: string;
      studentId: string;
    };

    if (!isUUID(assignmentId)) {
      throw new IdIsNotValidException(assignmentId);
    }

    if (!isUUID(studentId)) {
      throw new IdIsNotValidException(studentId);
    }

    return new SetStudentAssignmentDTO(assignmentId, studentId);
  }
}

export class SetAssignmentStatusDTO {
  constructor(public id: string, public status?: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["id"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { id, status } = body as {
      id: string;
      status: string;
    };

    if (!isUUID(id)) {
      throw new IdIsNotValidException(id);
    }

    return new SetAssignmentStatusDTO(id, status);
  }
}

export class GradeAssignmentDTO {
  constructor(public id: string, public grade: string) {}

  static fromRequest(body: unknown) {
    const requiredKeys = ["id", "grade"];
    const isRequestInvalid =
      !body || typeof body !== "object" || isMissingKeys(body, requiredKeys);

    if (isRequestInvalid) {
      throw new InvalidRequestBodyException(requiredKeys);
    }

    const { id, grade } = body as {
      id: string;
      grade: string;
    };

    if (!isUUID(id)) {
      throw new IdIsNotValidException(id);
    }

    if (grade) {
      if (!["A", "B", "C", "D", "F"].includes(grade)) {
        throw new InvalidRequestBodyException(["grade"]);
      }
    }

    return new GradeAssignmentDTO(id, grade);
  }
}
