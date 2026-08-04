import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TaskService } from '../application/services/task.service';
import { CreateTaskDto } from '../application/dto/create-task.dto';
import { UpdateTaskDto } from '../application/dto/update-task.dto';
import { TaskResponseDto } from '../application/dto/task-response.dto';

@ApiTags('Tasks')
@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo reto' })
  @ApiResponse({ status: 201, type: TaskResponseDto })
  async create(@Body() dto: CreateTaskDto) {
    const task = await this.taskService.create(dto);
    return { success: true, data: task };
  }

  @Get()
  @ApiOperation({ summary: 'Listar retos' })
  async findAll(@Query('contentId') contentId?: string) {
    const tasks = await this.taskService.findAll(contentId);
    return { success: true, data: tasks };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un reto por ID' })
  async findOne(@Param('id') id: string) {
    const task = await this.taskService.findOne(id);
    return { success: true, data: task };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente un reto' })
  async update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    const task = await this.taskService.update(id, dto);
    return { success: true, data: task };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un reto' })
  async partialUpdate(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    const task = await this.taskService.update(id, dto);
    return { success: true, data: task };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un reto (soft delete)' })
  async remove(@Param('id') id: string) {
    await this.taskService.remove(id);
  }

  @Post(':id/accept')
  @ApiOperation({ summary: 'Aceptar un reto' })
  @ApiResponse({ status: 200, type: TaskResponseDto })
  async accept(@Param('id') id: string) {
    const task = await this.taskService.accept(id);
    return { success: true, data: task };
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancelar un reto' })
  @ApiResponse({ status: 200, type: TaskResponseDto })
  async cancel(@Param('id') id: string) {
    const task = await this.taskService.cancel(id);
    return { success: true, data: task };
  }
}
