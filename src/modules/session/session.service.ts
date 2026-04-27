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

async getAll(user: any) {
  return await this.repo.getAll(user);
}
 // ✅ GET BY ID
  async getById(id: number, user: any) {
    const session = await this.repo.getById(id, user);

    if (!session) {
      throw new Error("Session not found");
    }

    return session;
  }

  // ✅ UPDATE
  async update(id: number, data: any, user: any) {
    return await this.repo.update(id, data, user);
  }

  // ✅ TOGGLE
  async toggle(id: number, user: any) {
    return await this.repo.toggle(id, user);
  }

  // ✅ DELETE
  async delete(id: number, user: any) {
    return await this.repo.delete(id, user);
  }
}