import { Entity, PrimaryGeneratedColumn, Column, UpdateDateColumn, CreateDateColumn, ManyToOne, OneToMany} from "typeorm";
import { LocationTypeEntity } from "./location-type.model";


@Entity()
export class LocationEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({nullable : true})
  description?: string;


  @ManyToOne(() => LocationTypeEntity, (location) => location.places, {nullable : false})
  type: LocationTypeEntity;
  

  @ManyToOne(() => LocationEntity, (location) => location.places, {nullable : true})
  parent: LocationEntity;
  
  
  @OneToMany(() => LocationEntity, (place) => place.parent)
  places: LocationEntity[]


  @Column({default : true})
  enable: boolean = true;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date = new Date();

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date = new Date();
}