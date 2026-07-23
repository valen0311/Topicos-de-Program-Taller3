import { forwardRef, Module } from '@nestjs/common';
import { ProyectosResolver } from './proyectos.resolver.js';
import { ProyectosService } from './proyectos.service.js';
import { ProyectosRepository } from './proyectos.repository.js';
import { TareasModule } from '../tareas/tareas.module.js';

/**
 * Agrupa los componentes relacionados con la gestión de proyectos:
 * resolver, service y repository. Importa TareasModule (con forwardRef,
 * ya que TareasModule también importa este módulo) para que
 * ProyectosService pueda verificar si un proyecto tiene tareas
 * asociadas antes de permitir su eliminación.
 */
@Module({
  imports: [forwardRef(() => TareasModule)],
  providers: [ProyectosResolver, ProyectosService, ProyectosRepository],
  exports: [ProyectosService],
})
export class ProyectosModule {}