/* export class ResponseWrapperDto<T> {
  success: boolean;
  data: T;
  message: string;
  timestamp: string;

  constructor(data: T, message = 'Operación exitosa', success = true) {
    this.success = success;
    this.data = data;
    this.message = message;
    this.timestamp = new Date().toISOString();
  }

  static success<T>(data: T, message?: string): ResponseWrapperDto<T> {
    return new ResponseWrapperDto(data, message);
  }

  static error<T>(message: string, data?: T): ResponseWrapperDto<T> {
    return new ResponseWrapperDto(data || null as T, message, false);
  }
}
 */
import { ApiProperty } from '@nestjs/swagger';

export class ResponseWrapperDto<T> {
  @ApiProperty({ example: true, description: 'Indica si la operación fue exitosa' })
  success: boolean;

  @ApiProperty({ description: 'Datos de la respuesta' })
  data: T;

  @ApiProperty({ example: 'Operación exitosa', description: 'Mensaje descriptivo del resultado' })
  message: string;

  @ApiProperty({ example: '2026-07-31T22:00:00.000Z', description: 'Fecha y hora de la respuesta en formato ISO' })
  timestamp: string;

  constructor(data: T, message = 'Operación exitosa', success = true) {
    this.success = success;
    this.data = data;
    this.message = message;
    this.timestamp = new Date().toISOString();
  }

  static success<T>(data: T, message?: string): ResponseWrapperDto<T> {
    return new ResponseWrapperDto(data, message);
  }

  static error<T>(message: string, data?: T): ResponseWrapperDto<T> {
    return new ResponseWrapperDto(data || null as T, message, false);
  }
}
