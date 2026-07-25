import { IsString, IsOptional } from 'class-validator';

export class CreateMessageDto {
  @IsString()
  name: string;
}
