import { SemesterRepository } from "./semester.repository";

export class SemesterService {
  private repo = new SemesterRepository();

//   async create(data: any, user: any) {

//     // ✅ Validation (IMPORTANT)
//     if (!data.name || !data.number || !data.courseId) {
//       throw new Error("name, number and courseId are required");
//     }

//     // ✅ Payload (Clean Mapping)
//     const payload = {
//       name: data.name,
//       number: data.number,
//       course: {
//         id: data.courseId
//       },
//       college: {
//         id: user.college.id   // 🔥 TOKEN SE COLLEGE
//       }
//     };

//     return await this.repo.create(payload);
//   }


async create(data: any, user: any) {

  if (!user?.collegeId) {
    throw new Error("CollegeId not found in token");
  }

  return await this.repo.create({
    name: data.name,
    number: data.number,
    course: {
      id: data.courseId
    },
    college: {
      id: user.collegeId
    }
  });
}

async getAll(user: any) {
  return await this.repo.getAll(user);
}
}