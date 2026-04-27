import {
  IsInt,
} from "class-validator";

export class SubmitResultDto {
  @IsInt()
  studentId!: number;

  @IsInt()
  examId!: number;

  @IsInt()
  obtainedMarks!: number;
}