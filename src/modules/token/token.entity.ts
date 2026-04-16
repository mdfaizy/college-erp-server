import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";
import { User } from "../user/user.entity";
import { TokenType } from "./token.enum";

@Entity()
export class Token {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  token!: string;

  @Column({
    type: "enum",
    enum: TokenType,
  })
  type!: TokenType;

  @Column({ type: "timestamp" })
  expiresAt!: Date;

  @Column({ default: false })
  isUsed!: boolean;

  @ManyToOne(() => User, (user) => user.tokens, {
    onDelete: "CASCADE",
  })
  user!: User;

  @CreateDateColumn()
  createdAt!: Date;
}