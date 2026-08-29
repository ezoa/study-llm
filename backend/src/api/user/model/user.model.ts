
import { Entity, PrimaryGeneratedColumn ,Column, CreateDateColumn, UpdateDateColumn, ManyToOne} from 'typeorm';
import { AgencyEntity } from './agency.model';
import { UserType } from '../object/user-type.enum';

@Entity()
export class UserEntity {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    email?: string;

    @Column({ unique : true})
    contact: string;

    @Column()
    password: string;

    @Column({
        type: 'enum',
        enum: UserType,
        default: UserType.USER
    })
    userType: UserType;

    @ManyToOne(() => AgencyEntity, (agency) => agency.agents, {nullable : true})
    agency: AgencyEntity;


    @Column({ nullable: true })
    adminAgency: boolean;

    @Column({ default: true })
    enable: boolean;

    @Column({ nullable: true })
    lastConnexion?: Date;

    @Column({ nullable: true })
    refreshToken?: string;

    @CreateDateColumn({ type: 'timestamp' })
    createdAt?: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updatedAt?: Date;
}

