import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import { GraphQLError } from 'graphql';

/**
 * Filtro transversal que captura cualquier HttpException lanzada
 * dentro de los resolvers (NotFoundException, BadRequestException, etc.)
 * y la traduce a un GraphQLError con un código de extensión preciso,
 * en lugar de dejar que Apollo la reporte genéricamente como
 * INTERNAL_SERVER_ERROR. También registra el error en el log.
 */
@Catch(HttpException)
export class GraphQLExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger('ExceptionFilter');

  /**
   * Mapea cada excepción HTTP capturada a un GraphQLError con el
   * código de extensión correspondiente a su status HTTP.
   * @param exception La excepción HTTP capturada.
   * @param host Contexto de argumentos de Nest (no se usa directamente
   * en GraphQL, pero es requerido por la interfaz ExceptionFilter).
   * @returns Un GraphQLError formateado con el código adecuado.
   */
  catch(exception: HttpException, host: ArgumentsHost): GraphQLError {
    const status = exception.getStatus();
    const mensaje = exception.message;
    const codigo = this.mapearCodigoDeEstado(status);

    this.logger.error(`[${codigo}] ${mensaje}`);

    return new GraphQLError(mensaje, {
      extensions: {
        code: codigo,
        status,
      },
    });
  }

  /**
   * Traduce un código de estado HTTP al código de extensión GraphQL
   * convencional correspondiente.
   * @param status Código de estado HTTP de la excepción.
   * @returns El código de extensión GraphQL equivalente.
   */
  private mapearCodigoDeEstado(status: number): string {
    const mapa: Record<number, string> = {
      400: 'BAD_REQUEST',
      404: 'NOT_FOUND',
      409: 'CONFLICT',
      401: 'UNAUTHENTICATED',
      403: 'FORBIDDEN',
    };

    return mapa[status] ?? 'INTERNAL_SERVER_ERROR';
  }
}