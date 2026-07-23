import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

/**
 * Datos necesarios para registrar un nuevo usuario en el sistema.
 */
@InputType()
export class CrearUsuarioInput {
  /** Nombre completo del usuario. */
  @Field()
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  /** Correo electrónico del usuario. */
  @Field()
  @IsEmail()
  correo!: string;
}