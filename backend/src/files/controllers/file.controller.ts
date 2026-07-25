import { Controller } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { FileService } from '../application/services/file.service';

@ApiTags('Files')
@Controller('files')
export class FileController {
  constructor(private readonly fileService: FileService) {}
}
