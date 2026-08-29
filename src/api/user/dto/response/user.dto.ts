import { Exclude, Expose } from "class-transformer";

export class UserDto {
    id: string;
    firstName: string;
    lastName: string;
    @Exclude()
    password: string;
    email: string;
    enable: boolean;
    createdAt: Date;
    updatedAt: Date;
}