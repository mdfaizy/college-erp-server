// import { CollegeRepository } from "./college.repository";

// export class CollegeService {
//   private collegeRepo = new CollegeRepository();

  

//   async getAllColleges() {
//     return await this.collegeRepo.findAll();
//   }

//   async getCollegeById(id: number) {
//     const college = await this.collegeRepo.findById(id);

//     if (!college) {
//       throw new Error("College not found");
//     }

//     return college;
//   }

//   async updateCollege(id: number, data: any) {
//     return await this.collegeRepo.update(id, data);
//   }

//   async toggleCollegeStatus(id: number) {
//   const college =
//     await this.collegeRepo.findById(id);

//   if (!college) {
//     throw new Error("College not found");
//   }

//   college.isActive = !college.isActive;

//   return await this.collegeRepo.save(college);
// }
//   async deleteCollege(id: number) {
//     return await this.collegeRepo.softDelete(id);
//   }
// }


// modules/college/college.service.ts

import { AppDataSource } from "../../config/data-source";
import { College } from "./college.entity";
import { User } from "../user/user.entity";
import { Role } from "../role/role.entity";
import { UserRole } from "../role/user-role.entity";
import { hashPassword } from "../../utils/password";
import { CollegeRepository } from "./college.repository";

// export class CollegeService {
//   private collegeRepo = new CollegeRepository();

//   // 🔥 CREATE COLLEGE + ADMIN (TRANSACTION)
//   async createCollegeWithAdmin(data: any) {

//     // ✅ PRE VALIDATION (outside transaction)
//     const existingCollege = await this.collegeRepo.findByEmail(
//       data.collegeEmail
//     );

//     if (existingCollege) {
//       throw new Error("College already exists");
//     }

//     const existingUser = await AppDataSource
//       .getRepository(User)
//       .findOne({
//         where: { email: data.adminEmail, isDeleted: false },
//       });

//     if (existingUser) {
//       throw new Error("Admin email already exists");
//     }

//     // 🔥 TRANSACTION START
//     return await AppDataSource.transaction(async (manager) => {

//       // ✅ College create
//       const college = manager.create(College, {
//         name: data.collegeName,
//         email: data.collegeEmail,
//         phone: data.phone,
//         address: data.address,
//       });

//       const savedCollege = await manager.save(College, college);

//       // ✅ User create
//       const user = manager.create(User, {
//         name: data.adminName,
//         email: data.adminEmail,
//         password: await hashPassword(data.password),
//         college: savedCollege,
//         emailVerified: true,
//       });

//       const savedUser = await manager.save(User, user);

//       // ✅ Role fetch
//       const role = await manager.findOne(Role, {
//         where: { name: "COLLEGE_ADMIN" ,college: savedCollege,},
//       });

//       if (!role) {
//         throw new Error("COLLEGE_ADMIN role not found");
//       }

//       // ✅ Assign role
//       const userRole = new UserRole();
//       userRole.user = savedUser;
//       userRole.role = role;

//       await manager.save(UserRole, userRole);

//       return {
//         college: savedCollege,
//         admin: savedUser,
//       };
//     });
//   }

//   // ✅ Get All
//   async getAllColleges() {
//     return await this.collegeRepo.findAll();
//   }

//   // ✅ Get By ID
//   async getCollegeById(id: number) {
//     const college = await this.collegeRepo.findById(id);

//     if (!college) {
//       throw new Error("College not found");
//     }

//     return college;
//   }

//   // ✅ Update
//   async updateCollege(id: number, data: any) {
//     return await this.collegeRepo.update(id, data);
//   }

//   // ✅ Toggle Status
//   async toggleCollegeStatus(id: number) {
//     const college = await this.collegeRepo.findById(id);

//     if (!college) {
//       throw new Error("College not found");
//     }

//     college.isActive = !college.isActive;

//     return await this.collegeRepo.save(college);
//   }

//   // ✅ Delete
//   async deleteCollege(id: number) {
//     return await this.collegeRepo.softDelete(id);
//   }
// }


// modules/college/college.service.ts

export class CollegeService {
  private collegeRepo = new CollegeRepository();

  async createCollegeWithAdmin(data: any) {
    return await AppDataSource.transaction(async (manager) => {

      const college = manager.create(College, {
        name: data.collegeName,
        email: data.collegeEmail,
        phone: data.phone,
        address: data.address,
      });

      const savedCollege = await manager.save(College, college);

      const user = manager.create(User, {
        name: data.adminName,
        email: data.adminEmail,
        password: await hashPassword(data.password),
        college: savedCollege,
        emailVerified: true,
      });

      const savedUser = await manager.save(User, user);

      // 🔥 CREATE ROLE (NOT FIND)
      const role = manager.create(Role, {
        name: "COLLEGE_ADMIN",
        college: savedCollege,
      });

      const savedRole = await manager.save(Role, role);

      const userRole = manager.create(UserRole, {
        user: savedUser,
        role: savedRole,
      });

      await manager.save(UserRole, userRole);

      return {
        college: savedCollege,
        admin: savedUser,
      };
    });
  }

  async getAllColleges(user: any) {
    return this.collegeRepo.findAll(user);
  }

  async getCollegeById(id: number, user: any) {
    const college = await this.collegeRepo.findById(id, user);

    if (!college) {
      throw new Error("Not found or unauthorized");
    }

    return college;
  }

  async updateCollege(id: number, data: any, user: any) {
    await this.getCollegeById(id, user);
    return this.collegeRepo.update(id, data);
  }

  async toggleCollegeStatus(id: number, user: any) {
    const college = await this.getCollegeById(id, user);

    college.isActive = !college.isActive;

    return this.collegeRepo.save(college);
  }

  async deleteCollege(id: number, user: any) {
    await this.getCollegeById(id, user);
    return this.collegeRepo.softDelete(id);
  }
}