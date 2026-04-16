import { AppDataSource } from "../../config/data-source";
import { Session } from "./session.entity";
import { DeepPartial } from "typeorm";

export class SessionRepository {
  private repo = AppDataSource.getRepository(Session);

  async create(data: DeepPartial<Session>) {
    return await this.repo.save(this.repo.create(data));
  }

  async getAll() {
    return await this.repo.find({ relations: ["college"] });
  }
}