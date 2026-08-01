import { IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { ValidateAnswerDto } from './validate-answer.dto';

export class ResolveChallengeDto {
  @ApiProperty({
    description: 'Array de respuestas con questionId y optionId',
    type: [ValidateAnswerDto],
    example: [
      { questionId: 'd4e5f6a7-b8c9-0123-defa-456789012345', optionId: 'e5f6a7b8-c9d0-1234-efab-567890123456' },
      { questionId: 'f6a7b8c9-d0e1-2345-fabc-678901234567', optionId: 'a7b8c9d0-e1f2-3456-abcd-789012345678' },
    ],
  })
  @ValidateNested({ each: true })
  @Type(() => ValidateAnswerDto)
  answers: ValidateAnswerDto[];
}
