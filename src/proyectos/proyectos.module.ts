import { Module } from '@nestjs/common';
import { ProyectosResolver } from './proyectos.resolver.js';
import { ProyectosService } from './proyectos.service.js';
import { ProyectosRepository } from './proyectos.repository.js';

/**
 * Agrupa los componentes relacionados con la gestión de proyectos:
 * resolver, service y repository.
 */
@Module({
  providers: [ProyectosResolver, ProyectosService, ProyectosRepository],
  exports: [ProyectosService],
})
export class ProyectosModule {}