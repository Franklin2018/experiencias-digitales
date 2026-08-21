import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ResponseWrapperDto } from '../../shared/dto/response-wrapper.dto';

/**
 * Filtro global de excepciones.
 * En producción: nunca expone stack traces ni mensajes internos crudos.
 * En desarrollo: incluye stack trace para debugging de excepciones no controladas.
 */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const isProduction = process.env.NODE_ENV === 'production';

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Error interno del servidor';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const responseObj = exceptionResponse as Record<string, unknown>;
        // Si el mensaje es array (validaciones), unirlo
        const rawMessage = responseObj.message;
        if (Array.isArray(rawMessage)) {
          message = rawMessage.join('; ');
        } else {
          message = (rawMessage as string) || message;
        }
      }
    } else if (exception instanceof Error) {
      this.logger.error(
        `Unhandled exception: ${exception.message}`,
        exception.stack,
        `${request.method} ${request.url}`,
      );
      // En producción, ocultar el mensaje crudo de errores no controlados
      if (!isProduction) {
        message = exception.message;
      }
    }

    const errorResponse = ResponseWrapperDto.error(message);

    // En desarrollo, adjuntar stack trace solo para errores no controlados (no HttpException)
    if (!isProduction && exception instanceof Error && !(exception instanceof HttpException)) {
      (errorResponse as any).stack = exception.stack;
    }

    response.status(status).json(errorResponse);
  }
}
