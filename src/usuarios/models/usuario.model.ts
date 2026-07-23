import { Field, ID, ObjectType } from '@nestjs/graphql';

/**
 * Representa a un usuario del sistema, susceptible de ser asignado
 * como responsable de una o más tareas dentro de un proyecto.
 */
@ObjectType()
export class Usuario {
  /** Identificador único del usuario. */
  @Field(() => ID)
  id!: string;

  /** Nombre completo del usuario. */
  @Field()
  nombre!: string;

  /** Correo electrónico del usuario. */
  @Field()
  correo!: string;
}