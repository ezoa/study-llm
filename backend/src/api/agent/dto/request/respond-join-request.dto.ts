import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { JoinRequestStatus } from '../../model/join-request.model';

export class RespondJoinRequestDto {
  @IsEnum(JoinRequestStatus, { 
    message: 'Le statut doit être approved ou rejected' 
  })
  @IsNotEmpty()
  status: JoinRequestStatus.APPROVED | JoinRequestStatus.REJECTED;

  @IsOptional()
  @IsString()
  response_message?: string; // Message de réponse optionnel
}