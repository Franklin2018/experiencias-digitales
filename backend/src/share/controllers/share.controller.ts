import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Res,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Response } from 'express';
import { Public } from '../../auth/decorators/public.decorator';
import { ShareService } from '../application/services/share.service';
import { ShareMetadataDto } from '../application/dto/share-metadata.dto';
import { SelectContentsDto } from '../application/dto/select-contents.dto';
import { SharedPublicationResponseDto } from '../application/dto/shared-publication-response.dto';

@ApiTags('Share')
@Controller('share')
export class ShareController {
  constructor(private readonly shareService: ShareService) {}

  @Public()
  @Get(':shareSlug')
  @ApiOperation({ summary: 'Página de compartir publicación (HTML con OG tags)' })
  async getSharePage(@Param('shareSlug') shareSlug: string, @Res() res: Response) {
    const html = await this.shareService.getShareHtml(shareSlug);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  }
}

@ApiTags('Share')
@Controller('shares')
export class ShareApiController {
  constructor(private readonly shareService: ShareService) {}

  @Post('experiences/:experienceId')
  @ApiOperation({ summary: 'Crear o actualizar publicación compartida de una experiencia' })
  @ApiResponse({ status: 201, type: SharedPublicationResponseDto })
  async createOrUpdate(
    @Param('experienceId') experienceId: string,
    @Body() dto: SelectContentsDto,
  ) {
    const publication = await this.shareService.createOrUpdateSharedPublication(experienceId, dto);
    return { success: true, data: publication };
  }

  @Public()
  @Get(':shareSlug/metadata')
  @ApiOperation({ summary: 'Obtener metadatos para compartir publicación' })
  @ApiResponse({ status: 200, type: ShareMetadataDto })
  async getMetadata(@Param('shareSlug') shareSlug: string) {
    const metadata = await this.shareService.getMetadata(shareSlug);
    return { success: true, data: metadata };
  }
}
