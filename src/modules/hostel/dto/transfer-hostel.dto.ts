// import { IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

// export class TransferHostelDto {
//   @IsInt()
//   @IsPositive()
//   studentId!: number;

//   @IsInt()
//   @IsPositive()
//   newRoomId!: number;

//   @IsNotEmpty()
//   @IsString()
//   reason!: string;
// }

import { IsInt } from "class-validator";

export class TransferHostelDto {
  @IsInt()
  studentId!: number;

  @IsInt()
  newHostelId!: number;

  @IsInt()
  semester!: number;
}