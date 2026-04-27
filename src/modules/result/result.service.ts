import { ResultRepository } from "./result.repository";

export class ResultService {
  private repo =
    new ResultRepository();

//   createExam(data: any) {
//     return this.repo.createExam(data);
//   }


createExam(data: any) {
  return this.repo.createExam({
    examName: data.examName,
    totalMarks: data.totalMarks,
    examType: data.examType,

    subject: {
      id: data.subject,
    } as any,
  });
}

  getResultList(
  semesterId: number,
  user: any,
  examId?: number
) {
  return this.repo.getResultList(
semesterId,
user,
examId
  );
}
 async submitResult(data: any) {
  const student =
    await this.repo.findStudentById(
      data.studentId
    );

  if (!student) {
    throw new Error("Student not found");
  }

  const exam =
    await this.repo.findExamById(
      data.examId
    );

  if (!exam) {
    throw new Error("Exam not found");
  }

  if (
    data.obtainedMarks >
    exam.totalMarks
  ) {
    throw new Error(
      "Marks exceed total marks"
    );
  }

  return this.repo.createResult({
    student,
    exam,
    semester:
      exam.subject.semester.id, // ✅ FIX
    obtainedMarks:
      data.obtainedMarks,
  });
}

  getExamsBySemester(
    semester: number
  ) {
    return this.repo.getExamsBySemester(
      semester
    );
  }

  getSemesterResults(
    studentId: number,
    semester: number
  ) {
    return this.repo.getSemesterResults(
      studentId,
      semester
    );
  }

  getExamCountPerSubject(
    semester: number
  ) {
    return this.repo.getExamCountPerSubject(
      semester
    );
  }

  async getMyResult(studentId: number, semester: number) {
  const results =
    await this.repo.getSemesterResults(
      studentId,
      semester,
      
    );

  const grouped: any = {};

  results.forEach((r) => {
    const subject = r.exam.subject.name;

    if (!grouped[subject]) {
      grouped[subject] = {
        subject,
        internal: 0,
        external: 0,
        total: 0,
      };
    }

    if (r.exam.examType === "INTERNAL") {
      grouped[subject].internal =
        r.obtainedMarks;
    } else {
      grouped[subject].external =
        r.obtainedMarks;
    }

    grouped[subject].total =
      grouped[subject].internal +
      grouped[subject].external;
  });

  return Object.values(grouped);
}
}