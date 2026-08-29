import { IsDate, IsDateString, IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { UserType } from '../../object/user-type.enum';

export class CreateAgencyDto {
  @IsString()
  @IsNotEmpty() 
  readonly title: string;

  @IsString()
  @IsOptional()
  readonly description: string;


  @IsOptional()
  @IsString()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  contact?: string;

  
  @IsOptional()
  id : string
  

  @IsDateString()
  @IsOptional()
  readonly establismentDate: Date;
}
