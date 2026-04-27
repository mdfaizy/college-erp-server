  // import {
  //   Entity,
  //   PrimaryGeneratedColumn,
  //   Column,
  //   ManyToOne,
  //   OneToMany,
  //   JoinColumn
  // } from "typeorm";
  // import { StudentAcademic } from "./studentAcademic.entity";
  // import { User } from "../user/user.entity";
  // import { College } from "../college/college.entity";

  // @Entity("students")
  // export class Student {
  //   @PrimaryGeneratedColumn()
  //   id!: number;

  //   @ManyToOne(() => User, { onDelete: "CASCADE" })
  //   @JoinColumn({ name: "userId" })
  //   user!: User;

  //   @ManyToOne(() => College, { onDelete: "CASCADE" })
  //   college!: College;
  // @OneToMany(
  //     () => StudentAcademic,
  //     (academic: StudentAcademic) => academic.student
  //   )
  //   academics!: StudentAcademic[]; // ✅ FIXED

  //   @Column()
  //   mobile!: string;

  //   @Column()
  //   address!: string;
  // }



      import {
        Entity,
        PrimaryGeneratedColumn,
        Column,
        ManyToOne,
        OneToMany,
        OneToOne ,

        JoinColumn,
      } from "typeorm";

      import { StudentAcademic } from "./studentAcademic.entity";
      import { User } from "../user/user.entity";
      import { College } from "../college/college.entity";
      import {
        Gender,
        StudentStatus,
      } from "./student.enum";

      @Entity("students")
      export class Student {
        @PrimaryGeneratedColumn()
        id!: number;

        // @ManyToOne(() => User, {
        //   onDelete: "CASCADE",
        // })
        // @JoinColumn({ name: "userId" })
        // user!: User;

        @OneToOne(() => User, (user) => user.student, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "userId" })
  user!: User;

        @ManyToOne(() => College, {
          onDelete: "CASCADE",
        })
        college!: College;
        
        @Column()
        collegeId!: number;

        @OneToMany(
          () => StudentAcademic,
          (academic) => academic.student
        )
        academics!: StudentAcademic[];

        
        @Column({ nullable: true })
        mobile?: string;

        @Column({ nullable: true })
        address?: string;

        @Column({ nullable: true })
        fatherName?: string;

        @Column({ nullable: true })
        motherName?: string;

        @Column({ type: "date", nullable: true })
        dob?: Date;

        @Column({ nullable: true })
    aadharNumber?: string;
      @Column({ nullable: true })
    bloodGroup?: string;

    @Column({ nullable: true })
    religion?: string;

    @Column({ nullable: true })
    category?: string;

    @Column({ nullable: true })
    nationality?: string;

    @Column({ nullable: true })
    fatherOccupation?: string;

    @Column({ nullable: true })
    motherOccupation?: string;

    @Column({ nullable: true })
    guardianName?: string;

    @Column({ nullable: true })
    guardianMobile?: string;

    @Column({ nullable: true })
    annualIncome?: string;

    @Column({ nullable: true })
    city?: string;

    @Column({ nullable: true })
    state?: string;

    @Column({ nullable: true })
    pincode?: string;
    @Column({ default: false })
    isHosteller!: boolean;

    @Column({ nullable: true })
    country?: string;

    @Column({ nullable: true })
    photo?: string;

    @Column({ nullable: true })
    signature?: string;
        @Column({
        type: "enum",
        enum: Gender,
        nullable: true,
      })
      gender?: Gender;

      @Column({
        type: "enum",
        enum: StudentStatus,
        default: StudentStatus.ACTIVE,
      })
      status!: StudentStatus;
        @Column({ default: false })
        profileCompleted!: boolean;
      }