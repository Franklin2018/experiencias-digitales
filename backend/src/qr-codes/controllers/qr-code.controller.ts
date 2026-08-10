import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { QrCodeService } from '../application/services/qr-code.service';
import { QrCodeResponseDto } from '../application/dto/qr-code-response.dto';

@ApiTags('QR Codes')
@Controller('experiences')
export class QrCodeController {
  constructor(private readonly qrCodeService: QrCodeService) {}

  @Post(':id/qr')
  @ApiOperation({ summary: 'Generar código QR para una experiencia' })
  @ApiResponse({ status: 201, description: 'QR generado exitosamente', type: QrCodeResponseDto })
  @ApiResponse({ status: 404, description: 'Experiencia no encontrada' })
  @ApiResponse({ status: 409, description: 'La experiencia ya tiene un QR generado' })
  async generate(@Param('id') id: string) {
    const qrCode = await this.qrCodeService.generate(id);
    return { success: true, data: qrCode };
  }

  @Get(':id/qr')
  @ApiOperation({ summary: 'Obtener código QR de una experiencia' })
  @ApiResponse({ status: 200, description: 'QR encontrado', type: QrCodeResponseDto })
  @ApiResponse({ status: 404, description: 'QR no encontrado' })
  async findByExperience(@Param('id') id: string) {
    const qrCode = await this.qrCodeService.findByExperience(id);
    if (!qrCode) {
      return { success: true, data: null };
    }
    return { success: true, data: qrCode };
  }
}

@ApiTags('QR Codes')
@Controller('qr-codes')
export class QrCodeAdminController {
  constructor(private readonly qrCodeService: QrCodeService) {}

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar código QR (soft delete)' })
  @ApiResponse({ status: 204, description: 'QR eliminado' })
  async remove(@Param('id') id: string) {
    await this.qrCodeService.remove(id);
  }
}
