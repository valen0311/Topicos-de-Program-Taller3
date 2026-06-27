import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Interceptor transversal que registra en el log cada operación
 * GraphQL ejecutada (query o mutation), incluyendo su nombre y el
 * tiempo total de ejecución. Se aplica globalmente a través de
 * app.useGlobalInterceptors() en main.ts.
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('GraphQL');

  /**
   * Intercepta la ejecución de cada resolver, registrando el inicio
   * y el fin de la operación junto con su duración.
   * @param context Contexto de ejecución de Nest.
   * @param next Manejador que continúa con la ejecución real del resolver.
   * @returns El observable con el resultado de la operación, sin alterarlo.
   */
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const gqlContext = GqlExecutionContext.create(context);
    const info = gqlContext.getInfo();
    const nombreOperacion = info?.fieldName ?? 'operacion_desconocida';
    const tipoOperacion = info?.operation?.operation ?? 'desconocido';

    const inicio = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duracion = Date.now() - inicio;
        this.logger.log(`${tipoOperacion} ${nombreOperacion} - ${duracion}ms`);
      }),
    );
  }
}