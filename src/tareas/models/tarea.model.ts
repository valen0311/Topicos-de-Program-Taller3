import { Field, ID, ObjectType } from '@nestjs/graphql';
import { EstadoTarea } from '../enums/estado-tarea.enum.js';

/**
 * Representa una tarea dentro de un proyecto de desarrollo de software.
 * Contiene la información mínima requerida: identificación, estado,
 * etiquetas, fecha de creación y las referencias al usuario asignado
 * y al proyecto al que pertenece.
 */
@ObjectType()
export class Tarea {
  /** Identificador único de la tarea. */
  @Field(() => ID)
  id!: string;

  /** Título descriptivo y breve de la tarea. */
  @Field()
  titulo!: string;

  /** Descripción detallada del trabajo a realizar. */
  @Field()
  descripcion!: string;

  /** Estado actual dentro del flujo de trabajo. */
  @Field(() => EstadoTarea)
  estado!: EstadoTarea;

  /** Conjunto de etiquetas asociadas a la tarea (arreglo dinámico de strings). */
  @Field(() => [String])
  etiquetas!: string[];

  /** Fecha en la que se creó la tarea. */
  @Field()
  fechaCreacion!: Date;

  /** Identificador del usuario responsable de la tarea. */
  @Field(() => ID)
  usuarioId!: string;

  /** Identificador del proyecto al que pertenece la tarea. */
  @Field(() => ID)
  proyectoId!: string;
}