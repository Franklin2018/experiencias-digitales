import { IsString, IsOptional } from 'class-validator';

export class CreateNotificationDto {
  @IsString()
  name: string;
}
