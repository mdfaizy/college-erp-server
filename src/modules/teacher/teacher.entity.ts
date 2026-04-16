import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { User } from "../user/user.entity";
import { College } from "../college/college.entity";
@Entity()
export class Teacher {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  subject!: string;

  @Column()
  qualification!: string;

  @Column()
  experience!: string;

  @Column()
  phone!: string;

  @ManyToOne(() => User, (user) => user.id, { eager: true })
  @JoinColumn({ name: "userId" })
  user!: User;

  @ManyToOne(() => College, {
    onDelete: "CASCADE",
  })
  college!: College;
}