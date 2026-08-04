import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PublicAccessService } from '../application/services/public-access.service';
import { ResolveChallengeDto } from '../application/dto/resolve-challenge.dto';
//import { ResolveChallengeDto } from '../dto/resolve-challenge.dto';

@ApiTags('Public Access')
@Controller('public')
export class PublicAccessController {
  constructor(private readonly publicAccessService: PublicAccessService) {}

  @Get('experiences/:slug')
  @ApiOperation({ summary: 'Obtener experiencia pública por slug' })
  @ApiResponse({ status: 200, description: 'Experiencia pública' })
  async getExperience(@Param('slug') slug: string) {
    const experience = await this.publicAccessService.getPublicExperience(slug);
    return { success: true, data: experience };
  }

  @Post('tasks/:id/accept')
  @ApiOperation({ summary: 'Aceptar un reto desde vista pública' })
  async acceptTask(@Param('id') id: string) {
    const task = await this.publicAccessService.acceptTask(id);
    return { success: true, data: task };
  }

  @Post('challenges/:id/resolve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Resolver un desafío desde vista pública' })
  async resolveChallenge(
    @Param('id') id: string,
    @Body() dto: ResolveChallengeDto,
  ) {
    const result = await this.publicAccessService.resolveChallenge(id, dto);
    return { success: true, data: result };
  }

  @Post('experiences/:slug/complete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Marcar experiencia como completada' })
  async completeExperience(@Param('slug') slug: string) {
    await this.publicAccessService.completeExperience(slug);
    return { success: true, message: 'Experiencia completada' };
  }
}
