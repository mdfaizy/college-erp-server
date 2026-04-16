import { SubjectRepository } from "./subject.repository";

export class SubjectService {
  private repository =
    new SubjectRepository();

  async createSubject(data: any) {
    return await this.repository.createSubject(
      data
    );
  }

  async getAllSubjects() {
    return await this.repository.getAllSubjects();
  }

  async getSubjectById(id: number) {
    const subject =
      await this.repository.getSubjectById(id);

    if (!subject) {
      throw new Error(
        "Subject not found"
      );
    }

    return subject;
  }

  async getSubjectsBySemester(
    semesterId: number
  ) {
    return await this.repository.getSubjectsBySemester(
      semesterId
    );
  }

  async updateSubject(
    id: number,
    data: any
  ) {
    return await this.repository.updateSubject(
      id,
      data
    );
  }

  async deleteSubject(id: number) {
    return await this.repository.deleteSubject(
      id
    );
  }
}