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
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ChallengeService } from '../application/services/challenge.service';
import { CreateChallengeDto } from '../application/dto/create-challenge.dto';
import { UpdateChallengeDto } from '../application/dto/update-challenge.dto';
import { CreateQuestionDto } from '../application/dto/create-question.dto';
import { UpdateQuestionDto } from '../application/dto/update-question.dto';
import { ReorderQuestionDto } from '../application/dto/reorder-question.dto';
import { CreateAnswerOptionDto } from '../application/dto/create-answer-option.dto';
import { UpdateAnswerOptionDto } from '../application/dto/update-answer-option.dto';
import { ReorderAnswerOptionDto } from '../application/dto/reorder-answer-option.dto';
import { ValidateAnswerDto } from '../application/dto/validate-answer.dto';
import { ResolveChallengeDto } from '../application/dto/resolve-challenge.dto';
import { ChallengeResponseDto } from '../application/dto/challenge-response.dto';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';

@ApiTags('Challenges')
@Controller('challenges')
export class ChallengeController {
  constructor(private readonly challengeService: ChallengeService) {}

  // ==========================================================
  // CHALLENGE ENDPOINTS (estáticos primero)
  // ==========================================================

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo desafío para un contenido' })
  @ApiResponse({ status: 201, description: 'Desafío creado exitosamente', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Contenido no encontrado' })
  @ApiResponse({ status: 409, description: 'El contenido ya tiene un desafío asociado' })
  async createChallenge(@Body() dto: CreateChallengeDto) {
    const data = await this.challengeService.create(dto);
    return ResponseWrapperDto.success(data, 'Desafío creado exitosamente');
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todos los desafíos o filtrar por contentId' })
  @ApiQuery({ name: 'contentId', required: false, description: 'Filtrar desafíos por ID de contenido' })
  @ApiResponse({ status: 200, description: 'Lista de desafíos', type: [ChallengeResponseDto] })
  async findAllChallenges(@Query('contentId') contentId?: string) {
    if (contentId) {
      const data = await this.challengeService.findByContentId(contentId);
      return ResponseWrapperDto.success(data, 'Desafío consultado exitosamente');
    }
    const data = await this.challengeService.findAll();
    return ResponseWrapperDto.success(data, 'Desafíos listados exitosamente');
  }

  // ==========================================================
  // QUESTION ENDPOINTS (sub-recurso, antes de :id)
  // ==========================================================

  @Post('questions')
  @ApiOperation({ summary: 'Crear una nueva pregunta para un desafío' })
  @ApiResponse({ status: 201, description: 'Pregunta creada exitosamente', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafío no encontrado' })
  async createQuestion(@Body() dto: CreateQuestionDto) {
    const data = await this.challengeService.createQuestion(dto);
    return ResponseWrapperDto.success(data, 'Pregunta creada exitosamente');
  }

  @Get('questions')
  @ApiOperation({ summary: 'Obtener todas las preguntas o filtrar por challengeId' })
  @ApiQuery({ name: 'challengeId', required: false, description: 'Filtrar preguntas por ID de desafío' })
  @ApiResponse({ status: 200, description: 'Lista de preguntas', type: [ChallengeResponseDto] })
  async findAllQuestions(@Query('challengeId') challengeId?: string) {
    const data = await this.challengeService.findAllQuestions(challengeId);
    return ResponseWrapperDto.success(data, 'Preguntas listadas exitosamente');
  }

  @Get('questions/:id')
  @ApiOperation({ summary: 'Obtener una pregunta por ID con sus opciones' })
  @ApiResponse({ status: 200, description: 'Pregunta encontrada', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Pregunta no encontrada' })
  async findOneQuestion(@Param('id') id: string) {
    const data = await this.challengeService.findOneQuestion(id);
    return ResponseWrapperDto.success(data, 'Pregunta obtenida exitosamente');
  }

  @Put('questions/:id')
  @ApiOperation({ summary: 'Actualizar completamente una pregunta' })
  @ApiResponse({ status: 200, description: 'Pregunta actualizada', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Pregunta no encontrada' })
  async updateQuestion(@Param('id') id: string, @Body() dto: UpdateQuestionDto) {
    const data = await this.challengeService.updateQuestion(id, dto);
    return ResponseWrapperDto.success(data, 'Pregunta actualizada exitosamente');
  }

  @Patch('questions/:id')
  @ApiOperation({ summary: 'Actualizar parcialmente una pregunta' })
  @ApiResponse({ status: 200, description: 'Pregunta actualizada', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Pregunta no encontrada' })
  async partialUpdateQuestion(@Param('id') id: string, @Body() dto: UpdateQuestionDto) {
    const data = await this.challengeService.updateQuestion(id, dto);
    return ResponseWrapperDto.success(data, 'Pregunta actualizada exitosamente');
  }

  @Delete('questions/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una pregunta con sus opciones (soft delete)' })
  @ApiResponse({ status: 204, description: 'Pregunta eliminada' })
  @ApiResponse({ status: 404, description: 'Pregunta no encontrada' })
  async removeQuestion(@Param('id') id: string): Promise<void> {
    await this.challengeService.removeQuestion(id);
  }

  @Patch('questions/reorder')
  @ApiOperation({ summary: 'Reordenar las preguntas de un desafío' })
  @ApiResponse({ status: 200, description: 'Preguntas reordenadas exitosamente' })
  async reorderQuestions(@Body() dto: ReorderQuestionDto) {
    await this.challengeService.reorderQuestions(dto.items);
    return ResponseWrapperDto.success(null, 'Preguntas reordenadas exitosamente');
  }

  // ==========================================================
  // ANSWER OPTION ENDPOINTS (sub-recurso, antes de :id)
  // ==========================================================

  @Post('answer-options')
  @ApiOperation({ summary: 'Crear una nueva opción de respuesta para una pregunta' })
  @ApiResponse({ status: 201, description: 'Opción creada exitosamente', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Pregunta no encontrada' })
  @ApiResponse({ status: 400, description: 'Límite de opciones excedido o ya existe una opción correcta' })
  async createAnswerOption(@Body() dto: CreateAnswerOptionDto) {
    const data = await this.challengeService.createAnswerOption(dto);
    return ResponseWrapperDto.success(data, 'Opción de respuesta creada exitosamente');
  }

  @Get('answer-options')
  @ApiOperation({ summary: 'Obtener todas las opciones de respuesta o filtrar por questionId' })
  @ApiQuery({ name: 'questionId', required: false, description: 'Filtrar opciones por ID de pregunta' })
  @ApiResponse({ status: 200, description: 'Lista de opciones de respuesta', type: [ChallengeResponseDto] })
  async findAllAnswerOptions(@Query('questionId') questionId?: string) {
    const data = await this.challengeService.findAllAnswerOptions(questionId);
    return ResponseWrapperDto.success(data, 'Opciones de respuesta listadas exitosamente');
  }

  @Get('answer-options/:id')
  @ApiOperation({ summary: 'Obtener una opción de respuesta por ID' })
  @ApiResponse({ status: 200, description: 'Opción encontrada', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Opción no encontrada' })
  async findOneAnswerOption(@Param('id') id: string) {
    const data = await this.challengeService.findOneAnswerOption(id);
    return ResponseWrapperDto.success(data, 'Opción de respuesta obtenida exitosamente');
  }

  @Put('answer-options/:id')
  @ApiOperation({ summary: 'Actualizar completamente una opción de respuesta' })
  @ApiResponse({ status: 200, description: 'Opción actualizada', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Opción no encontrada' })
  @ApiResponse({ status: 400, description: 'Ya existe una opción correcta para esta pregunta' })
  async updateAnswerOption(@Param('id') id: string, @Body() dto: UpdateAnswerOptionDto) {
    const data = await this.challengeService.updateAnswerOption(id, dto);
    return ResponseWrapperDto.success(data, 'Opción de respuesta actualizada exitosamente');
  }

  @Patch('answer-options/:id')
  @ApiOperation({ summary: 'Actualizar parcialmente una opción de respuesta' })
  @ApiResponse({ status: 200, description: 'Opción actualizada', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Opción no encontrada' })
  @ApiResponse({ status: 400, description: 'Ya existe una opción correcta para esta pregunta' })
  async partialUpdateAnswerOption(@Param('id') id: string, @Body() dto: UpdateAnswerOptionDto) {
    const data = await this.challengeService.updateAnswerOption(id, dto);
    return ResponseWrapperDto.success(data, 'Opción de respuesta actualizada exitosamente');
  }

  @Delete('answer-options/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una opción de respuesta (soft delete)' })
  @ApiResponse({ status: 204, description: 'Opción eliminada' })
  @ApiResponse({ status: 404, description: 'Opción no encontrada' })
  async removeAnswerOption(@Param('id') id: string): Promise<void> {
    await this.challengeService.removeAnswerOption(id);
  }

  @Patch('answer-options/reorder')
  @ApiOperation({ summary: 'Reordenar las opciones de respuesta de una pregunta' })
  @ApiResponse({ status: 200, description: 'Opciones reordenadas exitosamente' })
  async reorderAnswerOptions(@Body() dto: ReorderAnswerOptionDto) {
    await this.challengeService.reorderAnswerOptions(dto.items);
    return ResponseWrapperDto.success(null, 'Opciones de respuesta reordenadas exitosamente');
  }

  // ==========================================================
  // BUSINESS ENDPOINTS (antes de :id)
  // ==========================================================

  @Post(':id/validate-answer')
  @ApiOperation({ summary: 'Validar una respuesta individual de una pregunta' })
  @ApiResponse({ status: 200, description: 'Respuesta validada', schema: { example: { isCorrect: true } } })
  @ApiResponse({ status: 404, description: 'Desafío, pregunta u opción no encontrada' })
  async validateAnswer(
    @Param('id') challengeId: string,
    @Body() dto: ValidateAnswerDto,
  ) {
    const data = await this.challengeService.validateAnswer(challengeId, dto);
    return ResponseWrapperDto.success(data, 'Respuesta validada exitosamente');
  }

  @Post(':id/resolve')
  @ApiOperation({ summary: 'Resolver un desafío completo con todas las respuestas' })
  @ApiResponse({
    status: 200,
    description: 'Resultado de la resolución del desafío',
    schema: {
      example: {
        isCompleted: true,
        correctCount: 3,
        totalQuestions: 3,
      },
    },
  })
  @ApiResponse({ status: 400, description: 'El desafío no tiene preguntas configuradas o tiene errores de validación' })
  @ApiResponse({ status: 404, description: 'Desafío no encontrado' })
  async resolveChallenge(
    @Param('id') challengeId: string,
    @Body() dto: ResolveChallengeDto,
  ) {
    const data = await this.challengeService.resolve(challengeId, dto);
    return ResponseWrapperDto.success(data, 'Desafío resuelto exitosamente');
  }

  // ==========================================================
  // CHALLENGE ENDPOINTS CON PARÁMETRO (:id) AL FINAL
  // ==========================================================

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un desafío por ID con sus preguntas y opciones' })
  @ApiResponse({ status: 200, description: 'Desafío encontrado', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafío no encontrado' })
  async findOneChallenge(@Param('id') id: string) {
    const data = await this.challengeService.findOne(id);
    return ResponseWrapperDto.success(data, 'Desafío obtenido exitosamente');
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar completamente un desafío' })
  @ApiResponse({ status: 200, description: 'Desafío actualizado', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafío no encontrado' })
  async updateChallenge(@Param('id') id: string, @Body() dto: UpdateChallengeDto) {
    const data = await this.challengeService.update(id, dto);
    return ResponseWrapperDto.success(data, 'Desafío actualizado exitosamente');
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente un desafío' })
  @ApiResponse({ status: 200, description: 'Desafío actualizado', type: ChallengeResponseDto })
  @ApiResponse({ status: 404, description: 'Desafío no encontrado' })
  async partialUpdateChallenge(@Param('id') id: string, @Body() dto: UpdateChallengeDto) {
    const data = await this.challengeService.update(id, dto);
    return ResponseWrapperDto.success(data, 'Desafío actualizado exitosamente');
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar un desafío con sus preguntas y opciones (soft delete)' })
  @ApiResponse({ status: 204, description: 'Desafío eliminado' })
  @ApiResponse({ status: 404, description: 'Desafío no encontrado' })
  async removeChallenge(@Param('id') id: string): Promise<void> {
    await this.challengeService.remove(id);
  }
}
