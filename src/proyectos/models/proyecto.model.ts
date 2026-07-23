import { Field, ID, ObjectType } from '@nestjs/graphql';

/**
 * Representa un proyecto de desarrollo de software, contenedor
 * lógico de las tareas que se gestionan dentro de él.
 */
@ObjectType()
export class Proyecto {
  /** Identificador único del proyecto. */
  @Field(() => ID)
  id!: string;

  /** Nombre del proyecto. */
  @Field()
  nombre!: string;

  /** Descripción general del propósito del proyecto. */
  @Field()
  descripcion!: string;
}