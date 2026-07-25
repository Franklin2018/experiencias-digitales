import { IsString, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  name: string;
}
