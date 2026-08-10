import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Experience } from '../experiences/domain/entities/experience.entity';
import { ShareService } from './application/services/share.service';
import { ShareController, ShareApiController } from './controllers/share.controller';
import { CloudinaryService } from '../files/infrastructure/services/cloudinary.service';

@Module({
  imports: [TypeOrmModule.forFeature([Experience])],
  controllers: [ShareController, ShareApiController],
  providers: [ShareService, CloudinaryService],
  exports: [ShareService],
})
export class ShareModule {}
