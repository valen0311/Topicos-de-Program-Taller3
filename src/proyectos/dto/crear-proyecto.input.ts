import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

/**
 * Datos necesarios para registrar un nuevo proyecto.
 */
@InputType()
export class CrearProyectoInput {
  /** Nombre del proyecto. */
  @Field()
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  /** Descripción general del propósito del proyecto. */
  @Field()
  @IsString()
  @IsNotEmpty()
  descripcion!: string;
}
