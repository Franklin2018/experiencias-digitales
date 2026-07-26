import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileController } from './controllers/file.controller';
import { FileService } from './application/services/file.service';
import { CloudinaryService } from './infrastructure/services/cloudinary.service';
import { File } from './domain/entities/file.entity';

@Module({
  imports: [TypeOrmModule.forFeature([File])],
  controllers: [FileController],
  providers: [FileService, CloudinaryService],
  exports: [CloudinaryService, FileService],
})
export class FilesModule {}

