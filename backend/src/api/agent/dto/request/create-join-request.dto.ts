import { IsMongoId, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateJoinRequestDto {
  @IsMongoId({ message: 'ID d\'agence invalide' })
  @IsNotEmpty()
  agency: string;

  @IsOptional()
  @IsString()
  message?: string; // Message optionnel de l'agent
}
