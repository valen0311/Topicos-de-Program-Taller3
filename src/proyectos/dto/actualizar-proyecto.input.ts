import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsString } from 'class-validator';

/**
 * Datos opcionales para actualizar un proyecto existente.
 * Solo los campos enviados serán modificados.
 */
@InputType()
export class ActualizarProyectoInput {
  /** Nuevo nombre del proyecto (opcional). */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  nombre?: string;

  /** Nueva descripción del proyecto (opcional). */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  descripcion?: string;
}