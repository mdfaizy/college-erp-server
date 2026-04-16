import { IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

export class CreateRoomDto {
  @IsInt()
  @IsPositive()
  hostelId!: number;

  @IsInt()
  @IsPositive()
  floorId!: number;

  @IsNotEmpty()
  @IsString()
  roomNumber!: string;

  @IsInt()
  @IsPositive()
  capacity!: number;
}