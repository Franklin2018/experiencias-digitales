import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './core/filters/global-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Filtro global de excepciones (seguridad: no filtrar stack traces ni internals en producción)
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Cookie parser (necesario para leer cookies httpOnly)
  app.use(cookieParser());

  // Seguridad
  app.use(helmet());
  app.use(compression());

  // CORS - origen explícito, nunca '*'
  const corsOrigin = configService.get<string>('FRONTEND_URL');
  const allowedOrigin = corsOrigin || (process.env.NODE_ENV === 'development' ? 'http://localhost:4200' : undefined);

  if (!allowedOrigin) {
    throw new Error('FRONTEND_URL must be defined in production');
  }

  app.enableCors({
    origin: allowedOrigin,
    credentials: true,
  });

  // Versionado de API
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Prefijo global
  const apiPrefix = configService.get('API_PREFIX') || 'api';
  app.setGlobalPrefix(apiPrefix, {
    exclude: [
      { path: 'share/(.*)', method: 0 }, // GET
    ],
  });

  // Validación global
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Experiencias Digitales API')
    .setDescription('API REST para la plataforma de experiencias digitales personalizadas')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(apiPrefix + '/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
    customSiteTitle: 'Experiencias Digitales API Docs',
  });

  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);

  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api/docs`);
}

bootstrap();
