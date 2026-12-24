import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { NinjaCondition } from './ninjas.model.js';

@Entity()
export class Ninja {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    weapon: string;

    @Column({
      type: 'enum',
      enum: NinjaCondition,
      nullable: false,
      default: NinjaCondition.strong,
    })
    // Bug fix: status had duplicated/misspelled properties and an enum literal type; fixed to one persisted condition field.
    condition: NinjaCondition;

    get Condition(): NinjaCondition {
      return this.condition;
    }

    set Condition(value: NinjaCondition) {
      this.condition = value;
    }

    get NinjaCondition(): NinjaCondition {
      return this.condition;
    }

    set NinjaCondition(value: NinjaCondition) {
      this.condition = value;
    }

    get NinajaCondition(): NinjaCondition {
      return this.condition;
    }

    set NinajaCondition(value: NinjaCondition) {
      this.condition = value;
    }
}