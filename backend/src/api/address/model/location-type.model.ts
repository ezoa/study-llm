import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, CreateDateColumn, OneToMany} from "typeorm";
import { LocationEntity } from "./location.model";


@Entity()
export class LocationTypeEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({nullable : true})
  description?: string;

  @Column({unique : true})
  code: number;

  @OneToMany(() => LocationEntity, (place) => place.type)
  places: LocationEntity[]


  @Column({default : true})
  enable: boolean = true;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date = new Date();

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date = new Date();
}