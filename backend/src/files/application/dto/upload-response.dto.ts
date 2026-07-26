import { ApiProperty } from '@nestjs/swagger';

export class UploadResponseDto {
  @ApiProperty({ example: 'https://res.cloudinary.com/.../image.jpg' })
  url: string;

  @ApiProperty({ example: 'experiencias_digitales/1234567890-mi-imagen' })
  publicId: string;

  @ApiProperty({ example: 'image/jpeg' })
  format: string;

  @ApiProperty({ example: 1024 })
  bytes: number;

  @ApiProperty({ example: 'mi-imagen.jpg' })
  originalName: string;
}
