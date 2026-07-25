import { IsString, IsOptional } from 'class-validator';

export class CreateSenderDto {
  @IsString()
  name: string;
}
