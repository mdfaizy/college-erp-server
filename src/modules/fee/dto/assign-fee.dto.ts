import { IsInt } from "class-validator";

export class AssignFeeDto {
  @IsInt()
  studentId!: number;

  @IsInt()
  semester!: number;
}