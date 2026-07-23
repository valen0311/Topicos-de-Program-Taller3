import { forwardRef, Module } from '@nestjs/common';
import { UsuariosResolver } from './usuarios.resolver.js';
import { UsuariosService } from './usuarios.service.js';
import { UsuariosRepository } from './usuarios.repository.js';
import { TareasModule } from '../tareas/tareas.module.js';

/**
 * Agrupa los componentes relacionados con la gestión de usuarios:
 * resolver (capa GraphQL), service (lógica de negocio) y repository
 * (persistencia en archivo JSON). Importa TareasModule (con forwardRef,
 * ya que TareasModule también importa este módulo) para que
 * UsuariosService pueda verificar si un usuario tiene tareas asignadas
 * antes de permitir su eliminación.
 */
@Module({
  imports: [forwardRef(() => TareasModule)],
  providers: [UsuariosResolver, UsuariosService, UsuariosRepository],
  exports: [UsuariosService],
})
export class UsuariosModule {}