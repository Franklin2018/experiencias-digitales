import { IsString, IsOptional } from 'class-validator';

export class CreateExperienceDto {
  @IsString()
  name: string;
}
