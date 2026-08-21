import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SenderAdminService, SenderListFilters } from '../application/services/sender-admin.service';
import { SenderResponseDto } from '../application/dto/sender-response.dto';
import { Roles } from '../../auth/decorators/roles.decorator';
import { SenderRole } from '../domain/entities/sender.entity';

@ApiTags('Admin — Users')
@ApiBearerAuth()
@Roles(SenderRole.ADMIN)
@Controller('admin/senders')
export class SenderAdminController {
  constructor(private readonly senderAdminService: SenderAdminService) {}

  @Get()
  @ApiOperation({ summary: 'Listar senders (paginado + búsqueda)' })
  @ApiResponse({ status: 200, description: 'Lista de senders' })
  async findAll(
    @Query('search') search?: string,
    @Query('status') status?: string,
    @Query('role') role?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    const filters: SenderListFilters = {
      search,
      page: page ? parseInt(page, 10) : 1,
      limit: limit ? parseInt(limit, 10) : 20,
    };

    if (status && ['pending', 'active', 'blocked'].includes(status)) {
      filters.status = status as any;
    }

    if (role && ['sender', 'admin'].includes(role)) {
      filters.role = role as any;
    }

    return this.senderAdminService.findAll(filters);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un sender por ID' })
  @ApiResponse({ status: 200, type: SenderResponseDto })
  @ApiResponse({ status: 404, description: 'Sender no encontrado' })
  async findOne(@Param('id') id: string) {
    return this.senderAdminService.findOne(id);
  }

  @Patch(':id/activate')
  @ApiOperation({ summary: 'Activar un sender (PENDING/BLOCKED → ACTIVE)' })
  @ApiResponse({ status: 200, type: SenderResponseDto })
  async activate(@Param('id') id: string) {
    return this.senderAdminService.activate(id);
  }

  @Patch(':id/block')
  @ApiOperation({ summary: 'Bloquear un sender (ACTIVE → BLOCKED)' })
  @ApiResponse({ status: 200, type: SenderResponseDto })
  async block(@Param('id') id: string) {
    return this.senderAdminService.block(id);
  }

  @Patch(':id/role')
  @ApiOperation({ summary: 'Cambiar rol de un sender (SENDER ↔ ADMIN)' })
  @ApiResponse({ status: 200, type: SenderResponseDto })
  async changeRole(
    @Param('id') id: string,
    @Body('role') role: SenderRole,
  ) {
    return this.senderAdminService.changeRole(id, role);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un sender (soft delete)' })
  async remove(@Param('id') id: string) {
    await this.senderAdminService.remove(id);
  }
}
