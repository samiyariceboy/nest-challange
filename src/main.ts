import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResilienceInterceptor } from './Infrastructure/resilienceInterceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Mahdad API')
    .setDescription('Mahdad API documentation Challages')
    .setVersion('1.0')
    .addTag('Saga, Resilient, Event Driven, Orchestrator, ... Challanges')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  // Interceptor
  app.useGlobalInterceptors(new ResilienceInterceptor(new Reflector()));
  // validation
  app.useGlobalPipes(new ValidationPipe({ transform: true }));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
}

bootstrap();
