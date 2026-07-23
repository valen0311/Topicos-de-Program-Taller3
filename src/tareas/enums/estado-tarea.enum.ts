import { registerEnumType } from '@nestjs/graphql';

/**
 * Representa el estado actual de una tarea dentro del flujo de trabajo
 * de un proyecto de desarrollo de software.
 */
export enum EstadoTarea {
  BACKLOG = 'BACKLOG',
  POR_HACER = 'POR_HACER',
  EN_PROGRESO = 'EN_PROGRESO',
  COMPLETADA = 'COMPLETADA',
}

registerEnumType(EstadoTarea, {
  name: 'EstadoTarea',
  description: 'Estados posibles del ciclo de vida de una tarea.',
});
