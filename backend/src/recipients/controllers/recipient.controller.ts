import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RecipientService } from '../application/services/recipient.service';
import { CreateRecipientDto } from '../application/dto/create-recipient.dto';
import { UpdateRecipientDto } from '../application/dto/update-recipient.dto';
import { RecipientResponseDto } from '../application/dto/recipient-response.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';

@ApiTags('Recipients')
@Controller('recipients')
export class RecipientController {
  constructor(private readonly recipientService: RecipientService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo destinatario' })
  @ApiResponse({ status: 201, description: 'Destinatario creado exitosamente', type: RecipientResponseDto })
  async create(@Body() createRecipientDto: CreateRecipientDto): Promise<ResponseWrapperDto<RecipientResponseDto>> {
    const recipient = await this.recipientService.create(createRecipientDto);
    return ResponseWrapperDto.success(recipient, 'Destinatario creado exitosamente');
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los destinatarios' })
  @ApiResponse({ status: 200, description: 'Lista de destinatarios', type: [RecipientResponseDto] })
  async findAll(): Promise<ResponseWrapperDto<RecipientResponseDto[]>> {
    const recipients = await this.recipientService.findAll();
    return ResponseWrapperDto.success(recipients, 'Destinatarios obtenidos exitosamente');
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un destinatario por ID' })
  @ApiResponse({ status: 200, description: 'Destinatario encontrado', type: RecipientResponseDto })
  @ApiResponse({ status: 404, description: 'Destinatario no encontrado' })
  async findOne(@Param('id') id: string): Promise<ResponseWrapperDto<RecipientResponseDto>> {
    const recipient = await this.recipientService.findOne(id);
    return ResponseWrapperDto.success(recipient, 'Destinatario obtenido exitosamente');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente un destinatario' })
  @ApiResponse({ status: 200, description: 'Destinatario actualizado', type: RecipientResponseDto })
  async update(
    @Param('id') id: string,
    @Body() updateRecipientDto: UpdateRecipientDto,
  ): Promise<ResponseWrapperDto<RecipientResponseDto>> {
    const recipient = await this.recipientService.update(id, updateRecipientDto);
    return ResponseWrapperDto.success(recipient, 'Destinatario actualizado exitosamente');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un destinatario' })
  @ApiResponse({ status: 200, description: 'Destinatario actualizado', type: RecipientResponseDto })
  async partialUpdate(
    @Param('id') id: string,
    @Body() updateRecipientDto: UpdateRecipientDto,
  ): Promise<ResponseWrapperDto<RecipientResponseDto>> {
    const recipient = await this.recipientService.update(id, updateRecipientDto);
    return ResponseWrapperDto.success(recipient, 'Destinatario actualizado exitosamente');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un destinatario (soft delete)' })
  @ApiResponse({ status: 204, description: 'Destinatario eliminado' })
  async remove(@Param('id') id: string): Promise<void> {
    await this.recipientService.remove(id);
  }
}
