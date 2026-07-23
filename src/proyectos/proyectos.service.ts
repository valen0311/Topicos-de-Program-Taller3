import { Injectable, NotFoundException } from '@nestjs/common';
import { ProyectosRepository } from './proyectos.repository.js';
import { Proyecto } from './models/proyecto.model.js';
import { CrearProyectoInput } from './dto/crear-proyecto.input.js';
import { ActualizarProyectoInput } from './dto/actualizar-proyecto.input.js';

/**
 * Contiene la lógica de negocio relacionada con la gestión de proyectos.
 * Delega la persistencia de datos al ProyectosRepository.
 */
@Injectable()
export class ProyectosService {
  constructor(private readonly proyectosRepository: ProyectosRepository) {}

  /**
   * Obtiene la lista completa de proyectos registrados.
   * @returns Arreglo de proyectos.
   */
  async obtenerTodos(): Promise<Proyecto[]> {
    return this.proyectosRepository.buscarTodos();
  }

  /**
   * Obtiene un proyecto específico por su identificador.
   * @param id Identificador del proyecto.
   * @returns El proyecto encontrado.
   * @throws NotFoundException si el proyecto no existe.
   */
  async obtenerPorId(id: string): Promise<Proyecto> {
    const proyecto = await this.proyectosRepository.buscarPorId(id);

    if (!proyecto) {
      throw new NotFoundException(`No se encontró el proyecto con id ${id}`);
    }

    return proyecto;
  }

  /**
   * Registra un nuevo proyecto.
   * @param datos Datos necesarios para crear el proyecto.
   * @returns El proyecto creado.
   */
  async crear(datos: CrearProyectoInput): Promise<Proyecto> {
    return this.proyectosRepository.crear(datos);
  }

  /**
   * Actualiza los datos de un proyecto existente.
   * @param id Identificador del proyecto a actualizar.
   * @param cambios Campos a modificar.
   * @returns El proyecto actualizado.
   * @throws NotFoundException si el proyecto no existe.
   */
  async actualizar(id: string, cambios: ActualizarProyectoInput): Promise<Proyecto> {
    const proyectoActualizado = await this.proyectosRepository.actualizar(id, cambios);

    if (!proyectoActualizado) {
      throw new NotFoundException(`No se encontró el proyecto con id ${id}`);
    }

    return proyectoActualizado;
  }

  /**
   * Elimina un proyecto del sistema.
   * @param id Identificador del proyecto a eliminar.
   * @returns true si la eliminación fue exitosa.
   * @throws NotFoundException si el proyecto no existe.
   */
  async eliminar(id: string): Promise<boolean> {
    const seElimino = await this.proyectosRepository.eliminar(id);

    if (!seElimino) {
      throw new NotFoundException(`No se encontró el proyecto con id ${id}`);
    }

    return seElimino;
  }
}