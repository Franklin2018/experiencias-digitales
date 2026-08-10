import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QrCode } from './domain/entities/qr-code.entity';
import { Experience } from '../experiences/domain/entities/experience.entity';
import { QrCodeService } from './application/services/qr-code.service';
import { QrCodeController, QrCodeAdminController } from './controllers/qr-code.controller';
import { CloudinaryService } from '../files/infrastructure/services/cloudinary.service';

@Module({
  imports: [TypeOrmModule.forFeature([QrCode, Experience])],
  controllers: [QrCodeController, QrCodeAdminController],
  providers: [QrCodeService, CloudinaryService],
  exports: [QrCodeService],
})
export class QrCodesModule {}
