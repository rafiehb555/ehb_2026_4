import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/** Vol 5 §1: all engine APIs under /api/v1. Port 5100 (Vol 6 §1). */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api/v1');
  const port = Number(process.env.PORT) || 5100;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`[EHB Core API] listening on http://localhost:${port}/api/v1`);
}
void bootstrap();
