import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength, Validate, ValidateNested } from 'class-validator';
import { UserType } from '../../object/user-type.enum';
import { CreateAgencyDto } from './create-agency.dto';
import { Type } from 'class-transformer';
import { UserAgencyStatus } from '../../object/user-agency-status.enum';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  readonly firstName: string;

  @IsString()
  @IsNotEmpty()
  readonly lastName: string;

  
  @MinLength(8)
  @IsNotEmpty()
  readonly contact: string;

  @IsNotEmpty()
  @IsEnum(UserType, { 
    message: `userType must be one of the following values: ${Object.values(UserType).join(', ')}`
  })
  readonly userType: UserType;

  @IsOptional()
  @ValidateNested()
  @Type(() => CreateAgencyDto)
  agency?: CreateAgencyDto;


  
  @IsOptional()
  adminAgency?: boolean;


  @IsOptional()
  agencyStatus?: UserAgencyStatus;

  
  @IsOptional()
  @IsEmail()
  readonly email?: string;

  @IsString()
  @MinLength(8)
  readonly password: string;
}
