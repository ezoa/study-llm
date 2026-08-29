import { IsString, IsNotEmpty } from 'class-validator';

export class RequestJoinAgencyDto {
  @IsString()
  @IsNotEmpty()
  readonly agencyId: string;
} 