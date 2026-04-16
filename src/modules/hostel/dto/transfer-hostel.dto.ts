import { IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

export class TransferHostelDto {
  @IsInt()
  @IsPositive()
  studentId!: number;

  @IsInt()
  @IsPositive()
  newRoomId!: number;

  @IsNotEmpty()
  @IsString()
  reason!: string;
}