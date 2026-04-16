import { SessionRepository } from "./session.repository";

export class SessionService {
  private repo = new SessionRepository();

  async create(data: any, user: any) {

    if (!data.name) {
      throw new Error("Session name is required");
    }

    return await this.repo.create({
      name: data.name,
      college: {
        id: user.collegeId
      }
    });
  }

  async getAll() {
    return await this.repo.getAll();
  }
}