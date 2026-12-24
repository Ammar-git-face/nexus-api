import { IsEnum, IsIn, IsOptional, MinLength } from "class-validator";
import { NinjaCondition } from "../ninjas.model.js";

export class CreateNinjaDto {

    @MinLength(3)
    name: string;

    @IsIn(['star', 'nunchucks'], { message: 'Weapon must be either "star" or "nunchucks"' })
    weapon: 'star' | 'nunchucks';



    // Bug fix: create DTO status was accepted but unused; fixed to remain optional and explicitly validate enum values.
    @IsOptional()
    @IsEnum(NinjaCondition)
    status?: NinjaCondition;
}
