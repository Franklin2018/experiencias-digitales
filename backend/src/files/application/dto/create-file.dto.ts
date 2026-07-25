import { IsString, IsOptional } from 'class-validator';

export class CreateFileDto {
  @IsString()
  name: string;
}
