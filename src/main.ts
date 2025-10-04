import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResilienceInterceptor } from './Infrastructure/resilienceInterceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new ResilienceInterceptor(new Reflector()));
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
