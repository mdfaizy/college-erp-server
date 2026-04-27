// import { IsEnum, IsNotEmpty, IsOptional, IsString,IsInt,IsPositive } from "class-validator";
// import { HostelType } from "../hostel.entity";

// export class CreateHostelDto {
//   @IsNotEmpty()
//   @IsString()
//   name!: string;

//   @IsNotEmpty()
//   @IsString()
//   code!: string;

//   @IsEnum(HostelType)
//   type!: HostelType;
  
//   @IsInt()
// @IsPositive()
// totalCapacity!: number;

//   @IsOptional()
//   @IsString()
//   address?: string;
// }

import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
} from "class-validator";
import { HostelType } from "../hostel.entity";

export class CreateHostelDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  address!: string;

  @IsInt()
  totalCapacity!: number;

  @IsEnum(HostelType)
  type!: HostelType;
}