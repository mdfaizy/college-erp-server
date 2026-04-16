import { IsInt, IsNotEmpty, IsPositive, IsString } from "class-validator";

export class CreateFloorDto {
  @IsInt()
  @IsPositive()
  hostelId!: number;

  @IsInt()
  floorNumber!: number;

  @IsInt()
@IsPositive()
totalCapacity!: number;
  @IsNotEmpty()
  @IsString()
  name!: string;
}