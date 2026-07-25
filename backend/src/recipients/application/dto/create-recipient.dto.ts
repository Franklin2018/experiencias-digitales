import { IsString, IsOptional } from 'class-validator';

export class CreateRecipientDto {
  @IsString()
  name: string;
}
