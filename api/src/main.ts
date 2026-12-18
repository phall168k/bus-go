import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { setupSwagger } from './swagger';
import { HttpResponseInterceptor } from './common/http/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );
  app.enableCors();
  app.enableCors({
    type: VersioningType.URI,
  });
  app.setGlobalPrefix(process.env.API_PREFIX ?? 'api');
  app.useGlobalInterceptors(new HttpResponseInterceptor());
  setupSwagger(app);
  await app.listen(
    process.env.API_PORT ?? 8000,
    '0.0.0.0',
  );
}
bootstrap();
