import { ApiProperty } from '@nestjs/swagger';

export class QrCodeResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  experienceId: string;

  @ApiProperty({ example: 'https://res.cloudinary.com/.../qr-code.png' })
  imageUrl: string;

  @ApiProperty({ example: 'experiencias_digitales/qr-1234567890' })
  publicId: string;

  @ApiProperty({ example: '2026-08-08T12:00:00.000Z' })
  createdAt: Date;
}
