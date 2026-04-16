import { AppDataSource } from "../../config/data-source";
import { Subject } from "./subject.entity";

export class SubjectRepository {
  private repository =
    AppDataSource.getRepository(Subject);

  async createSubject(data: Partial<Subject>) {
    const subject =
      this.repository.create(data);

    return await this.repository.save(
      subject
    );
  }

  async getAllSubjects() {
    return await this.repository.find({
      order: {
        id: "DESC",
      },
    });
  }

  async getSubjectById(id: number) {
    return await this.repository.findOne({
      where: { id },
    });
  }

  async getSubjectsBySemester(
    semesterId: number
  ) {
    return await this.repository.find({
      where: {
        semester: {
          id: semesterId,
        },
      },
      order: {
        name: "ASC",
      },
    });
  }

  async updateSubject(
    id: number,
    data: Partial<Subject>
  ) {
    await this.repository.update(id, data);

    return await this.getSubjectById(id);
  }

  async deleteSubject(id: number) {
    return await this.repository.delete(id);
  }
}