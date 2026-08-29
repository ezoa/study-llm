import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Exclude, Expose } from "class-transformer";
import { UserType } from "../../object/user-type.enum";
import { AgencyDto } from "./agency.dto";
import { UserAgencyStatus } from "../../object/user-agency-status.enum";


// Response DTO - Used when returning user data
export class UserDto {
    @ApiProperty()
    id: number;

    @ApiProperty()
    firstName: string;

    @ApiProperty()
    lastName: string;

    @ApiPropertyOptional()
    email?: string;

    @ApiProperty()
    contact: string;

    @ApiProperty({ enum: UserType })
    userType: UserType;

    @ApiPropertyOptional({ type: AgencyDto })
    agency?: AgencyDto;

    @ApiProperty()
    adminAgency: boolean;

    @ApiProperty()
    agencyStatus: UserAgencyStatus;


    @ApiProperty()
    enable: boolean;

    @ApiPropertyOptional()
    lastConnexion?: Date;

    @ApiProperty()
    createdAt: Date;

    @ApiProperty()
    updatedAt: Date;

    // Exclude sensitive data
    @Exclude()
    password: string;

    @Exclude()
    refreshToken?: string;

}
