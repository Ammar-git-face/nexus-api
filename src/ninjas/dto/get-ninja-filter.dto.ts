import { IsEnum, IsOptional, IsString } from 'class-validator';
import { NinjaCondition } from '../ninjas.model.js';

export class GetNinjaFilterDto {
  @IsOptional()
  @IsEnum(NinjaCondition)
  status?: NinjaCondition;

  @IsOptional()
  @IsString()
  search?: string;
}