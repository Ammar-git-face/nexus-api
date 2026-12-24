import { PartialType } from '@nestjs/mapped-types';
import { CreateNinjaDto } from './create-ninjas.dto.js';

export class UpdateNinjaDto extends PartialType(CreateNinjaDto) {}
