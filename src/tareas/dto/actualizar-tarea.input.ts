import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString } from 'class-validator';

/**
 * Datos opcionales para actualizar el título y/o descripción
 * de una tarea existente. Para cambiar estado, etiquetas o el
 * usuario asignado, se utilizan las mutations específicas.
 */
@InputType()
export class ActualizarTareaInput {
  /** Nuevo título de la tarea (opcional). */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  titulo?: string;

  /** Nueva descripción de la tarea (opcional). */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  descripcion?: string;
}