import { Module } from '@nestjs/common';
import { UsuariosResolver } from './usuarios.resolver.js';
import { UsuariosService } from './usuarios.service.js';
import { UsuariosRepository } from './usuarios.repository.js';

/**
 * Agrupa los componentes relacionados con la gestión de usuarios:
 * resolver (capa GraphQL), service (lógica de negocio) y repository
 * (persistencia en archivo JSON).
 */
@Module({
  providers: [UsuariosResolver, UsuariosService, UsuariosRepository],
  exports: [UsuariosService],
})
export class UsuariosModule {}