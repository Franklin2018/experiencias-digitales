import {
  Controller,
  Get,
  Param,
  Res,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';
import { ShareService } from '../application/services/share.service';
import { ShareMetadataDto } from '../application/dto/share-metadata.dto';

@ApiTags('Share')
@Controller('share')
export class ShareController {
  constructor(private readonly shareService: ShareService) {}

  @Get(':slug')
  @ApiOperation({ summary: 'Página de compartir experiencia (HTML con OG tags)' })
  async getSharePage(@Param('slug') slug: string, @Res() res: Response) {
    const html = await this.shareService.getShareHtml(slug);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  }
}

@ApiTags('Share')
@Controller('share')
export class ShareApiController {
  constructor(private readonly shareService: ShareService) {}

  @Get(':slug/metadata')
  @ApiOperation({ summary: 'Obtener metadatos para compartir experiencia' })
  @ApiResponse({ status: 200, type: ShareMetadataDto })
  async getMetadata(@Param('slug') slug: string) {
    const metadata = await this.shareService.getMetadata(slug);
    return { success: true, data: metadata };
  }
}
