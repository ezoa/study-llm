
import { Entity, PrimaryGeneratedColumn ,Column, CreateDateColumn, UpdateDateColumn, OneToMany} from 'typeorm';
import { UserEntity } from './user.model';


@Entity()
export class AgencyEntity {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column({ nullable : true})
    email?: string;

    @Column({ nullable : true})
    contact?: string;


    @OneToMany(() => UserEntity, (user) => user.agency)
    agents: UserEntity[]
  

    @Column({ default: false })
    isActive: boolean;

    @Column({ default: true })
    enable: boolean;

    @Column({ nullable: true })
    establismentDate?: Date;

    @CreateDateColumn({ type: 'timestamp' })
    createdAt?: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updatedAt?: Date;
}

