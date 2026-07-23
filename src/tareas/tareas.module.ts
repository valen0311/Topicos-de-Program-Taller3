import { forwardRef, Module } from '@nestjs/common';
import { TareasResolver } from './tareas.resolver.js';
import { TareasService } from './tareas.service.js';
import { TareasRepository } from './tareas.repository.js';
import { UsuariosModule } from '../usuarios/usuarios.module.js';
import { ProyectosModule } from '../proyectos/proyectos.module.js';

/**
 * Agrupa los componentes relacionados con la gestión de tareas:
 * resolver, service y repository. Importa UsuariosModule y
 * ProyectosModule para poder validar y resolver las relaciones
 * de cada tarea con su usuario asignado y su proyecto. Se usa
 * forwardRef porque, a su vez, UsuariosModule y ProyectosModule
 * importan TareasModule para verificar integridad referencial
 * antes de eliminar un usuario o un proyecto.
 */
@Module({
  imports: [forwardRef(() => UsuariosModule), forwardRef(() => ProyectosModule)],
  providers: [TareasResolver, TareasService, TareasRepository],
  exports: [TareasService],
})
export class TareasModule {}