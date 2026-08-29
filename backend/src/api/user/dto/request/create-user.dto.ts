import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { UserType } from '../../object/user-type.enum';
import { CreateAgencyDto } from './create-agency.dto';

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
  agency?: CreateAgencyDto;

  
  @IsOptional()
  @IsEmail()
  readonly email?: string;

  @IsString()
  @MinLength(8)
  readonly password: string;
}
