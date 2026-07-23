import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor.js';
import { GraphQLExceptionFilter } from './common/filters/graphql-exception.filter.js';

/**
 * Punto de entrada del servidor. Crea la aplicación Nest a partir de
 * `AppModule` y registra los componentes transversales (AOP) que se
 * aplican a toda la API GraphQL:
 * - `ValidationPipe` global: valida y transforma los inputs contra
 *   sus decoradores de `class-validator`, rechazando campos no
 *   declarados (`whitelist`/`forbidNonWhitelisted`).
 * - `LoggingInterceptor` global: loguea cada query/mutation ejecutada
 *   junto con su duración.
 * - `GraphQLExceptionFilter` global: traduce las excepciones HTTP
 *   lanzadas en los resolvers a errores GraphQL con código de extensión.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalInterceptors(new LoggingInterceptor());
  app.useGlobalFilters(new GraphQLExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap().catch((error: unknown) => {
  new Logger('Bootstrap').error('Error al iniciar el servidor', error);
  process.exitCode = 1;
});