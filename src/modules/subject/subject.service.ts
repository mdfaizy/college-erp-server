// import { SubjectRepository } from "./subject.repository";

// export class SubjectService {
//   private repository =
//     new SubjectRepository();

//   async createSubject(data: any) {
//     return await this.repository.createSubject(
//       data
//     );
//   }

//   async getAllSubjects() {
//     return await this.repository.getAllSubjects();
//   }

//   async getSubjectById(id: number) {
//     const subject =
//       await this.repository.getSubjectById(id);

//     if (!subject) {
//       throw new Error(
//         "Subject not found"
//       );
//     }

//     return subject;
//   }

//   async getSubjectsBySemester(
//     semesterId: number
//   ) {
//     return await this.repository.getSubjectsBySemester(
//       semesterId
//     );
//   }

//   async updateSubject(
//     id: number,
//     data: any
//   ) {
//     return await this.repository.updateSubject(
//       id,
//       data
//     );
//   }

//   async deleteSubject(id: number) {
//     return await this.repository.deleteSubject(
//       id
//     );
//   }
// }

import { AppDataSource } from "../../config/data-source";
import { Semester } from "../semester/semester.entity";
import { SubjectRepository } from "./subject.repository";

export class SubjectService {
  private repository =
    new SubjectRepository();

  // async createSubject(data: any) {
  //   if (!data.semesterId) {
  //     throw new Error(
  //       "Semester is required"
  //     );
  //   }

  //   const payload = {
  //     name: data.name,
  //     code: data.code,
  //     semester: {
  //       id: data.semesterId,
  //     },
  //   };

  //   return await this.repository.createSubject(
  //     payload
  //   );
  // }

  async createSubject(data: any, user: any) {

  if (!data.semesterId) {
    throw new Error("Semester is required");
  }

  // 🔥 VALIDATION (IMPORTANT)
  const semesterRepo = AppDataSource.getRepository(Semester);

  const semester = await semesterRepo.findOne({
    where: {
      id: data.semesterId,
      college: { id: user.collegeId }, // 🔥 tenant check
    },
  });

  if (!semester) {
    throw new Error("Invalid semester");
  }

  const payload = {
    name: data.name,
    code: data.code,
    semester: {
      id: data.semesterId,
    },
  };

  return await this.repository.createSubject(payload);
}

async getAllSubjects(user: any) {
  return await this.repository.getAllSubjects(user);
}

async getSubjectById(id: number, user: any) {
  const subject = await this.repository.getSubjectById(id, user);

  if (!subject) {
    throw new Error("Not found or unauthorized");
  }

  return subject;
}

async getSubjectsBySemester(
  semesterId: number,
  user: any
) {
  return await this.repository.getSubjectsBySemester(
    semesterId,
    user
  );
}

async updateSubject(id: number, data: any, user: any) {

  // 🔥 SECURITY CHECK
  await this.getSubjectById(id, user);

  const payload: any = {
    name: data.name,
    code: data.code,
  };

  if (data.semesterId) {
    payload.semester = {
      id: data.semesterId,
    };
  }

  return await this.repository.updateSubject(
    id,
    payload,
    user // ✅ pass user
  );
}
  async deleteSubject(id: number) {
    return await this.repository.deleteSubject(
      id
    );
  }

  
}