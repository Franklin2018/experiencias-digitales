import { ApiProperty } from '@nestjs/swagger';

export class ShareMetadataDto {
  @ApiProperty()
  title: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  imageUrl: string;

  @ApiProperty()
  shareUrl: string;

  @ApiProperty()
  recipientName: string;
}
