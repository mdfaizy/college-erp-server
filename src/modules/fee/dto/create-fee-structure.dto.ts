import {
  IsEnum,
  IsInt,
  IsNumber,
} from "class-validator";

import { FeeType } from "../fee-structure.entity";

export class CreateFeeStructureDto {
  @IsEnum(FeeType)
  feeType!: FeeType;

  @IsInt()
  semester!: number;

  @IsNumber()
  amount!: number;
}