import { IsInt, IsPositive } from "class-validator";

export class AssignHostelDto {
  @IsInt()
  @IsPositive()
  studentId!: number;

  @IsInt()
  @IsPositive()
  roomId!: number;
}