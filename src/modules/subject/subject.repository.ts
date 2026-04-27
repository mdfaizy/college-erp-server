import {
  AppDataSource,
} from "../../config/data-source";
import { Subject } from "./subject.entity";
import { DeepPartial } from "typeorm";
import { getCollegeFilter } from "../../utils/tenant";
export class SubjectRepository {
  private repository =
    AppDataSource.getRepository(Subject);

  async createSubject(
    data: DeepPartial<Subject>
  ) {
    const subject =
      this.repository.create(data);

    return await this.repository.save(
      subject
    );
  }

  async getAllSubjects(user: any) {
  return await this.repository.find({
    where: {
      semester: {
        ...getCollegeFilter(user),
      },
    },
    relations: ["semester"],
    order: { id: "DESC" },
  });
}

 async getSubjectById(id: number, user: any) {
  return await this.repository.findOne({
    where: {
      id,
      semester: {
        ...getCollegeFilter(user),
      },
    },
    relations: ["semester"],
  });
}

  async getSubjectsBySemester(
  semesterId: number,
  user: any
) {
  return await this.repository.find({
    where: {
      semester: {
        id: semesterId,
        ...getCollegeFilter(user),
      },
    },
    relations: ["semester"],
    order: { name: "ASC" },
  });
}

async updateSubject(
  id: number,
  data: DeepPartial<Subject>,
  user: any
) {
  await this.repository.update(id, data);

  return await this.getSubjectById(id, user); // ✅ FIX
}

  async deleteSubject(id: number) {
    return await this.repository.delete(id);
  }
}