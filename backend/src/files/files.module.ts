import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileController } from './controllers/file.controller';
import { FileService } from './application/services/file.service';
import { CloudinaryService } from './infrastructure/services/cloudinary.service';
import { File } from './domain/entities/file.entity';
import { Content } from '../contents/domain/entities/content.entity';
import { Experience } from '../experiences/domain/entities/experience.entity';
@Module({
  imports: [TypeOrmModule.forFeature([File, Content, Experience])],
  controllers: [FileController],
  providers: [FileService, CloudinaryService],
  exports: [CloudinaryService, FileService],
})
export class FilesModule {}

