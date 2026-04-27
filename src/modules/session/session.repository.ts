import { AppDataSource } from "../../config/data-source";
import { Session } from "./session.entity";
import { DeepPartial } from "typeorm";
import { getCollegeFilter } from "../../utils/tenant";

export class SessionRepository {
  private repo = AppDataSource.getRepository(Session);

  async create(data: DeepPartial<Session>) {
    return await this.repo.save(this.repo.create(data));
  }

  async getAll(user: any) {
  return await this.repo.find({
    where: {
      ...getCollegeFilter(user),
    },
    relations: ["college"],
  });
}

 // ✅ GET BY ID
  async getById(id: number, user: any) {
    return await this.repo.findOne({
      where: {
        id,
        isDeleted: false,
        ...getCollegeFilter(user),
      },
      relations: ["college"],
    });
  }

  // ✅ UPDATE
  async update(id: number, data: Partial<Session>, user: any) {
    const session = await this.getById(id, user);

    if (!session) {
      throw new Error("Session not found");
    }

    Object.assign(session, data);

    return await this.repo.save(session);
  }

  // ✅ TOGGLE
  async toggle(id: number, user: any) {
    const session = await this.getById(id, user);

    if (!session) {
      throw new Error("Session not found");
    }

    session.isActive = !session.isActive;

    return await this.repo.save(session);
  }

  // ✅ DELETE (SOFT)
  async delete(id: number, user: any) {
    const session = await this.getById(id, user);

    if (!session) {
      throw new Error("Session not found");
    }

    session.isDeleted = true;

    return await this.repo.save(session);
  }
  
}