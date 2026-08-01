import { IsString, IsOptional, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { ChallengeType } from '../../domain/entities/challenge.entity';

export class UpdateChallengeDto {
  @ApiPropertyOptional({ enum: ChallengeType, example: ChallengeType.CONDITION, description: 'Tipo de desafío' })
  @IsOptional()
  @IsEnum(ChallengeType)
  type?: ChallengeType;

  @ApiPropertyOptional({ example: 'Nueva descripción del desafío', description: 'Descripción del desafío' })
  @IsOptional()
  @IsString()
  description?: string;
}
