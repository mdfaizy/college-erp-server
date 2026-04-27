import { AppDataSource } from "../../config/data-source";

import { Exam } from "./exam.entity";
import { ExamResult } from "./exam-result.entity";
import { Student } from "../student/student.entity";

export class ResultRepository {
  examRepo =
    AppDataSource.getRepository(Exam);

  resultRepo =
    AppDataSource.getRepository(ExamResult);

  studentRepo =
    AppDataSource.getRepository(Student);

  createExam(data: Partial<Exam>) {
    return this.examRepo.save(
      this.examRepo.create(data)
    );
  }

  createResult(
    data: Partial<ExamResult>
  ) {
    return this.resultRepo.save(
      this.resultRepo.create(data)
    );
  }

  findStudentById(id: number) {
    return this.studentRepo.findOne({
      where: { id },
    });
  }

findExamById(id: number) {
  return this.examRepo.findOne({
    where: { id },
    relations: [
      "subject",
      "subject.semester",
    ],
  });
}

 getExamsBySemester(
  semesterId: number
) {
  return this.examRepo.find({
    where: {
      subject: {
        semester: {
          id: semesterId,
        },
      },
    },
    relations: [
      "subject",
      "subject.semester",
    ],
  });
}

  getSemesterResults(
    studentId: number,
    semester: number
  ) {
    return this.resultRepo.find({
      where: {
        student: { id: studentId },
        semester,
      },
      relations: [
        "exam",
        "exam.subject",
      ],
    });
  }

//   async getExamCountPerSubject(
//     semester: number
//   ) {
//     return this.examRepo
//       .createQueryBuilder("exam")
//       .leftJoin(
//         "exam.subject",
//         "subject"
//       )
//       .select(
//         "subject.name",
//         "subject"
//       )
//       .addSelect(
//         "COUNT(exam.id)",
//         "examCount"
//       )
//       .where(
//         "subject.semester = :semester",
//         { semester }
//       )
//       .groupBy("subject.id")
//       .getRawMany();
//   }


// getResultList(
//   semesterId: number,
//   user: any,
//   examId?: number
// ) {
//   const query =
//     this.resultRepo
//       .createQueryBuilder(
//         "result"
//       )
//       .leftJoinAndSelect(
//         "result.student",
//         "student"
//       )
//       .leftJoinAndSelect(
//         "student.user",
//         "user"
//       )
//       .leftJoinAndSelect(
//         "result.exam",
//         "exam"
//       )
//       .leftJoinAndSelect(
//         "exam.subject",
//         "subject"
//       )
//       .leftJoinAndSelect(
//         "subject.semester",
//         "semester"
//       )
//       .where(
//         "semester.id = :semesterId",
//         { semesterId }
//       );

//   if (examId) {
//     query.andWhere(
//       "exam.id = :examId",
//       { examId }
//     );
//   }

//   return query.getMany();
// }

// // Naya method ya existing getResultList ko modify karein
// getResultList(
//   semesterId: number,
//   user: any, // User object pass karein
//   examId?: number
// ) {
//   const query = this.resultRepo
//     .createQueryBuilder("result")
//     .leftJoinAndSelect("result.student", "student")
//     .leftJoinAndSelect("student.user", "user") // Student ka user taaki collegeId mile
//     .leftJoinAndSelect("result.exam", "exam")
//     .leftJoinAndSelect("exam.subject", "subject")
//     .leftJoinAndSelect("subject.semester", "semester");

//   // --- TENANT FILTER START ---
//   const isSuperAdmin = user.roles?.some((r: any) => r.role.name === "SUPER_ADMIN");
  
//   if (!isSuperAdmin) {
//     // Agar Super Admin nahi hai, toh sirf usi ke college ka data dikhao
//     // Note: Student entity mein collegeId hona zaroori hai
//     query.andWhere("student.collegeId = :collegeId", { collegeId: user.collegeId });
//   }
//   // --- TENANT FILTER END ---

//   query.andWhere("semester.id = :semesterId", { semesterId });

//   if (examId) {
//     query.andWhere("exam.id = :examId", { examId });
//   }

//   return query.getMany();
// }

getResultList(
  semesterId: number,
  user: any,
  examId?: number
) {

  if (!user) {
    throw new Error("Unauthorized");
  }

  const query = this.resultRepo
    .createQueryBuilder("result")
    .leftJoinAndSelect("result.student", "student")
    .leftJoinAndSelect("student.user", "user")
    .leftJoinAndSelect("result.exam", "exam")
    .leftJoinAndSelect("exam.subject", "subject")
    .leftJoinAndSelect("subject.semester", "semester");

  const isSuperAdmin = user?.roles?.some(
    (r: any) => r?.role?.name === "SUPER_ADMIN"
  );

  if (!isSuperAdmin) {
    query.andWhere(
      "student.collegeId = :collegeId",
      { collegeId: user.collegeId }
    );
  }

  query.andWhere(
    "semester.id = :semesterId",
    { semesterId }
  );

  if (examId) {
    query.andWhere(
      "exam.id = :examId",
      { examId }
    );
  }

  return query.getMany();
}
async getExamCountPerSubject(
  semesterId: number
) {
  return this.examRepo
    .createQueryBuilder("exam")
    .leftJoin(
      "exam.subject",
      "subject"
    )
    .leftJoin(
      "subject.semester",
      "semester"
    )
    .select(
      "subject.name",
      "subject"
    )
    .addSelect(
      "COUNT(exam.id)",
      "examCount"
    )
    .where(
      "semester.id = :semesterId",
      { semesterId }
    )
    .groupBy("subject.id")
    .getRawMany();
}
}