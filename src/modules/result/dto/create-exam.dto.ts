import {
  IsInt,
  IsString,
} from "class-validator";

export class CreateExamDto {
  @IsString()
  examName!: string;

  @IsInt()
  subjectId!: number;

  @IsInt()
  semester!: number;

  @IsInt()
  totalMarks!: number;
}