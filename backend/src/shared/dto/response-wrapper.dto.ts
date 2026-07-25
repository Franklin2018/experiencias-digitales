export class ResponseWrapperDto<T> {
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
