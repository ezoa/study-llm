import { IsEmail, IsNotEmpty, IsOptional, IsString, IsEnum } from 'class-validator';
import { AgencyType } from '../../model/agency.model';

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
  @IsString()
  address?: string;

  @IsOptional()
  id? : string

  @IsOptional()
  onlyPromotion : boolean

  @IsOptional()
  isActive : boolean
  
  @IsOptional()
  readonly establismentDate: number;

  @IsOptional()
  @IsEnum(AgencyType)
  agencyType?: AgencyType;

  @IsOptional()
  @IsString()
  promotionCompany?: string;
}

export class CreateAgencyAdminDto {
  @IsString()
  @IsNotEmpty()
  firstName?: string;

  @IsString()
  @IsNotEmpty()
  lastName?: string;

  @IsString()
  @IsNotEmpty()
  //@IsPhoneNumber() // You might want to specify the region, e.g., @IsPhoneNumber('US')
  contact?: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  email?: string;

  @IsString()
  @IsNotEmpty()
  /*@MinLength(8)
  @Matches(/((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/, {
    message: 'password too weak',
  })*/
  password?: string;

  
  // Agency fields
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsString()
  //@IsPhoneNumber()
  agencyContact?: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  agencyEmail?: string;

  @IsOptional()
  @IsString()
  agencyAddress?: string;

  @IsOptional()
  //@IsNumber()
  establismentDate?: number;

  @IsOptional()
  @IsEnum(AgencyType)
  agencyType?: AgencyType;
}

export class CreateAgencyAdhesionDto {
  @IsString()
  @IsNotEmpty() 
  agency: string;
}
