import { Field, ID, InputType } from '@nestjs/graphql';
import { IsArray, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { EstadoTarea } from '../enums/estado-tarea.enum.js';

/**
 * Datos necesarios para registrar una nueva tarea.
 */
@InputType()
export class CrearTareaInput {
  /** Título descriptivo y breve de la tarea. */
  @Field()
  @IsString()
  @IsNotEmpty()
  titulo!: string;

  /** Descripción detallada del trabajo a realizar. */
  @Field()
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  /** Estado inicial de la tarea (opcional, por defecto Backlog). */
  @Field(() => EstadoTarea, { nullable: true })
  @IsOptional()
  estado?: EstadoTarea;

  /** Etiquetas iniciales asociadas a la tarea (opcional). */
  @Field(() => [String], { nullable: true })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  etiquetas?: string[];

  /** Identificador del usuario responsable de la tarea. */
  @Field(() => ID)
  @IsUUID()
  usuarioId!: string;

  /** Identificador del proyecto al que pertenece la tarea. */
  @Field(() => ID)
  @IsUUID()
  proyectoId!: string;
}