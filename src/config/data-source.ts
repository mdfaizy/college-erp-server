// import "reflect-metadata"
// import { DataSource } from "typeorm"
// import { User } from "../modules/user/user.entity"
// import { Permission } from "../modules/permission/permission.entity";
// import { Role } from "../modules/role/role.entity";
// export const AppDataSource = new DataSource({
//   type: "mysql",
//   host: "localhost",
//   port: 3306,
//   username: "root",
//   password: "Faizy@123",
//   database: "collegeERPdb",
//   // synchronize: true, // dev only
//   logging: false,
//   synchronize: true,
// dropSchema: true,
//   entities: [User, Role, Permission],
// })



import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../modules/user/user.entity";
import { Permission } from "../modules/permission/permission.entity";
import { Role } from "../modules/role/role.entity";

export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "Faizy@123",
  database: "collegeerpdb",

  synchronize: true,  // 🔥 FINAL
  logging: true,

  entities: ["src/modules/**/*.entity.ts"],
migrations: ["src/migrations/*.ts"],
});