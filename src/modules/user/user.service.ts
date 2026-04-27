// import bcrypt from "bcrypt";
// import { UserRepository } from "./user.repository";

// import { AppDataSource } from "../../config/data-source";
// import { Role } from "../role/role.entity";
// import { UserRole } from "../role/user-role.entity";
// import { College } from "../college/college.entity";
// const userRepo = new UserRepository();


// const roleRepo = AppDataSource.getRepository(Role);
// const userRoleRepo = AppDataSource.getRepository(UserRole);



// export class UserService {

//   async getUsers(user: any) {
//   return await userRepo.findAll(user);
// }

//   async getUser(id: number) {
//     const user = await userRepo.findById(id);
//     if (!user) throw new Error("User not found");
//     return user;
//   }

// // ✅ CREATE USER 🔥
//   async createUser(data: any, currentUser: any) {
//     const { name, email, password, roleId } = data;

//     // ❗ check email
//     const existing = await userRepo.findByEmail(email);
//     if (existing) throw new Error("Email already exists");

//     // 🔐 hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // 🏫 assign college from token
//     const user = await userRepo.createUser({
//       name,
//       email,
//       password: hashedPassword,
//       college: currentUser.collegeId
//         ? ({ id: currentUser.collegeId } as College)
//         : null
//     });

//     // 🎯 assign role
//     const role = await roleRepo.findOne({
//       where: { id: Number(roleId) }
//     });

//     if (!role) throw new Error("Role not found");

//     await userRoleRepo.save({
//       user,
//       role
//     });

//     return user;
//   }

//   async deleteUser(id: number) {
//     return await userRepo.softDelete(id);
//   }
// }



import bcrypt from "bcrypt";
import { UserRepository } from "./user.repository";
import { hashPassword } from "../../utils/password";
import { AppDataSource } from "../../config/data-source";
import { Role } from "../role/role.entity";
import { UserRole } from "../role/user-role.entity";
import { College } from "../college/college.entity";
import { User } from "./user.entity";
const roleRepo =
  AppDataSource.getRepository(Role);

const userRoleRepo =
  AppDataSource.getRepository(UserRole);

export class UserService {
  private userRepo =
    new UserRepository();

  async getUsers(user: any) {
    return await this.userRepo.findAll(
      user
    );
  }

  async getUser(id: number) {
    const user =
      await this.userRepo.findById(id);

    if (!user)
      throw new Error(
        "User not found"
      );

    return user;
  }

// async createBaseUser(data: {
//   name: string;
//   email: string;
//   password: string;
//   roleName: string;
//   collegeId: number;
// }) {
//   const existing = await this.userRepo.findByEmail(data.email);

//   if (existing) {
//     throw new Error("Email already exists");
//   }

//   // const hashedPassword = await hashPassword(data.password);

//   const user = await this.userRepo.createUser({
//     name: data.name,
//     email: data.email,
//     // password: hashedPassword,
//     password: await hashPassword(data.password),
//     college: { id: data.collegeId } as any,
//     emailVerified: true,
//   });

//   const role = await roleRepo.findOne({
//     where: { name: data.roleName },
//   });

//   if (!role) {
//     throw new Error(`${data.roleName} role not found`);
//   }

//   await userRoleRepo.save({
//     user,
//     role,
//   });

//   return user;
// }

async createBaseUser(data: {
  name: string;
  email: string;
  password: string;
  roleName: string;
  collegeId: number;
}) {
  return await AppDataSource.transaction(
    async (manager) => {

      const existing = await manager.findOne(User, {
        where: {
          email: data.email,
          isDeleted: false,
        },
      });

      if (existing) {
        throw new Error("Email already exists");
      }

      const role = await manager.findOne(Role, {
        where: {
          name: data.roleName,
        },
      });

      if (!role) {
        throw new Error(
          `${data.roleName} role not found`
        );
      }

      const user = manager.create(User, {
        name: data.name,
        email: data.email,
        password: await hashPassword(data.password),
        college: {
          id: data.collegeId,
        } as College,
        emailVerified: true,
      });

      const savedUser = await manager.save(
        User,
        user
      );

      const userRole = manager.create(
        UserRole,
        {
          user: savedUser,
          role,
        }
      );

      await manager.save(UserRole, userRole);

      return savedUser;
    }
  );
}

async createUser(
    data: any,
    currentUser: any
  ) {
    const roleMap = await AppDataSource
      .getRepository(Role)
      .findOne({
        where: {
          // id: Number(data.roleId),
          name: data.roleName,
        },
      });

    if (!roleMap) {
      throw new Error("Role not found");
    }

    return await this.createBaseUser({
      name: data.name,
      email: data.email,
      password: data.password,
      roleName: roleMap.name,
      collegeId: currentUser.collegeId,
    });
  }

  
 

//  async toggleUserStatus(id: number) {
//   const user = await this.userRepo.findById(id);

//   if (!user) {
//     throw new Error("User not found");
//   }

//   user.isActive = !user.isActive;

//   return await this.userRepo.save(user);
// }

async toggleUserStatus(id: number, currentUser: any) {
  const user = await this.userRepo.findById(id);

  if (!user) {
    throw new Error("User not found");
  }

  // 🔥 SECURITY CHECK
  if (
    currentUser.collegeId &&
    user.college?.id !== currentUser.collegeId
  ) {
    throw new Error("Unauthorized");
  }

  user.isActive = !user.isActive;

  return await this.userRepo.save(user);
}
  async deleteUser(id: number) {
    return await this.userRepo.softDelete(
      id
    );
  }
}