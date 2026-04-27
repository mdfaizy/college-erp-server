import { IsNumber } from "class-validator";

export class PayFeeDto {
  @IsNumber()
  paidAmount!: number;
}