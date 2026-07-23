import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsOptional, IsString } from 'class-validator';

/**
 * Datos opcionales para actualizar un usuario existente.
 * Solo los campos enviados serán modificados.
 */
@InputType()
export class ActualizarUsuarioInput {
  /** Nuevo nombre del usuario (opcional). */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  nombre?: string;

  /** Nuevo correo electrónico del usuario (opcional). */
  @Field({ nullable: true })
  @IsOptional()
  @IsEmail()
  correo?: string;
}
