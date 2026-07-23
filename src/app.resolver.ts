import { Query, Resolver } from '@nestjs/graphql';

/**
 * Resolver temporal usado únicamente para verificar que el pipeline
 * de GraphQL (NestJS + Apollo + code-first) está correctamente configurado.
 * Será reemplazado por los resolvers reales del dominio (Tarea, Proyecto, Usuario).
 */
@Resolver()
export class AppResolver {
  /**
   * Query de prueba ("health check") para confirmar que el servidor
   * responde correctamente a través de GraphQL.
   * @returns Un mensaje fijo de confirmación.
   */
  @Query(() => String, { name: 'status' })
  getStatus(): string {
    return 'El servidor GraphQL está funcionando correctamente';
  }
}