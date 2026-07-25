import { IsString, IsOptional } from 'class-validator';

export class CreateChallengeDto {
  @IsString()
  name: string;
}
