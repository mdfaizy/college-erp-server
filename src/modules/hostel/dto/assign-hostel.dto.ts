// import { IsInt, IsPositive } from "class-validator";

// export class AssignHostelDto {
//   @IsInt()
//   @IsPositive()
//   studentId!: number;

//   @IsInt()
//   @IsPositive()
//   roomId!: number;
// }

import { IsInt } from "class-validator";

export class AssignHostelDto {
  @IsInt()
  studentId!: number;

  @IsInt()
  hostelId!: number;

  @IsInt()
  semester!: number;
}