// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { UserRepository } from "../user/user.repository";
// import { AppDataSource } from "../../config/data-source";
// import { College } from "../college/college.entity";
// import { Role } from "../role/role.entity";
// import { UserRole } from "../role/user-role.entity";
// import { TokenRepository } from "../token/token.repository";

// const roleRepo = AppDataSource.getRepository(Role);
// const userRoleRepo = AppDataSource.getRepository(UserRole);
// const userRepo = new UserRepository();
// const tokenRepo = new TokenRepository();
// export class AuthService {

// async register(data: any) {
//   const {
//     collegeName,
//     collegeEmail,
//     phone,
//     address,
//     adminName,
//     adminEmail,
//     password
//   } = data;

//   // 1. Check email
//   const existing = await userRepo.findByEmail(adminEmail);
//   if (existing) throw new Error("Admin email already exists");

    
//   // 2. Create College
//   const college = await AppDataSource.getRepository(College).save({
//     name: collegeName,
//     email: collegeEmail,
//     phone,
//     address
//   });

//   // 3. Hash password
//   const hashedPassword = await bcrypt.hash(password, 10);

//   // 4. Create User
//   const user = await userRepo.createUser({
//     name: adminName,
//     email: adminEmail,
//     password: hashedPassword,
//     college
//   });

//   // 5. Find Role
//   const role = await roleRepo.findOne({
//     where: { name: "COLLEGE_ADMIN" }
//   });

//   if (!role) throw new Error("Role not found");

//   // 6. Assign Role
//   await userRoleRepo.save({
//     user,
//     role
//   });

//   return { college, user };
// }

//  async login(data: any) {
//   const { email, password } = data;

//   const user = await userRepo.findByEmail(email);
//   if (!user) throw new Error("Invalid email or password");

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) throw new Error("Invalid email or password");
// if (user.college && !user.college.isActive) {
//   throw new Error(
//     "Your college account is inactive. Contact administrator."
//   );
// }
//   const token = jwt.sign(
//     {
//       id: user.id,
//       email: user.email,
//       collegeId: user.college?.id || null,
//       roles: user.roles.map(r => r.role.name)
//     },
//     process.env.JWT_SECRET || "secretKey",
//     { expiresIn: "7d" }
//   );

//   const { password: _, ...safeUser } = user;

//   return { user: safeUser, token };
// }

// async forgotPassword(email: string) {
//   const user = await userRepo.findByEmail(email);

//   if (!user) throw new Error("User not found");

//   await tokenRepo.deleteUserTokens(
//     user.id,
//     TokenType.RESET_PASSWORD
//   );

//   const rawToken = crypto.randomBytes(32).toString("hex");

//   const hashedToken = crypto
//     .createHash("sha256")
//     .update(rawToken)
//     .digest("hex");

//   await tokenRepo.createToken({
//     token: hashedToken,
//     type: TokenType.RESET_PASSWORD,
//     expiresAt: new Date(Date.now() + 15 * 60 * 1000),
//     user,
//   });

//   const resetLink =
//     `${process.env.FRONTEND_URL}/reset-password?token=${rawToken}`;

//   return {
//     message: "Password reset link sent",
//     resetLink,
//   };
// }

// async resetPassword(token: string, password: string) {
//   const hashedToken = crypto
//     .createHash("sha256")
//     .update(token)
//     .digest("hex");

//   const tokenRecord = await tokenRepo.findValidToken(
//     hashedToken,
//     TokenType.RESET_PASSWORD
//   );

//   if (!tokenRecord) {
//     throw new Error("Invalid token");
//   }

//   if (tokenRecord.expiresAt < new Date()) {
//     throw new Error("Token expired");
//   }

//   tokenRecord.user.password = await bcrypt.hash(password, 10);

//   await userRepo.save(tokenRecord.user);

//   await tokenRepo.markAsUsed(tokenRecord.id);

//   return {
//     message: "Password reset successful",
//   };
// }
// }



import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

import { AppDataSource } from "../../config/data-source";
import { hashPassword } from "../../utils/password";
import { UserRepository } from "../user/user.repository";
import { TokenRepository } from "../token/token.repository";
import { User } from "../user/user.entity";
import { College } from "../college/college.entity";
import { Role } from "../role/role.entity";
import { UserRole } from "../role/user-role.entity";
import { TokenType } from "../token/token.enum";
import { comparePassword } from "../../utils/password";
import {generateAccessToken,generateRefreshToken} from "../../utils/jwt"
const roleRepo = AppDataSource.getRepository(Role);
const userRoleRepo = AppDataSource.getRepository(UserRole);

const userRepo = new UserRepository();
const tokenRepo = new TokenRepository();

export class AuthService {
//   async register(data: any) {
//     const {
//       collegeName,
//       collegeEmail,
//       phone,
//       address,
//       adminName,
//       adminEmail,
//       password,
//     } = data;

//     const existing = await userRepo.findByEmail(adminEmail);

//     if (existing) {
//       throw new Error("Admin email already exists");
//     }

//     const college = await AppDataSource.getRepository(College).save({
//       name: collegeName,
//       email: collegeEmail,
//       phone,
//       address,
//     });

//     // const hashedPassword = await bcrypt.hash(password, 10);
//     // password: await hashPassword(data.password),

//     const user = await userRepo.createUser({
//       name: adminName,
//       email: adminEmail,
//       // password: hashedPassword,
//       password: await hashPassword(data.password),
//       college,
//     });

//     const role = await roleRepo.findOne({
//       where: { name: "COLLEGE_ADMIN" },
//     });
// if (!role || !role.id) {
//   throw new Error("Invalid role found");
// }

//     await userRoleRepo.save({
//       user,
//       role,
//     });

//     return { college, user };
//   }


  //  async register(data: any) {
  //   const {
  //     collegeName,
  //     collegeEmail,
  //     phone,
  //     address,
  //     adminName,
  //     adminEmail,
  //   } = data;

  //   const existing = await userRepo.findByEmail(adminEmail);

  //   if (existing) {
  //     throw new Error("Admin email already exists");
  //   }

  //   const college = await AppDataSource.getRepository(College).save({
  //     name: collegeName,
  //     email: collegeEmail,
  //     phone,
  //     address,
  //     isActive: false,
  //   });

  //   const user = await userRepo.createUser({
  //     name: adminName,
  //     email: adminEmail,
  //     password: "",
  //     college,
  //   });

  //   const role = await roleRepo.findOne({
  //     where: { name: "COLLEGE_ADMIN" },
  //   });

  //   if (!role) {
  //     throw new Error("COLLEGE_ADMIN role not found");
  //   }

  //   await userRoleRepo.save({
  //     user,
  //     role,
  //   });

  //   const rawToken = crypto.randomBytes(32).toString("hex");

  //   const hashedToken = crypto
  //     .createHash("sha256")
  //     .update(rawToken)
  //     .digest("hex");

  //   await tokenRepo.createToken({
  //     token: hashedToken,
  //     type: TokenType.SET_PASSWORD,
  //     expiresAt: new Date(Date.now() + 5 * 60 * 1000),
  //     user,
  //   });

  //   const verifyLink =
  //     `${process.env.FRONTEND_URL}/verify-account?token=${rawToken}`;

  //   return {
  //     message: "Verification email sent",
  //     verifyLink,
  //   };
  // }

  // async verifyEmailAndSetPassword(
  //   token: string,
  //   password: string
  // ) {
  //   const hashedToken = crypto
  //     .createHash("sha256")
  //     .update(token)
  //     .digest("hex");

  //   const tokenRecord = await tokenRepo.findValidToken(
  //     hashedToken,
  //     TokenType.SET_PASSWORD
  //   );

  //   if (!tokenRecord) {
  //     throw new Error("Invalid token");
  //   }

  //   if (tokenRecord.expiresAt < new Date()) {
  //     throw new Error("Verification link expired");
  //   }

  //   tokenRecord.user.password = await bcrypt.hash(password, 10);

  //   await userRepo.save(tokenRecord.user);

  //   tokenRecord.user.college.isActive = true;

  //   await AppDataSource.getRepository(College).save(
  //     tokenRecord.user.college
  //   );

  //   await tokenRepo.markAsUsed(tokenRecord.id);

  //   return {
  //     message: "Account verified successfully",
  //   };
  // }

  // async login(data: any) {
  //   const { email, password } = data;

  //   const user = await userRepo.findByEmail(email);

  //   if (!user) {
  //     throw new Error("Invalid email or password");
  //   }

  //   // const isMatch = await bcrypt.compare(password, user.password);
  //   const isMatch=await comparePassword(password, user.password)

  //   if (!isMatch) {
  //     throw new Error("Invalid email or password");
  //   }

  //   if (user.college && !user.college.isActive) {
  //     throw new Error(
  //       "Your college account is inactive. Contact administrator."
  //     );
  //   }

  //   const token = jwt.sign(
  //     {
  //       id: user.id,
  //       email: user.email,
  //       collegeId: user.college?.id || null,
  //       roles: user.roles.map((r) => r.role.name),
  //     },
  //     process.env.JWT_SECRET || "secretKey",
  //     {
  //       expiresIn: "7d",
  //     }
  //   );

  //   const { password: _, ...safeUser } = user;

  //   return {
  //     user: safeUser,
  //     token,
  //   };
  // }


  async register(data: any) {
  return await AppDataSource.transaction(async (manager) => {
    
    const {
      collegeName,
      collegeEmail,
      phone,
      address,
      adminName,
      adminEmail,
      password,
    } = data;

    // ✅ Check existing user
    const existing = await manager.findOne(User, {
      where: { email: adminEmail, isDeleted: false },
    });

    if (existing) {
      throw new Error("Admin email already exists");
    }

    // ✅ Create college
    const college = manager.create(College, {
      name: collegeName,
      email: collegeEmail,
      phone,
      address,
    });

    const savedCollege = await manager.save(College, college);

    // ✅ Create user
    const user = manager.create(User, {
      name: adminName,
      email: adminEmail,
      password: await hashPassword(password),
      college: savedCollege,
      emailVerified: true,
    });

    const savedUser = await manager.save(User, user);

    // ✅ Get role
    const role = await manager.findOne(Role, {
      where: { name: "COLLEGE_ADMIN" },
    });

    if (!role) {
      throw new Error("COLLEGE_ADMIN role not found");
    }

    // ✅ Assign role
    const userRole = manager.create(UserRole, {
      user: savedUser,
      role,
    });

    await manager.save(UserRole, userRole);

    return { college: savedCollege, user: savedUser };
  });
}

  async login(data: any) {
  const { email, password } = data;

  const user = await userRepo.findByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
console.log("JWT_SECRET:", process.env.JWT_SECRET);
console.log("JWT_REFRESH_SECRET:", process.env.JWT_REFRESH_SECRET);
  await tokenRepo.deleteUserTokens(user.id, TokenType.REFRESH);

  await tokenRepo.createToken({
    token: refreshToken,
    type: TokenType.REFRESH,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    user,
  });

  const { password: _, ...safeUser } = user;

  return {
    user: safeUser,
    accessToken,
    refreshToken,
  };
}

async refreshToken(refreshToken: string) {
  const tokenRecord = await tokenRepo.findValidToken(
    refreshToken,
    TokenType.REFRESH
  );


  if (!tokenRecord) {
    throw new Error("Invalid refresh token");
  }

  jwt.verify(
    refreshToken,
    process.env.JWT_REFRESH_SECRET!
  );

  const newAccessToken = generateAccessToken(tokenRecord.user);

  return {
    accessToken: newAccessToken,
  };
}

  async forgotPassword(email: string) {
    const user = await userRepo.findByEmail(email);

    if (!user) {
      throw new Error("User not found");
    }

    await tokenRepo.deleteUserTokens(
      user.id,
      TokenType.RESET_PASSWORD
    );

    const rawToken = crypto.randomBytes(32).toString("hex");

    const hashedToken = crypto
      .createHash("sha256")
      .update(rawToken)
      .digest("hex");

    await tokenRepo.createToken({
      token: hashedToken,
      type: TokenType.RESET_PASSWORD,
      expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      user,
    });

    const resetLink =
      `${process.env.FRONTEND_URL}/reset-password?token=${rawToken}`;

    return {
      message: "Password reset link sent successfully",
      resetLink, // Remove in production after email integration
    };
  }

  async resetPassword(token: string, password: string) {
    const hashedToken = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    const tokenRecord = await tokenRepo.findValidToken(
      hashedToken,
      TokenType.RESET_PASSWORD
    );

    if (!tokenRecord) {
      throw new Error("Invalid token");
    }

    if (tokenRecord.expiresAt < new Date()) {
      throw new Error("Token expired");
    }

    tokenRecord.user.password = await bcrypt.hash(password, 10);

    await userRepo.save(tokenRecord.user);

    await tokenRepo.markAsUsed(tokenRecord.id);

    return {
      message: "Password reset successful",
    };
  }
  async me(userId: number) {
  const user = await userRepo.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const { password, ...safeUser } = user;

  return safeUser;
}

async logout(refreshToken: string) {
  if (!refreshToken) {
    throw new Error("Refresh token required");
  }

  await tokenRepo.deleteByToken(
    refreshToken,
    TokenType.REFRESH
  );

  return {
    message: "Logged out successfully",
  };
}
}