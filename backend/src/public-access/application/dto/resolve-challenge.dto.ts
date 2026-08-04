import { IsArray, ValidateNested, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class ChallengeAnswerDto {
  @ApiProperty()
  @IsUUID()
  questionId: string;

  @ApiProperty()
  @IsUUID()
  optionId: string;
}

export class ResolveChallengeDto {
  @ApiProperty({ type: [ChallengeAnswerDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChallengeAnswerDto)
  answers: ChallengeAnswerDto[];
}
