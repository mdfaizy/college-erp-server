import { AppDataSource } from "../../config/data-source";
import { User } from "./user.entity";
import { IsNull } from "typeorm";

export class UserRepository {
  private repo = AppDataSource.getRepository(User);

  // ✅ Create user
  async createUser(data: Partial<User>) {
    const user = this.repo.create(data);
    return this.repo.save(user);
  }

  // ✅ Find by email
  // async findByEmail(email: string) {
  //   return this.repo.findOne({ where: { email } });
  // }

  async findByEmail(email: string) {
  return this.repo.findOne({
    where: { email,
      isDeleted: false
     },
    // relations: ["college", "roles", "roles.role",]
    relations: [
  "college",
  "roles",
  "roles.role",
  "teachers",
  "students",
]
  });
}

  // ✅ Find by ID
  // async findById(id: number) {
  //   return this.repo.findOne({ where: { id } });
  // }

  async findById(id: number) {
  return this.repo.findOne({
    where: { id },
    relations: [
      "teachers",
      "students",
      "college",
      "roles",
      "roles.role",
    ],
  });
} 

  // ✅ Get all users
  // async findAll() {
  //   return this.repo.find({
  //     where: { isDeleted: false }
  //   });
  // }

  async findAll(user: any) {

  // ✅ SUPER ADMIN → sab data
  if (!user.collegeId) {
    return this.repo.find({
      where: { isDeleted: false },
      relations: ["college", "roles", "roles.role"] 
    });
  }

  // ✅ NORMAL USER → only own college
  return this.repo.find({
    where: {
      isDeleted: false,
      college: { id: user.collegeId }
    },
    relations: ["college", "roles", "roles.role"] 
  });
}

  // ✅ Soft delete
  async softDelete(id: number) {
    const user = await this.findById(id);
    if (!user) throw new Error("User not found");

    user.isDeleted = true;
    return this.repo.save(user);
  }
async save(user: User) {
    return this.repo.save(user);
  }
  // ✅ Activate / Deactivate
  async updateStatus(id: number, isActive: boolean) {
    const user = await this.findById(id);
    if (!user) throw new Error("User not found");

    user.isActive = isActive;
    return this.repo.save(user);
  }
}