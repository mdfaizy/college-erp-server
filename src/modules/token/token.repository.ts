// import { AppDataSource } from "../../config/data-source";
// import { Token } from "./token.entity";
// import { TokenType } from "./token.enum";
// import { User } from "../user/user.entity";

// export class TokenRepository {
//   private repo = AppDataSource.getRepository(Token);

//   async createToken(data: {
//     token: string;
//     type: TokenType;
//     expiresAt: Date;
//     user: User;
//   }) {
//     const tokenEntity = this.repo.create(data);
//     return await this.repo.save(tokenEntity);
//   }

//   async findValidToken(token: string, type: TokenType) {
//     return await this.repo.findOne({
//       where: {
//         token,
//         type,
//         isUsed: false,
//       },
//       relations: ["user"],
//     });
//   }

//   async markAsUsed(id: number) {
//     return await this.repo.update(id, {
//       isUsed: true,
//     });
//   }

//   async deleteUserTokens(userId: number, type: TokenType) {
//     return await this.repo.delete({
//       user: { id: userId },
//       type,
//     });
//   }

//   async save(token: Token) {
//     return await this.repo.save(token);
//   }

//   async deleteByToken(
//   token: string,
//   type: TokenType
// ) {
//   return await this.repo.delete({
//     token,
//     type,
//   });
// }
// }


import { AppDataSource } from "../../config/data-source";
import { Token } from "./token.entity";
import { TokenType } from "./token.enum";
import { User } from "../user/user.entity";

export class TokenRepository {
  private repo = AppDataSource.getRepository(Token);

  async createToken(data: {
    token: string;
    type: TokenType;
    expiresAt: Date;
    user: User;
  }) {
    const tokenEntity = this.repo.create(data);
    return await this.repo.save(tokenEntity);
  }

 async findValidToken(
  token: string,
  type: TokenType
) {
  return await this.repo.findOne({
    where: {
      token,
      type,
      isUsed: false,
    },
    relations: [
      "user",
      "user.college",
      "user.roles",
      "user.roles.role",
    ],
  });
}

  async markAsUsed(id: number) {
    return await this.repo.update(id, {
      isUsed: true,
    });
  }

  async deleteUserTokens(userId: number, type: TokenType) {
    return await this.repo.delete({
      user: { id: userId },
      type,
    });
  }

  async deleteByToken(
    token: string,
    type: TokenType
  ) {
    return await this.repo.delete({
      token,
      type,
    });
  }

  async save(token: Token) {
    return await this.repo.save(token);
  }
}