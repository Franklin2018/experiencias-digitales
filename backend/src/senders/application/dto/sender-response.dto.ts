import { ApiProperty } from '@nestjs/swagger';
import { SenderRole, SenderStatus } from '../../domain/entities/sender.entity';

export class SenderResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiProperty({ nullable: true })
  phone: string | null;

  @ApiProperty({ nullable: true })
  whatsappNumber: string | null;

  @ApiProperty({ enum: SenderRole })
  role: SenderRole;

  @ApiProperty({ enum: SenderStatus })
  status: SenderStatus;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
